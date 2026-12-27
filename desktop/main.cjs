'use strict';

const {
  app,
  BrowserWindow,
  Menu,
  Tray,
  nativeImage,
  shell,
  session,
  ipcMain,
} = require('electron');
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const APP_USER_MODEL_ID = 'com.alzahid.encyclopedia.desktop';
const PREFERRED_PORT = 18745;
const WWW_ROOT = path.resolve(__dirname, 'www');
const ICON_PATH = path.resolve(__dirname, 'build', 'icon.png');
const BUNDLED_CONFIG_PATH = path.resolve(__dirname, 'config.json');
const MAX_API_PROXY_BODY_BYTES = 2 * 1024 * 1024; // 2 MB
const API_PROXY_TIMEOUT_MS = 32_000; // Slightly above Rafiqi's 28s client timeout

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.bin': 'application/octet-stream',
  '.wasm': 'application/wasm',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

let mainWindow = null;
let tray = null;
let localServer = null;
let localServerPort = PREFERRED_PORT;
let runtimeConfig = { liveAppUrl: '', apiBaseUrl: '' };
let isQuitting = false;

if (process.platform === 'win32') {
  app.setAppUserModelId(APP_USER_MODEL_ID);
}

const gotSingleLock = app.requestSingleInstanceLock();
if (!gotSingleLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.show();
      mainWindow.focus();
    }
  });
}

function isAllowedAuthPopupUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    return (
      host === 'accounts.google.com' ||
      host.endsWith('.firebaseapp.com') ||
      host.endsWith('.googleapis.com') ||
      host.endsWith('.google.com')
    );
  } catch {
    return false;
  }
}

function isSafeExternalUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Validates that a remote backend/live URL is strictly public HTTPS (blocks SSRF to loopback/LAN/metadata).
 */
function sanitizeRemoteHttpsUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return '';
    const host = parsed.hostname.toLowerCase();
    if (
      !host ||
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '0.0.0.0' ||
      host === '169.254.169.254' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host)
    ) {
      return '';
    }
    return `${parsed.origin}${parsed.pathname.replace(/\/+$/, '')}`;
  } catch {
    return '';
  }
}

