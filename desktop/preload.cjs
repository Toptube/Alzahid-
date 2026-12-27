'use strict';

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('__ZAHED_DESKTOP__', {
  isDesktopApp: true,
  platform: process.platform,
  minimizeToTray: () => ipcRenderer.invoke('zahed:minimize-to-tray'),
  quitApp: () => ipcRenderer.invoke('zahed:quit-app'),
  getLocalPort: () => ipcRenderer.invoke('zahed:get-local-port'),
  openExternalAuth: (url) => ipcRenderer.invoke('zahed:open-external-auth', url),
  onNativeAuthCallback: (cb) => {
    const listener = (_event, callbackUrl) => {
      if (typeof cb === 'function') cb(callbackUrl);
    };
    ipcRenderer.on('zahed:native-auth-callback', listener);
    return () => ipcRenderer.removeListener('zahed:native-auth-callback', listener);
  },
});