function readJsonFileSafe(filePath) {
  try {
    if (!fs.existsSync(filePath)) return {};
    const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

/**
 * Resolves Desktop runtime URLs from layered sources (highest priority first):
 *  1) Runtime environment variables (`LIVE_APP_URL`, `ALZAHID_API_BASE_URL`)
 *  2) User data override (`<userData>/config.json`)
 *  3) Build-time bundled config (`desktop/config.json`, stamped by `desktop:prepare`)
 */
function loadDesktopRuntimeConfig() {
  const bundled = readJsonFileSafe(BUNDLED_CONFIG_PATH);
  let userOverride = {};
  try {
    const userCfgPath = path.join(app.getPath('userData'), 'config.json');
    userOverride = readJsonFileSafe(userCfgPath);
  } catch {
    // ignore before app paths ready
  }

  const rawLive =
    process.env.LIVE_APP_URL ||
    userOverride.liveAppUrl ||
    bundled.liveAppUrl ||
    '';
  const rawApi =
    process.env.ALZAHID_API_BASE_URL ||
    userOverride.apiBaseUrl ||
    bundled.apiBaseUrl ||
    rawLive ||
    '';

  const liveAppUrl = sanitizeRemoteHttpsUrl(rawLive);
  const apiBaseUrl = sanitizeRemoteHttpsUrl(rawApi) || liveAppUrl;
  return { liveAppUrl, apiBaseUrl };
}

function sendJson(res, statusCode, payload) {
  if (res.headersSent) return;
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(JSON.stringify(payload));
}

/**
 * Proxies `/api/*` requests from the local Electron renderer (`http://127.0.0.1:18745/api/*`)
 * to the configured HTTPS Al-Zahid backend so Rafiqi AI, TTS, and transcription work seamlessly.
 * When offline or unconfigured, returns HTTP 503 JSON `{ ok: false, offline: true, fallbackLocal: true }`
 * instead of silently serving `index.html`.
 */
function handleLocalApiProxy(req, res, apiBaseUrl) {
  if (!apiBaseUrl) {
    sendJson(res, 503, {
      ok: false,
      offline: true,
      fallbackLocal: true,
      error: 'Al-Zahid backend API URL is not configured for offline desktop mode.',
    });
    return;
  }

  let targetUrl;
  try {
    const upstreamBase = new URL(apiBaseUrl);
    targetUrl = new URL(req.url || '/api', upstreamBase.origin);
    if (upstreamBase.pathname && upstreamBase.pathname !== '/') {
      const prefix = upstreamBase.pathname.replace(/\/+$/, '');
      targetUrl.pathname = `${prefix}${targetUrl.pathname}`;
    }
  } catch {
    sendJson(res, 503, {
      ok: false,
      offline: true,
      fallbackLocal: true,
      error: 'Invalid backend API configuration.',
    });
    return;
  }

  const chunks = [];
  let totalBytes = 0;
  let abortedTooLarge = false;

  req.on('data', (chunk) => {
    totalBytes += chunk.length;
    if (totalBytes > MAX_API_PROXY_BODY_BYTES) {
      abortedTooLarge = true;
      req.destroy();
      sendJson(res, 413, { ok: false, error: 'Request payload too large.' });
      return;
    }
    chunks.push(chunk);
  });

  req.on('error', () => {
    sendJson(res, 400, { ok: false, offline: true, fallbackLocal: true });
  });

  req.on('end', () => {
    if (abortedTooLarge || res.headersSent) return;
    const bodyBuffer = chunks.length > 0 ? Buffer.concat(chunks) : null;

    const forwardHeaders = {
      'user-agent': 'Al-Zahid-Desktop/2.17',
      'x-alzahid-client': 'desktop',
      origin: targetUrl.origin,
    };
    const allowedForwardHeaders = ['content-type', 'accept', 'accept-language', 'authorization'];
    for (const h of allowedForwardHeaders) {
      if (typeof req.headers[h] === 'string' && req.headers[h].trim()) {
        forwardHeaders[h] = req.headers[h];
      }
    }
    if (bodyBuffer && bodyBuffer.length > 0) {
      forwardHeaders['content-length'] = String(bodyBuffer.length);
    }

    const upstreamReq = https.request(
      {
        protocol: targetUrl.protocol,
        hostname: targetUrl.hostname,
        port: targetUrl.port || 443,
        path: `${targetUrl.pathname}${targetUrl.search}`,
        method: req.method || 'GET',
        headers: forwardHeaders,
        timeout: API_PROXY_TIMEOUT_MS,
      },
      (upstreamRes) => {
        if (res.headersSent) {
          upstreamRes.resume();
          return;
        }
        const status = upstreamRes.statusCode || 502;
        const responseHeaders = {
          'X-Content-Type-Options': 'nosniff',
        };
        if (upstreamRes.headers['content-type']) {
          responseHeaders['Content-Type'] = upstreamRes.headers['content-type'];
        }
        if (upstreamRes.headers['cache-control']) {
          responseHeaders['Cache-Control'] = upstreamRes.headers['cache-control'];
        }
        if (upstreamRes.headers['retry-after']) {
          responseHeaders['Retry-After'] = upstreamRes.headers['retry-after'];
        }
        res.writeHead(status, responseHeaders);
        upstreamRes.pipe(res);
      }
    );

    upstreamReq.on('timeout', () => {
      upstreamReq.destroy(new Error('Upstream API timeout'));
    });

    upstreamReq.on('error', () => {
      sendJson(res, 503, {
        ok: false,
        offline: true,
        fallbackLocal: true,
        error: 'Al-Zahid backend API is temporarily unreachable.',
      });
    });

    if (bodyBuffer && bodyBuffer.length > 0) {
      upstreamReq.write(bodyBuffer);
    }
    upstreamReq.end();
  });
}

function startLocalStaticServer(apiBaseUrl) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      try {
        const parsedUrl = new URL(req.url || '/', 'http://127.0.0.1');
        let decodedPath = decodeURIComponent(parsedUrl.pathname);

        // Local callback page receiving Google OAuth fragment tokens from external browser
        if (decodedPath === '/__native_auth_callback') {
          const html = `<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>تطبيق الزاهد — إتمام تسجيل الدخول</title>
<style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#071E22;color:#F5EFE2;font-family:system-ui,sans-serif;text-align:center;padding:24px}.card{max-width:420px;border:1px solid rgba(200,155,60,.45);background:#0B2C2D;border-radius:20px;padding:28px}</style>
</head><body><div class="card"><h2 id="t">جارٍ إتمام تسجيل الدخول...</h2><p id="p">سيتم توجيهك تلقائياً إلى تطبيق الزاهد.</p></div>
<script>
fetch('/__native_auth_complete',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url:window.location.href})})
.then(function(){document.getElementById('t').textContent='تم تسجيل الدخول بنجاح';document.getElementById('p').textContent='يمكنك إغلاق هذه الصفحة والعودة إلى تطبيق الزاهد.';setTimeout(function(){window.close();},1200);})
.catch(function(){document.getElementById('t').textContent='تم التحقق';document.getElementById('p').textContent='يرجى العودة إلى نافذة تطبيق الزاهد.';});
</script></body></html>`;
          res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
          res.end(html);
          return;
        }

        if (decodedPath === '/__native_auth_complete' && req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => {
            if (body.length < 16384) body += chunk.toString('utf8');
          });
          req.on('end', () => {
            try {
              const payload = JSON.parse(body || '{}');
              const callbackUrl = typeof payload.url === 'string' ? payload.url : '';
              if (callbackUrl && callbackUrl.includes('__native_auth_callback') && mainWindow) {
                mainWindow.webContents.send('zahed:native-auth-callback', callbackUrl);
                if (mainWindow.isMinimized()) mainWindow.restore();
                mainWindow.show();
                mainWindow.focus();
              }
            } catch {
              // ignore malformed callback body
            }
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end('{"ok":true}');
          });
          return;
        }

        // Handle `/api/*` BEFORE SPA fallback so API calls NEVER receive `index.html`!
        if (decodedPath === '/api' || decodedPath.startsWith('/api/')) {
          handleLocalApiProxy(req, res, apiBaseUrl);
          return;
        }

        if (decodedPath === '/' || decodedPath === '') {
          decodedPath = '/index.html';
        }

        const candidatePath = path.resolve(WWW_ROOT, '.' + decodedPath);
        const insideRoot =
          candidatePath === WWW_ROOT || candidatePath.startsWith(WWW_ROOT + path.sep);

        if (!insideRoot) {
          res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Forbidden');
          return;
        }

        let targetFile = candidatePath;
        if (!fs.existsSync(targetFile) || fs.statSync(targetFile).isDirectory()) {
          // SPA fallback for client-side routes (only when not requesting a missing asset file)
          const ext = path.extname(targetFile);
          if (ext && ext !== '.html') {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Not found');
            return;
          }
          targetFile = path.join(WWW_ROOT, 'index.html');
        }

        const ext = path.extname(targetFile).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';
        res.writeHead(200, {
          'Content-Type': contentType,
          'X-Content-Type-Options': 'nosniff',
        });
        fs.createReadStream(targetFile).pipe(res);
      } catch {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Internal server error');
      }
    });

    server.on('error', (err) => {
      if (err && err.code === 'EADDRINUSE') {
        server.listen(0, '127.0.0.1', () => {
          const addr = server.address();
          resolve({ server, port: addr.port });
        });
      } else {
        reject(err);
      }
    });

    server.listen(PREFERRED_PORT, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

function createTray() {
  if (tray) return;
  let trayIcon = nativeImage.createFromPath(ICON_PATH);
  if (!trayIcon.isEmpty()) {
    trayIcon = trayIcon.resize({ width: 20, height: 20 });
  }
  tray = new Tray(trayIcon);
  tray.setToolTip('موسوعة الزاهد الإسلامية — تعمل في الخلفية');

  const rebuildMenu = () =>
    Menu.buildFromTemplate([
      {
        label: 'فتح موسوعة الزاهد',
        click: () => {
          if (mainWindow) {
            mainWindow.show();
            mainWindow.focus();
          }
        },
      },
      {
        label: 'تصغير إلى الخلفية (استمرار الأذان والقرآن)',
        click: () => {
          if (mainWindow) mainWindow.hide();
        },
      },
      { type: 'separator' },
      {
        label: 'إغلاق التطبيق نهائياً',
        click: () => {
          isQuitting = true;
          app.quit();
        },
      },
    ]);

  tray.setContextMenu(rebuildMenu());
  tray.on('click', () => {
    if (!mainWindow) return;
    if (mainWindow.isVisible()) {
      mainWindow.focus();
    } else {
      mainWindow.show();
      mainWindow.focus();
    }
  });
  tray.on('double-click', () => {
    if (!mainWindow) return;
    mainWindow.show();
    mainWindow.focus();
  });
}

function createMainWindow(startUrl) {
  const appIcon = nativeImage.createFromPath(ICON_PATH);
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 840,
    minWidth: 900,
    minHeight: 620,
    title: 'الزاهد — موسوعة المعرفة الإسلامية',
    backgroundColor: '#0B2C2D',
    icon: appIcon.isEmpty() ? undefined : appIcon,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.resolve(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      backgroundThrottling: false,
    },
  });

  // Hide default Electron File/Edit/View menu bar cleanly
  Menu.setApplicationMenu(null);

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (isAllowedAuthPopupUrl(url)) {
      return {
        action: 'allow',
        overrideBrowserWindowOptions: {
          width: 520,
          height: 680,
          autoHideMenuBar: true,
          webPreferences: {
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: true,
          },
        },
      };
    }
    if (isSafeExternalUrl(url)) {
      shell.openExternal(url).catch(() => {});
    }
    return { action: 'deny' };
  });

  // Clicking X minimizes cleanly to System Tray so Adhan, Quran & Adhkar stay active!
  mainWindow.on('close', (event) => {
    if (!isQuitting) {
      event.preventDefault();
      mainWindow.hide();
    }
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  mainWindow.loadURL(startUrl);
}

app.whenReady().then(async () => {
  runtimeConfig = loadDesktopRuntimeConfig();

  // Allow Notifications, Geolocation (for Prayer Times), and Audio/Media cleanly
  const allowedPermissions = new Set([
    'notifications',
    'geolocation',
    'media',
    'mediaKeySystem',
    'clipboard-read',
    'clipboard-sanitized-write',
  ]);
  session.defaultSession.setPermissionRequestHandler((_webContents, permission, callback) => {
    callback(allowedPermissions.has(permission));
  });

  ipcMain.handle('zahed:minimize-to-tray', () => {
    if (mainWindow) mainWindow.hide();
    return true;
  });

  ipcMain.handle('zahed:quit-app', () => {
    isQuitting = true;
    app.quit();
    return true;
  });

  ipcMain.handle('zahed:get-local-port', () => localServerPort);

  ipcMain.handle('zahed:get-desktop-config', () => ({
    liveAppUrl: runtimeConfig.liveAppUrl,
    apiBaseUrl: runtimeConfig.apiBaseUrl,
    localPort: localServerPort,
  }));

  ipcMain.handle('zahed:open-external-auth', async (_event, url) => {
    if (typeof url !== 'string' || !url.startsWith('https://')) {
      return false;
    }
    try {
      await shell.openExternal(url);
      return true;
    } catch {
      return false;
    }
  });

  const started = await startLocalStaticServer(runtimeConfig.apiBaseUrl);
  localServer = started.server;
  localServerPort = started.port;
  const offlineFallbackUrl = `http://127.0.0.1:${started.port}/`;
  const startUrl = runtimeConfig.liveAppUrl || offlineFallbackUrl;

  createTray();
  createMainWindow(startUrl);

  if (mainWindow && startUrl !== offlineFallbackUrl) {
    let fellBackOffline = false;
    mainWindow.webContents.on(
      'did-fail-load',
      (_event, _errorCode, _errorDesc, _validatedUrl, isMainFrame) => {
        if (isMainFrame && !fellBackOffline && mainWindow) {
          fellBackOffline = true;
          mainWindow.loadURL(offlineFallbackUrl).catch(() => {});
        }
      }
    );
  }
});

app.on('before-quit', () => {
  isQuitting = true;
  if (localServer) {
    try {
      localServer.close();
    } catch {
      // ignore
    }
  }
});

app.on('window-all-closed', () => {
  if (isQuitting) {
    app.quit();
  }
});
