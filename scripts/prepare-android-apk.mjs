import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const ANDROID_DIR = path.join(ROOT, 'android');
const APP_MAIN = path.join(ANDROID_DIR, 'app', 'src', 'main');
const APP_GRADLE = path.join(ANDROID_DIR, 'app', 'build.gradle');
const MANIFEST_PATH = path.join(APP_MAIN, 'AndroidManifest.xml');
const RES_DIR = path.join(APP_MAIN, 'res');
const RAW_DIR = path.join(RES_DIR, 'raw');
const DRAWABLE_DIR = path.join(RES_DIR, 'drawable');
const STRINGS_PATH = path.join(RES_DIR, 'values', 'strings.xml');
const JAVA_PKG_DIR = path.join(APP_MAIN, 'java', 'com', 'alzahid', 'encyclopedia');

if (!fs.existsSync(ANDROID_DIR)) {
  console.error('[Al-Zahid APK] android/ folder not found. Run "npx cap add android" first.');
  process.exit(1);
}

const REQUIRED_PERMISSIONS = [
  'android.permission.INTERNET',
  'android.permission.ACCESS_NETWORK_STATE',
  'android.permission.POST_NOTIFICATIONS',
  'android.permission.SCHEDULE_EXACT_ALARM',
  'android.permission.USE_EXACT_ALARM',
  'android.permission.RECEIVE_BOOT_COMPLETED',
  'android.permission.WAKE_LOCK',
  'android.permission.VIBRATE',
  'android.permission.FOREGROUND_SERVICE',
  'android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK',
  'android.permission.FOREGROUND_SERVICE_SPECIAL_USE',
  'android.permission.REQUEST_IGNORE_BATTERY_OPTIMIZATIONS',
  'android.permission.SYSTEM_ALERT_WINDOW',
  'android.permission.ACCESS_FINE_LOCATION',
  'android.permission.ACCESS_COARSE_LOCATION',
  'android.permission.RECORD_AUDIO',
  'android.permission.MODIFY_AUDIO_SETTINGS',
];

// SINGLE unified foreground service hosting BOTH background playback AND the floating jewel + gentle screen adhkar
// -> GUARANTEES only ONE quiet notification in the Android notification shade (NEVER 2 app notifications!)
const SERVICE_AND_RECEIVER_XML = `
        <service
            android:name=".ZahedBackgroundAudioService"
            android:enabled="true"
            android:exported="false"
            android:foregroundServiceType="mediaPlayback|specialUse">
            <property
                android:name="android.app.PROPERTY_SPECIAL_USE_FGS_SUBTYPE"
                android:value="Al-Zahid unified background worship audio, floating orb, and gentle screen adhkar" />
        </service>

        <receiver
            android:name=".ZahedBootReceiver"
            android:enabled="true"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.BOOT_COMPLETED" />
                <action android:name="android.intent.action.LOCKED_BOOT_COMPLETED" />
                <action android:name="android.intent.action.MY_PACKAGE_REPLACED" />
            </intent-filter>
        </receiver>
`;

function patchAndroidManifest() {
  if (!fs.existsSync(MANIFEST_PATH)) {
    throw new Error('AndroidManifest.xml not found');
  }
  let xml = fs.readFileSync(MANIFEST_PATH, 'utf8');

  if (!xml.includes('android:supportsRtl=')) {
    xml = xml.replace('<application', '<application\n        android:supportsRtl="true"');
  }

  const missingTags = REQUIRED_PERMISSIONS.filter((perm) => !xml.includes(perm)).map(
    (perm) => `    <uses-permission android:name="${perm}" />`
  );

  if (missingTags.length > 0) {
    xml = xml.replace('</manifest>', `${missingTags.join('\n')}\n</manifest>`);
  }

  if (!xml.includes('ZahedBackgroundAudioService')) {
    xml = xml.replace('</application>', `${SERVICE_AND_RECEIVER_XML}\n    </application>`);
  }

  fs.writeFileSync(MANIFEST_PATH, xml, 'utf8');
  console.log(
    `[Al-Zahid APK] AndroidManifest.xml updated (${missingTags.length} permissions + single unified service & boot receiver).`
  );
}

function patchAppVersionGradle() {
  if (!fs.existsSync(APP_GRADLE)) return;
  const runNum = Number(process.env.GITHUB_RUN_NUMBER || '0');
  const versionCode = Number.isFinite(runNum) && runNum > 0 ? 240 + runNum : 240;
  const versionName = `2.4.${Number.isFinite(runNum) && runNum > 0 ? runNum : 0}`;
  let gradle = fs.readFileSync(APP_GRADLE, 'utf8');
  gradle = gradle.replace(/versionCode\s+\d+/, `versionCode ${versionCode}`);
  gradle = gradle.replace(/versionName\s+"[^"]*"/, `versionName "${versionName}"`);
  fs.writeFileSync(APP_GRADLE, gradle, 'utf8');
  console.log(`[Al-Zahid APK] Updated Android versionCode=${versionCode}, versionName=${versionName}.`);
}

function patchArabicStrings() {
  if (!fs.existsSync(STRINGS_PATH)) return;
  let xml = fs.readFileSync(STRINGS_PATH, 'utf8');
  xml = xml.replace(
    /<string name="app_name">[^<]*<\/string>/,
    '<string name="app_name">الزاهد</string>'
  );
  xml = xml.replace(
    /<string name="title_activity_main">[^<]*<\/string>/,
    '<string name="title_activity_main">الزاهد</string>'
  );
  fs.writeFileSync(STRINGS_PATH, xml, 'utf8');
  console.log('[Al-Zahid APK] Updated Android app name to «الزاهد».');
}

function copyLauncherAndNotificationIcons() {
  const icon512 = path.join(ROOT, 'public', 'pwa-512x512.png');
  const icon192 = path.join(ROOT, 'public', 'pwa-192x192.png');
  const maskable512 = path.join(ROOT, 'public', 'pwa-maskable-512x512.png');

  fs.mkdirSync(DRAWABLE_DIR, { recursive: true });
  if (fs.existsSync(icon192)) {
    fs.copyFileSync(icon192, path.join(DRAWABLE_DIR, 'ic_stat_zahed.png'));
    fs.copyFileSync(icon192, path.join(DRAWABLE_DIR, 'zahed_jewel_logo.png'));
  } else if (fs.existsSync(icon512)) {
    fs.copyFileSync(icon512, path.join(DRAWABLE_DIR, 'ic_stat_zahed.png'));
    fs.copyFileSync(icon512, path.join(DRAWABLE_DIR, 'zahed_jewel_logo.png'));
  }

  const mipmapDirs = [
    'mipmap-mdpi',
    'mipmap-hdpi',
    'mipmap-xhdpi',
    'mipmap-xxhdpi',
    'mipmap-xxxhdpi',
  ];
  const srcLauncher = fs.existsSync(icon512) ? icon512 : icon192;
  const srcRound = fs.existsSync(maskable512) ? maskable512 : srcLauncher;

  if (srcLauncher && fs.existsSync(srcLauncher)) {
    for (const dir of mipmapDirs) {
      const targetDir = path.join(RES_DIR, dir);
      if (!fs.existsSync(targetDir)) continue;
      for (const name of ['ic_launcher.png', 'ic_launcher_foreground.png']) {
        fs.copyFileSync(srcLauncher, path.join(targetDir, name));
      }
      if (srcRound && fs.existsSync(srcRound)) {
        fs.copyFileSync(srcRound, path.join(targetDir, 'ic_launcher_round.png'));
      }
    }
    console.log('[Al-Zahid APK] Copied Al-Zahid launcher, jewel & notification icons.');
  }

  const icBgPath = path.join(RES_DIR, 'values', 'ic_launcher_background.xml');
  if (fs.existsSync(icBgPath)) {
    const bgXml = fs
      .readFileSync(icBgPath, 'utf8')
      .replace(/#[0-9A-Fa-f]{6,8}/g, '#0B2C2D');
    fs.writeFileSync(icBgPath, bgXml, 'utf8');
  }
}

function writeNativeAndroidSources() {
  fs.mkdirSync(JAVA_PKG_DIR, { recursive: true });

  // Clean up any legacy split service file if present
  const legacyJewelFile = path.join(JAVA_PKG_DIR, 'ZahedFloatingJewelService.java');
  if (fs.existsSync(legacyJewelFile)) {
    fs.unlinkSync(legacyJewelFile);
  }

  // 1. ZahedBackgroundAudioService.java — ONE SINGLE UNIFIED FOREGROUND SERVICE!
  //    - Shows ONLY ONE quiet minimal notification ("الزاهد") in the Android shade!
  //    - Keeps background Quran/Radio/Adhkar playback alive via partial WakeLock when enabled
  //    - Draws the single luxury Floating Al-Zahid Jewel ONLY when app is in background (ZERO double jewels!)
  //    - True physical edge-docking at 30% opacity (70% transparency) after 3.5s idle
  //    - Messenger-style bottom-center red "✕" drag-to-dismiss target!
  //    - Gentle Screen Adhkar ("أذكار الشاشة الهادئة") non-blocking top ribbon outside the app
  const unifiedServiceJava = `package com.alzahid.encyclopedia;

import android.animation.ObjectAnimator;
import android.animation.ValueAnimator;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ServiceInfo;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.DashPathEffect;
import android.graphics.Outline;
import android.graphics.Paint;
import android.graphics.PixelFormat;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.provider.Settings;
import android.util.DisplayMetrics;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewOutlineProvider;
import android.view.WindowManager;
import android.view.animation.DecelerateInterpolator;
import android.view.animation.LinearInterpolator;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
import androidx.core.app.NotificationCompat;

public class ZahedBackgroundAudioService extends Service {
    public static final String CHANNEL_ID = "alzahid_unified_quiet_v2";
    public static final int NOTIFICATION_ID = 9001;

    public static volatile boolean isRunning = false;
    public static volatile boolean isBackgroundAudioActive = false;
    public static volatile boolean isJewelOverlayActive = false;
    public static volatile boolean appInForeground = true;

    private static volatile ZahedBackgroundAudioService activeInstance = null;

    private static final String[] GENTLE_ADHKAR = new String[]{
        "سبحان الله وبحمده، سبحان الله العظيم",
        "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير",
        "اللهم صلِّ وسلِّم وبارك على نبينا محمد ﷺ",
        "أستغفر الله العظيم الذي لا إله إلا هو الحي القيوم وأتوب إليه",
        "لا حول ولا قوة إلا بالله العلي العظيم",
        "سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر",
        "حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم",
        "يا حي يا قيوم برحمتك أستغيث أصلح لي شأني كله",
        "اللهم أعني على ذكرك وشكرك وحسن عبادتك",
        "رضيت بالله رباً وبالإسلام ديناً وبمحمد ﷺ نبياً ورسولاً"
    };

    private PowerManager.WakeLock wakeLock;
    private WindowManager windowManager;

    private FrameLayout jewelRoot;
    private FrameLayout medallionGroup;
    private ObjectAnimator ringAnimator;
    private ValueAnimator edgeAnimator;
    private WindowManager.LayoutParams jewelParams;

    private LinearLayout dismissZoneRoot;
    private FrameLayout dismissCircle;
    private boolean dismissZoneShown = false;
    private boolean hoveringDismissZone = false;

    private View menuRoot;
    private View dhikrToastRoot;
    private boolean menuOpen = false;
    private boolean dockedOnLeft = false;
    private float savedYRatio = 0.72f;
    private int outerPx = 0;
    private int dhikrCursor = 0;

    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private final Runnable idleDockRunnable = this::applyIdleDockState;
    private final Runnable hideDhikrRunnable = this::dismissGentleDhikrToast;
    private final Runnable gentleDhikrTickRunnable = new Runnable() {
        @Override
        public void run() {
            if (!appInForeground && isJewelOverlayActive && Settings.canDrawOverlays(ZahedBackgroundAudioService.this)) {
                showGentleDhikrToast();
            }
            scheduleNextGentleDhikr();
        }
    };

    public static void setAppInForeground(boolean inForeground) {
        appInForeground = inForeground;
        ZahedBackgroundAudioService inst = activeInstance;
        if (inst != null) {
            inst.mainHandler.post(() -> inst.syncForegroundVisibility(inForeground));
        }
    }

    public static void syncExternalPosition(boolean onLeft, float yRatio) {
        ZahedBackgroundAudioService inst = activeInstance;
        if (inst != null) {
            inst.mainHandler.post(() -> inst.applySyncedPosition(onLeft, yRatio));
        }
    }

    public static void reloadConfigFromPrefs() {
        ZahedBackgroundAudioService inst = activeInstance;
        if (inst != null) {
            inst.mainHandler.post(inst::applyStateFromPrefs);
        }
    }

    public static void ensureStarted(Context ctx) {
        SharedPreferences prefs = ctx.getSharedPreferences("zahed_native_prefs", Context.MODE_PRIVATE);
        boolean wantBg = prefs.getBoolean("bg_service_enabled", false);
        boolean wantJewel = prefs.getBoolean("floating_jewel_enabled", false)
            && !prefs.getBoolean("floating_jewel_user_disabled", false)
            && Settings.canDrawOverlays(ctx);

        if (!wantBg && !wantJewel) {
            try {
                ctx.stopService(new Intent(ctx, ZahedBackgroundAudioService.class));
            } catch (Exception ignored) {
            }
            return;
        }

        Intent svc = new Intent(ctx, ZahedBackgroundAudioService.class);
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                ctx.startForegroundService(svc);
            } else {
                ctx.startService(svc);
            }
        } catch (Exception ignored) {
        }
    }

    private static class RotatingGoldRingView extends View {
        private final Paint ringPaint = new Paint(Paint.ANTI_ALIAS_FLAG);

        public RotatingGoldRingView(Context context, float strokePx, float dashPx, float gapPx) {
            super(context);
            ringPaint.setStyle(Paint.Style.STROKE);
            ringPaint.setColor(Color.parseColor("#E6F2D68A"));
            ringPaint.setStrokeWidth(strokePx);
            ringPaint.setPathEffect(new DashPathEffect(new float[]{dashPx, gapPx}, 0f));
        }

        @Override
        protected void onDraw(Canvas canvas) {
            super.onDraw(canvas);
            float cx = getWidth() / 2f;
            float cy = getHeight() / 2f;
            float radius = Math.min(cx, cy) - ringPaint.getStrokeWidth();
            if (radius > 0f) {
                canvas.drawCircle(cx, cy, radius, ringPaint);
            }
        }
    }

    @Override
    public void onCreate() {
        super.onCreate();
        activeInstance = this;
        createChannel();
        startUnifiedQuietForeground();

        PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
        if (pm != null) {
            wakeLock = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "AlZahid::UnifiedWakeLock");
            wakeLock.setReferenceCounted(false);
        }
        windowManager = (WindowManager) getSystemService(WINDOW_SERVICE);
        isRunning = true;
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        startUnifiedQuietForeground();
        applyStateFromPrefs();
        return START_STICKY;
    }

    private SharedPreferences getPrefs() {
        return getSharedPreferences("zahed_native_prefs", MODE_PRIVATE);
    }

    private void applyStateFromPrefs() {
        SharedPreferences prefs = getPrefs();
        boolean wantBg = prefs.getBoolean("bg_service_enabled", false);
        boolean userDisabledJewel = prefs.getBoolean("floating_jewel_user_disabled", false);
        boolean canOverlay = Settings.canDrawOverlays(this);
        boolean wantJewel = prefs.getBoolean("floating_jewel_enabled", false) && !userDisabledJewel && canOverlay;

        dockedOnLeft = prefs.getBoolean("jewel_on_left", false);
        savedYRatio = prefs.getFloat("jewel_y_ratio", 0.72f);

        isBackgroundAudioActive = wantBg;
        if (wantBg) {
            if (wakeLock != null && !wakeLock.isHeld()) {
                try {
                    wakeLock.acquire(12 * 60 * 60 * 1000L);
                } catch (Exception ignored) {
                }
            }
        } else {
            if (wakeLock != null && wakeLock.isHeld()) {
                try {
                    wakeLock.release();
                } catch (Exception ignored) {
                }
            }
        }

        if (wantJewel) {
            isJewelOverlayActive = true;
            if (jewelRoot == null && windowManager != null) {
                createFloatingJewel();
            }
            syncForegroundVisibility(appInForeground);
            scheduleNextGentleDhikr();
        } else {
            isJewelOverlayActive = false;
            removeJewelOverlayViews();
        }

        if (!wantBg && !wantJewel) {
            stopSelf();
        }
    }

    private void applySyncedPosition(boolean onLeft, float yRatio) {
        dockedOnLeft = onLeft;
        savedYRatio = Math.max(0.08f, Math.min(0.90f, yRatio));
        if (jewelRoot != null && jewelParams != null && windowManager != null) {
            DisplayMetrics dm = getResources().getDisplayMetrics();
            jewelParams.x = appInForeground ? getActiveEdgeX() : getIdleTuckedEdgeX();
            jewelParams.y = Math.max(dp(40), Math.min(dm.heightPixels - outerPx - dp(24), Math.round(dm.heightPixels * savedYRatio)));
            try {
                windowManager.updateViewLayout(jewelRoot, jewelParams);
            } catch (Exception ignored) {
            }
        }
    }

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }

    private void vibrateLight() {
        try {
            Vibrator v = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
            if (v == null || !v.hasVibrator()) return;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                v.vibrate(VibrationEffect.createOneShot(22L, VibrationEffect.DEFAULT_AMPLITUDE));
            } else {
                v.vibrate(22L);
            }
        } catch (Exception ignored) {
        }
    }

    private int getActiveEdgeX() {
        DisplayMetrics dm = getResources().getDisplayMetrics();
        return dockedOnLeft ? dp(6) : Math.max(dp(6), dm.widthPixels - outerPx - dp(6));
    }

    private int getIdleTuckedEdgeX() {
        DisplayMetrics dm = getResources().getDisplayMetrics();
        return dockedOnLeft ? -dp(28) : (dm.widthPixels - outerPx + dp(28));
    }

    private void animateJewelX(int targetX, long durationMs) {
        if (jewelRoot == null || jewelParams == null || windowManager == null) return;
        if (edgeAnimator != null) {
            try {
                edgeAnimator.cancel();
            } catch (Exception ignored) {
            }
            edgeAnimator = null;
        }
        int startX = jewelParams.x;
        if (startX == targetX) return;
        edgeAnimator = ValueAnimator.ofInt(startX, targetX);
        edgeAnimator.setDuration(durationMs);
        edgeAnimator.setInterpolator(new DecelerateInterpolator());
        edgeAnimator.addUpdateListener(anim -> {
            if (jewelRoot == null || jewelParams == null || windowManager == null) return;
            jewelParams.x = (Integer) anim.getAnimatedValue();
            try {
                windowManager.updateViewLayout(jewelRoot, jewelParams);
            } catch (Exception ignored) {
            }
        });
        edgeAnimator.start();
    }

    private void syncForegroundVisibility(boolean inForeground) {
        if (jewelRoot == null) return;
        if (inForeground || !isJewelOverlayActive) {
            mainHandler.removeCallbacks(idleDockRunnable);
            closeQuickMenu();
            hideDismissZone();
            dismissGentleDhikrToast();
            jewelRoot.setVisibility(View.GONE);
            if (ringAnimator != null && ringAnimator.isRunning()) {
                ringAnimator.pause();
            }
        } else {
            jewelRoot.setVisibility(View.VISIBLE);
            if (ringAnimator != null) {
                if (ringAnimator.isPaused()) {
                    ringAnimator.resume();
                } else if (!ringAnimator.isStarted()) {
                    ringAnimator.start();
                }
            }
            wakeJewel(true);
            scheduleNextGentleDhikr();
        }
    }

    private void wakeJewel(boolean scheduleIdle) {
        mainHandler.removeCallbacks(idleDockRunnable);
        animateJewelX(getActiveEdgeX(), 220L);
        if (medallionGroup != null) {
            medallionGroup.animate()
                .alpha(1.0f)
                .setDuration(220L)
                .start();
        }
        if (scheduleIdle && !menuOpen && !appInForeground && isJewelOverlayActive) {
            mainHandler.postDelayed(idleDockRunnable, 3500L);
        }
    }

    private void applyIdleDockState() {
        if (medallionGroup == null || menuOpen || appInForeground || !isJewelOverlayActive) return;
        animateJewelX(getIdleTuckedEdgeX(), 420L);
        medallionGroup.animate()
            .alpha(0.30f)
            .setDuration(420L)
            .start();
    }

    private void showDismissZone() {
        if (dismissZoneShown || windowManager == null || appInForeground) return;

        LinearLayout wrapper = new LinearLayout(this);
        wrapper.setOrientation(LinearLayout.VERTICAL);
        wrapper.setGravity(Gravity.CENTER_HORIZONTAL);
        wrapper.setClipChildren(false);
        wrapper.setClipToPadding(false);

        FrameLayout circle = new FrameLayout(this);
        int circlePx = dp(58);
        GradientDrawable bg = new GradientDrawable();
        bg.setShape(GradientDrawable.OVAL);
        bg.setColor(Color.parseColor("#E6B91C1C"));
        bg.setStroke(dp(2), Color.parseColor("#FCA5A5"));
        circle.setBackground(bg);
        circle.setElevation(dp(10));

        TextView xMark = new TextView(this);
        xMark.setText("✕");
        xMark.setTextColor(Color.WHITE);
        xMark.setTextSize(22f);
        xMark.setTypeface(null, Typeface.BOLD);
        xMark.setGravity(Gravity.CENTER);
        FrameLayout.LayoutParams xLp = new FrameLayout.LayoutParams(circlePx, circlePx);
        xLp.gravity = Gravity.CENTER;
        circle.addView(xMark, xLp);

        LinearLayout.LayoutParams cLp = new LinearLayout.LayoutParams(circlePx, circlePx);
        wrapper.addView(circle, cLp);

        TextView hint = new TextView(this);
        hint.setText("اسحب هنا للإخفاء");
        hint.setTextColor(Color.WHITE);
        hint.setTextSize(11.5f);
        hint.setTypeface(null, Typeface.BOLD);
        hint.setPadding(dp(10), dp(4), dp(10), dp(4));
        GradientDrawable pillBg = new GradientDrawable();
        pillBg.setCornerRadius(dp(12));
        pillBg.setColor(Color.parseColor("#CC111827"));
        hint.setBackground(pillBg);
        LinearLayout.LayoutParams hLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.WRAP_CONTENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        hLp.topMargin = dp(6);
        wrapper.addView(hint, hLp);

        int overlayType = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
            ? WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY
            : WindowManager.LayoutParams.TYPE_PHONE;

        WindowManager.LayoutParams lp = new WindowManager.LayoutParams(
            WindowManager.LayoutParams.WRAP_CONTENT,
            WindowManager.LayoutParams.WRAP_CONTENT,
            overlayType,
            WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE | WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE,
            PixelFormat.TRANSLUCENT
        );
        lp.gravity = Gravity.BOTTOM | Gravity.CENTER_HORIZONTAL;
        lp.y = dp(34);

        wrapper.setAlpha(0f);
        wrapper.setTranslationY(dp(24));
        dismissZoneRoot = wrapper;
        dismissCircle = circle;
        try {
            windowManager.addView(dismissZoneRoot, lp);
            dismissZoneShown = true;
            hoveringDismissZone = false;
            wrapper.animate().alpha(1f).translationY(0f).setDuration(180L).start();
        } catch (Exception ignored) {
            dismissZoneRoot = null;
            dismissCircle = null;
            dismissZoneShown = false;
        }
    }

    private void updateDismissHover(boolean isHovering) {
        if (hoveringDismissZone == isHovering) return;
        hoveringDismissZone = isHovering;
        if (isHovering) {
            vibrateLight();
        }
        if (dismissCircle != null) {
            float scale = isHovering ? 1.24f : 1.0f;
            dismissCircle.animate().scaleX(scale).scaleY(scale).setDuration(140L).start();
        }
    }

    private void hideDismissZone() {
        hoveringDismissZone = false;
        dismissZoneShown = false;
        if (dismissZoneRoot != null && windowManager != null) {
            View toRemove = dismissZoneRoot;
            dismissZoneRoot = null;
            dismissCircle = null;
            try {
                windowManager.removeView(toRemove);
            } catch (Exception ignored) {
            }
        }
    }

    private boolean isPointInDismissZone(float rawX, float rawY) {
        DisplayMetrics dm = getResources().getDisplayMetrics();
        float centerX = dm.widthPixels / 2f;
        float centerY = dm.heightPixels - dp(84);
        float dx = rawX - centerX;
        float dy = rawY - centerY;
        float radius = dp(82);
        return (dx * dx + dy * dy) <= (radius * radius);
    }

    private void scheduleNextGentleDhikr() {
        mainHandler.removeCallbacks(gentleDhikrTickRunnable);
        if (!isJewelOverlayActive) return;
        SharedPreferences prefs = getPrefs();
        boolean enabled = prefs.getBoolean("gentle_dhikr_enabled", true);
        if (!enabled) return;
        int intervalMin = prefs.getInt("gentle_dhikr_interval_min", 30);
        if (intervalMin < 5) intervalMin = 15;
        if (intervalMin > 180) intervalMin = 60;
        long delayMs = intervalMin * 60_000L;
        mainHandler.postDelayed(gentleDhikrTickRunnable, delayMs);
    }

    private void showGentleDhikrToast() {
        if (windowManager == null || appInForeground || !isJewelOverlayActive || !Settings.canDrawOverlays(this)) return;
        dismissGentleDhikrToast();

        String dhikrText = GENTLE_ADHKAR[dhikrCursor % GENTLE_ADHKAR.length];
        dhikrCursor = (dhikrCursor + 1) % GENTLE_ADHKAR.length;

        LinearLayout container = new LinearLayout(this);
        container.setOrientation(LinearLayout.VERTICAL);
        container.setPadding(dp(16), dp(10), dp(16), dp(10));
        container.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);

        GradientDrawable bg = new GradientDrawable(
            GradientDrawable.Orientation.TL_BR,
            new int[]{
                Color.parseColor("#EB0D3B32"),
                Color.parseColor("#EB07231E")
            }
        );
        bg.setCornerRadius(dp(18));
        bg.setStroke(dp(1), Color.parseColor("#D4AF37"));
        container.setBackground(bg);
        container.setElevation(dp(10));

        TextView badge = new TextView(this);
        badge.setText("أذكار الزاهد الهادئة");
        badge.setTextColor(Color.parseColor("#F2D68A"));
        badge.setTextSize(10.5f);
        badge.setTypeface(null, Typeface.BOLD);
        badge.setGravity(Gravity.CENTER);
        container.addView(badge);

        TextView body = new TextView(this);
        body.setText(dhikrText);
        body.setTextColor(Color.parseColor("#FAF6EE"));
        body.setTextSize(14f);
        body.setTypeface(null, Typeface.BOLD);
        body.setGravity(Gravity.CENTER);
        body.setPadding(0, dp(3), 0, 0);
        container.addView(body);

        container.setOnClickListener(v -> dismissGentleDhikrToast());

        int overlayType = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
            ? WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY
            : WindowManager.LayoutParams.TYPE_PHONE;

        DisplayMetrics dm = getResources().getDisplayMetrics();
        int maxWidth = Math.min(dp(320), dm.widthPixels - dp(32));

        WindowManager.LayoutParams lp = new WindowManager.LayoutParams(
            maxWidth,
            WindowManager.LayoutParams.WRAP_CONTENT,
            overlayType,
            WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE | WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL,
            PixelFormat.TRANSLUCENT
        );
        lp.gravity = Gravity.TOP | Gravity.CENTER_HORIZONTAL;
        lp.y = dp(44);

        container.setAlpha(0f);
        container.setTranslationY(-dp(14));
        dhikrToastRoot = container;
        try {
            windowManager.addView(dhikrToastRoot, lp);
            container.animate().alpha(0.96f).translationY(0f).setDuration(350L).start();
            mainHandler.removeCallbacks(hideDhikrRunnable);
            mainHandler.postDelayed(hideDhikrRunnable, 6500L);
        } catch (Exception ignored) {
            dhikrToastRoot = null;
        }
    }

    private void dismissGentleDhikrToast() {
        mainHandler.removeCallbacks(hideDhikrRunnable);
        if (dhikrToastRoot != null && windowManager != null) {
            View toRemove = dhikrToastRoot;
            dhikrToastRoot = null;
            try {
                windowManager.removeView(toRemove);
            } catch (Exception ignored) {
            }
        }
    }

    private void startUnifiedQuietForeground() {
        Intent openIntent = new Intent(this, MainActivity.class);
        openIntent.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        int piFlags = Build.VERSION.SDK_INT >= Build.VERSION_CODES.M
            ? PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
            : PendingIntent.FLAG_UPDATE_CURRENT;
        PendingIntent pi = PendingIntent.getActivity(this, 0, openIntent, piFlags);

        Notification notification = new NotificationCompat.Builder(this, CHANNEL_ID)
            .setContentTitle("الزاهد")
            .setContentText("الأذان والقرآن والأذكار جاهزون")
            .setSmallIcon(R.drawable.ic_stat_zahed)
            .setContentIntent(pi)
            .setOngoing(true)
            .setSilent(true)
            .setPriority(NotificationCompat.PRIORITY_MIN)
            .setCategory(NotificationCompat.CATEGORY_SERVICE)
            .build();

        if (Build.VERSION.SDK_INT >= 34) {
            startForeground(
                NOTIFICATION_ID,
                notification,
                ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK | ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE
            );
        } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            startForeground(NOTIFICATION_ID, notification, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
        } else {
            startForeground(NOTIFICATION_ID, notification);
        }
    }

    private void createFloatingJewel() {
        outerPx = dp(60);
        int innerPx = dp(52);

        FrameLayout root = new FrameLayout(this);
        root.setClipChildren(false);
        root.setClipToPadding(false);

        FrameLayout group = new FrameLayout(this);
        group.setClipChildren(false);
        group.setClipToPadding(false);
        FrameLayout.LayoutParams groupLp = new FrameLayout.LayoutParams(outerPx, outerPx);
        groupLp.gravity = Gravity.CENTER;
        root.addView(group, groupLp);

        RotatingGoldRingView ringView = new RotatingGoldRingView(this, dp(2), dp(5), dp(4));
        FrameLayout.LayoutParams ringLp = new FrameLayout.LayoutParams(outerPx, outerPx);
        ringLp.gravity = Gravity.CENTER;
        group.addView(ringView, ringLp);

        ringAnimator = ObjectAnimator.ofFloat(ringView, "rotation", 0f, 360f);
        ringAnimator.setDuration(18000L);
        ringAnimator.setRepeatCount(ValueAnimator.INFINITE);
        ringAnimator.setInterpolator(new LinearInterpolator());
        ringAnimator.start();

        FrameLayout medallion = new FrameLayout(this);
        GradientDrawable circleBg = new GradientDrawable(
            GradientDrawable.Orientation.TL_BR,
            new int[]{
                Color.parseColor("#185C47"),
                Color.parseColor("#0B3227"),
                Color.parseColor("#061C16")
            }
        );
        circleBg.setShape(GradientDrawable.OVAL);
        circleBg.setStroke(dp(2), Color.parseColor("#D4AF37"));
        medallion.setBackground(circleBg);
        medallion.setElevation(dp(8));
        medallion.setOutlineProvider(new ViewOutlineProvider() {
            @Override
            public void getOutline(View view, Outline outline) {
                outline.setOval(0, 0, view.getWidth(), view.getHeight());
            }
        });
        medallion.setClipToOutline(true);

        ImageView icon = new ImageView(this);
        icon.setImageResource(R.drawable.zahed_jewel_logo);
        icon.setScaleType(ImageView.ScaleType.CENTER_CROP);
        FrameLayout.LayoutParams iconLp = new FrameLayout.LayoutParams(dp(46), dp(46));
        iconLp.gravity = Gravity.CENTER;
        medallion.addView(icon, iconLp);

        FrameLayout.LayoutParams medLp = new FrameLayout.LayoutParams(innerPx, innerPx);
        medLp.gravity = Gravity.CENTER;
        group.addView(medallion, medLp);

        int overlayType = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
            ? WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY
            : WindowManager.LayoutParams.TYPE_PHONE;

        jewelParams = new WindowManager.LayoutParams(
            outerPx,
            outerPx,
            overlayType,
            WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE | WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS,
            PixelFormat.TRANSLUCENT
        );

        DisplayMetrics dm = getResources().getDisplayMetrics();
        jewelParams.gravity = Gravity.TOP | Gravity.START;
        jewelParams.x = getActiveEdgeX();
        jewelParams.y = Math.max(dp(40), Math.min(dm.heightPixels - outerPx - dp(24), Math.round(dm.heightPixels * savedYRatio)));

        root.setOnTouchListener(new View.OnTouchListener() {
            private int initialX, initialY;
            private float initialTouchX, initialTouchY;
            private boolean moved;

            @Override
            public boolean onTouch(View v, MotionEvent event) {
                switch (event.getAction()) {
                    case MotionEvent.ACTION_DOWN:
                        mainHandler.removeCallbacks(idleDockRunnable);
                        if (edgeAnimator != null) {
                            try {
                                edgeAnimator.cancel();
                            } catch (Exception ignored) {
                            }
                        }
                        if (medallionGroup != null) {
                            medallionGroup.animate().alpha(1.0f).setDuration(150L).start();
                        }
                        initialX = jewelParams.x;
                        initialY = jewelParams.y;
                        initialTouchX = event.getRawX();
                        initialTouchY = event.getRawY();
                        moved = false;
                        return true;
                    case MotionEvent.ACTION_MOVE:
                        int dx = Math.round(event.getRawX() - initialTouchX);
                        int dy = Math.round(event.getRawY() - initialTouchY);
                        if (!moved && (Math.abs(dx) > dp(6) || Math.abs(dy) > dp(6))) {
                            moved = true;
                            if (menuOpen) closeQuickMenu();
                            showDismissZone();
                        }
                        if (moved) {
                            DisplayMetrics liveDm = getResources().getDisplayMetrics();
                            jewelParams.x = Math.max(-dp(10), Math.min(liveDm.widthPixels - outerPx + dp(10), initialX + dx));
                            jewelParams.y = Math.max(dp(40), Math.min(liveDm.heightPixels - outerPx - dp(12), initialY + dy));
                            try {
                                windowManager.updateViewLayout(jewelRoot, jewelParams);
                            } catch (Exception ignored) {
                            }
                            updateDismissHover(isPointInDismissZone(event.getRawX(), event.getRawY()));
                        }
                        return true;
                    case MotionEvent.ACTION_UP:
                    case MotionEvent.ACTION_CANCEL:
                        boolean shouldDismiss = moved && isPointInDismissZone(event.getRawX(), event.getRawY());
                        hideDismissZone();
                        if (shouldDismiss) {
                            vibrateLight();
                            getPrefs().edit()
                                .putBoolean("floating_jewel_enabled", false)
                                .putBoolean("floating_jewel_user_disabled", true)
                                .apply();
                            applyStateFromPrefs();
                            return true;
                        }
                        if (!moved) {
                            toggleQuickMenu();
                        } else {
                            DisplayMetrics snapDm = getResources().getDisplayMetrics();
                            int screenW = snapDm.widthPixels;
                            dockedOnLeft = (jewelParams.x + outerPx / 2) < (screenW / 2);
                            savedYRatio = Math.max(0.08f, Math.min(0.90f, (float) jewelParams.y / Math.max(1, snapDm.heightPixels)));
                            getPrefs().edit()
                                .putBoolean("jewel_on_left", dockedOnLeft)
                                .putFloat("jewel_y_ratio", savedYRatio)
                                .apply();
                            wakeJewel(true);
                        }
                        return true;
                }
                return false;
            }
        });

        jewelRoot = root;
        medallionGroup = group;
        windowManager.addView(jewelRoot, jewelParams);
    }

    private void toggleQuickMenu() {
        if (menuOpen) {
            closeQuickMenu();
            wakeJewel(true);
        } else {
            wakeJewel(false);
            openQuickMenu();
        }
    }

    private void openQuickMenu() {
        if (menuOpen || windowManager == null) return;

        LinearLayout card = new LinearLayout(this);
        card.setOrientation(LinearLayout.VERTICAL);
        card.setPadding(dp(12), dp(12), dp(12), dp(12));
        card.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);

        GradientDrawable cardBg = new GradientDrawable();
        cardBg.setCornerRadius(dp(18));
        cardBg.setColor(Color.parseColor("#F50B2C2D"));
        cardBg.setStroke(dp(1), Color.parseColor("#D4AF37"));
        card.setBackground(cardBg);
        card.setElevation(dp(12));

        TextView header = new TextView(this);
        header.setText("جوهرة الزاهد — اختصارات سريعة");
        header.setTextColor(Color.parseColor("#F2D27B"));
        header.setTextSize(13f);
        header.setTypeface(null, Typeface.BOLD);
        header.setPadding(dp(8), dp(4), dp(8), dp(8));
        card.addView(header);

        addMenuItem(card, "فتح موسوعة الزاهد (الرئيسية)", "/");
        addMenuItem(card, "المصحف الشريف", "/quran/mushaf");
        addMenuItem(card, "الأذكار اليومية", "/adhkar/adhkar-daily");
        addMenuItem(card, "السبحة وتطهير القلب", "/adhkar/tasbih");
        addMenuItem(card, "مواقيت الصلاة والأذان", "/adhkar/prayer");
        addMenuItem(card, "إذاعة القرآن والتلاوة", "/audio");

        TextView hideBtn = new TextView(this);
        hideBtn.setText("إخفاء الجوهرة مؤقتاً");
        hideBtn.setTextColor(Color.parseColor("#FCA5A5"));
        hideBtn.setTextSize(12.5f);
        hideBtn.setTypeface(null, Typeface.BOLD);
        hideBtn.setPadding(dp(12), dp(10), dp(12), dp(6));
        hideBtn.setOnClickListener(v -> {
            getPrefs().edit()
                .putBoolean("floating_jewel_enabled", false)
                .putBoolean("floating_jewel_user_disabled", true)
                .apply();
            closeQuickMenu();
            applyStateFromPrefs();
        });
        card.addView(hideBtn);

        int overlayType = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
            ? WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY
            : WindowManager.LayoutParams.TYPE_PHONE;

        WindowManager.LayoutParams menuParams = new WindowManager.LayoutParams(
            dp(236),
            WindowManager.LayoutParams.WRAP_CONTENT,
            overlayType,
            WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL | WindowManager.LayoutParams.FLAG_WATCH_OUTSIDE_TOUCH,
            PixelFormat.TRANSLUCENT
        );
        menuParams.gravity = Gravity.CENTER;

        card.setOnTouchListener((v, event) -> {
            if (event.getAction() == MotionEvent.ACTION_OUTSIDE) {
                closeQuickMenu();
                wakeJewel(true);
                return true;
            }
            return false;
        });

        menuRoot = card;
        try {
            windowManager.addView(menuRoot, menuParams);
            menuOpen = true;
        } catch (Exception ignored) {
        }
    }

    private void addMenuItem(LinearLayout parent, String label, String route) {
        TextView tv = new TextView(this);
        tv.setText(label);
        tv.setTextColor(Color.parseColor("#FAF6EE"));
        tv.setTextSize(13.5f);
        tv.setTypeface(null, Typeface.BOLD);
        tv.setPadding(dp(12), dp(10), dp(12), dp(10));

        GradientDrawable itemBg = new GradientDrawable();
        itemBg.setCornerRadius(dp(10));
        itemBg.setColor(Color.parseColor("#18FFFFFF"));
        tv.setBackground(itemBg);

        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        lp.bottomMargin = dp(6);
        tv.setLayoutParams(lp);

        tv.setOnClickListener(v -> {
            closeQuickMenu();
            launchAppAtRoute(route);
        });
        parent.addView(tv);
    }

    private void launchAppAtRoute(String route) {
        getPrefs().edit().putString("pending_route", route).apply();

        Intent launch = new Intent(this, MainActivity.class);
        launch.putExtra("zahed_route", route);
        launch.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        startActivity(launch);
    }

    private void closeQuickMenu() {
        if (menuRoot != null && windowManager != null) {
            try {
                windowManager.removeView(menuRoot);
            } catch (Exception ignored) {
            }
        }
        menuRoot = null;
        menuOpen = false;
    }

    private void removeJewelOverlayViews() {
        mainHandler.removeCallbacks(idleDockRunnable);
        mainHandler.removeCallbacks(gentleDhikrTickRunnable);
        mainHandler.removeCallbacks(hideDhikrRunnable);
        if (edgeAnimator != null) {
            try {
                edgeAnimator.cancel();
            } catch (Exception ignored) {
            }
            edgeAnimator = null;
        }
        if (ringAnimator != null) {
            try {
                ringAnimator.cancel();
            } catch (Exception ignored) {
            }
            ringAnimator = null;
        }
        closeQuickMenu();
        hideDismissZone();
        dismissGentleDhikrToast();
        if (jewelRoot != null && windowManager != null) {
            try {
                windowManager.removeView(jewelRoot);
            } catch (Exception ignored) {
            }
        }
        jewelRoot = null;
        medallionGroup = null;
    }

    @Override
    public void onDestroy() {
        isRunning = false;
        isBackgroundAudioActive = false;
        isJewelOverlayActive = false;
        activeInstance = null;
        removeJewelOverlayViews();
        if (wakeLock != null && wakeLock.isHeld()) {
            try {
                wakeLock.release();
            } catch (Exception ignored) {
            }
        }
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    private void createChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm == null) return;
            NotificationChannel ch = new NotificationChannel(
                CHANNEL_ID,
                "خدمة الزاهد الصامتة",
                NotificationManager.IMPORTANCE_MIN
            );
            ch.setDescription("إشعار واحد هادئ وصامت لتشغيل الأذان والقرآن وجوهرة الزاهد في الخلفية");
            ch.setShowBadge(false);
            nm.createNotificationChannel(ch);
        }
    }
}
`;

  // 2. ZahedBootReceiver.java — Restores the single unified service cleanly after reboot!
  const bootReceiverJava = `package com.alzahid.encyclopedia;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

public class ZahedBootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        if (intent == null || intent.getAction() == null) return;
        ZahedBackgroundAudioService.appInForeground = false;
        ZahedBackgroundAudioService.ensureStarted(context);
    }
}
`;

  // 3. ZahedNativePlugin.java — Capacitor 9 native bridge using verified public @Permission APIs
  //    so "Enable All" genuinely awaits Android permission dialogs sequentially!
  const nativePluginJava = `package com.alzahid.encyclopedia;

import android.Manifest;
import android.app.AlarmManager;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.PowerManager;
import android.provider.Settings;
import androidx.core.app.NotificationManagerCompat;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import java.util.ArrayList;
import java.util.List;

@CapacitorPlugin(
    name = "ZahedNative",
    permissions = {
        @Permission(
            alias = "location",
            strings = {
                Manifest.permission.ACCESS_FINE_LOCATION,
                Manifest.permission.ACCESS_COARSE_LOCATION
            }
        ),
        @Permission(
            alias = "microphone",
            strings = { Manifest.permission.RECORD_AUDIO }
        ),
        @Permission(
            alias = "notifications",
            strings = { Manifest.permission.POST_NOTIFICATIONS }
        )
    }
)
public class ZahedNativePlugin extends Plugin {

    private SharedPreferences getPrefs() {
        return getContext().getSharedPreferences("zahed_native_prefs", Context.MODE_PRIVATE);
    }

    @PluginMethod
    public void getPermissionsStatus(PluginCall call) {
        Context ctx = getContext();
        SharedPreferences prefs = getPrefs();
        boolean notifications = NotificationManagerCompat.from(ctx).areNotificationsEnabled();

        boolean exactAlarms = true;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
            exactAlarms = am != null && am.canScheduleExactAlarms();
        }

        boolean batteryIgnored = true;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            PowerManager pm = (PowerManager) ctx.getSystemService(Context.POWER_SERVICE);
            batteryIgnored = pm != null && pm.isIgnoringBatteryOptimizations(ctx.getPackageName());
        }

        boolean overlay = Settings.canDrawOverlays(ctx);
        boolean fineLoc = ContextCompat.checkSelfPermission(ctx, Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED;
        boolean coarseLoc = ContextCompat.checkSelfPermission(ctx, Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED;
        boolean location = fineLoc || coarseLoc;
        boolean microphone = ContextCompat.checkSelfPermission(ctx, Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED;

        JSObject ret = new JSObject();
        ret.put("notifications", notifications);
        ret.put("exactAlarms", exactAlarms);
        ret.put("batteryOptimizationIgnored", batteryIgnored);
        ret.put("overlayPermission", overlay);
        ret.put("location", location);
        ret.put("microphone", microphone);
        ret.put("backgroundServiceRunning", ZahedBackgroundAudioService.isBackgroundAudioActive);
        ret.put("floatingJewelRunning", ZahedBackgroundAudioService.isJewelOverlayActive);
        ret.put("gentleDhikrEnabled", prefs.getBoolean("gentle_dhikr_enabled", true));
        ret.put("gentleDhikrIntervalMin", prefs.getInt("gentle_dhikr_interval_min", 30));
        call.resolve(ret);
    }

    @PluginMethod
    public void requestAllRuntimePermissions(PluginCall call) {
        Context ctx = getContext();
        List<String> missingAliases = new ArrayList<>();

        if (Build.VERSION.SDK_INT >= 33) {
            if (ContextCompat.checkSelfPermission(ctx, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                missingAliases.add("notifications");
            }
        }
        boolean hasLoc =
            ContextCompat.checkSelfPermission(ctx, Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED ||
            ContextCompat.checkSelfPermission(ctx, Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED;
        if (!hasLoc) {
            missingAliases.add("location");
        }
        if (ContextCompat.checkSelfPermission(ctx, Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            missingAliases.add("microphone");
        }

        if (missingAliases.isEmpty()) {
            call.resolve(new JSObject().put("ok", true).put("requestedCount", 0).put("alreadyGranted", true));
            return;
        }

        // Uses Capacitor's real ActivityResultLauncher so the JS Promise WAITS until user finishes tapping Allow/Deny!
        requestPermissionForAliases(missingAliases.toArray(new String[0]), call, "checkPermissions");
    }

    @PluginMethod
    public void setGentleDhikrConfig(PluginCall call) {
        boolean enabled = call.getBoolean("enabled", true);
        int interval = call.getInt("intervalMinutes", 30);
        if (interval < 5) interval = 15;
        if (interval > 180) interval = 60;

        getPrefs().edit()
            .putBoolean("gentle_dhikr_enabled", enabled)
            .putInt("gentle_dhikr_interval_min", interval)
            .apply();

        ZahedBackgroundAudioService.reloadConfigFromPrefs();
        call.resolve(new JSObject().put("ok", true).put("enabled", enabled).put("intervalMinutes", interval));
    }

    @PluginMethod
    public void syncJewelPosition(PluginCall call) {
        boolean onLeft = call.getBoolean("onLeft", false);
        double yRatioDouble = call.getDouble("yRatio", 0.72);
        float yRatio = (float) Math.max(0.08, Math.min(0.90, yRatioDouble));

        getPrefs().edit()
            .putBoolean("jewel_on_left", onLeft)
            .putFloat("jewel_y_ratio", yRatio)
            .apply();

        ZahedBackgroundAudioService.setAppInForeground(true);
        ZahedBackgroundAudioService.syncExternalPosition(onLeft, yRatio);
        call.resolve(new JSObject().put("ok", true));
    }

    @PluginMethod
    public void requestBatteryOptimizationExemption(PluginCall call) {
        Context ctx = getContext();
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                PowerManager pm = (PowerManager) ctx.getSystemService(Context.POWER_SERVICE);
                if (pm != null && !pm.isIgnoringBatteryOptimizations(ctx.getPackageName())) {
                    Intent intent = new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS);
                    intent.setData(Uri.parse("package:" + ctx.getPackageName()));
                    intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    ctx.startActivity(intent);
                }
            }
            call.resolve(new JSObject().put("ok", true));
        } catch (Exception e) {
            call.resolve(new JSObject().put("ok", false));
        }
    }

    @PluginMethod
    public void requestExactAlarmPermission(PluginCall call) {
        Context ctx = getContext();
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
                if (am != null && !am.canScheduleExactAlarms()) {
                    Intent intent = new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM);
                    intent.setData(Uri.parse("package:" + ctx.getPackageName()));
                    intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    ctx.startActivity(intent);
                }
            }
            call.resolve(new JSObject().put("ok", true));
        } catch (Exception e) {
            call.resolve(new JSObject().put("ok", false));
        }
    }

    @PluginMethod
    public void requestOverlayPermission(PluginCall call) {
        Context ctx = getContext();
        try {
            if (!Settings.canDrawOverlays(ctx)) {
                Intent intent = new Intent(
                    Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
                    Uri.parse("package:" + ctx.getPackageName())
                );
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                ctx.startActivity(intent);
                call.resolve(new JSObject().put("granted", false).put("openedSettings", true));
                return;
            }
            call.resolve(new JSObject().put("granted", true).put("openedSettings", false));
        } catch (Exception e) {
            call.resolve(new JSObject().put("granted", false).put("openedSettings", false));
        }
    }

    @PluginMethod
    public void startBackgroundService(PluginCall call) {
        Context ctx = getContext();
        getPrefs().edit().putBoolean("bg_service_enabled", true).apply();
        ZahedBackgroundAudioService.ensureStarted(ctx);
        call.resolve(new JSObject().put("ok", true));
    }

    @PluginMethod
    public void stopBackgroundService(PluginCall call) {
        Context ctx = getContext();
        getPrefs().edit().putBoolean("bg_service_enabled", false).apply();
        ZahedBackgroundAudioService.reloadConfigFromPrefs();
        call.resolve(new JSObject().put("ok", true));
    }

    @PluginMethod
    public void showFloatingJewel(PluginCall call) {
        Context ctx = getContext();
        if (!Settings.canDrawOverlays(ctx)) {
            Intent intent = new Intent(
                Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
                Uri.parse("package:" + ctx.getPackageName())
            );
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            ctx.startActivity(intent);
            call.resolve(new JSObject().put("ok", false).put("needsPermission", true));
            return;
        }
        getPrefs().edit()
            .putBoolean("floating_jewel_enabled", true)
            .putBoolean("floating_jewel_user_disabled", false)
            .apply();
        ZahedBackgroundAudioService.ensureStarted(ctx);
        ZahedBackgroundAudioService.reloadConfigFromPrefs();
        call.resolve(new JSObject().put("ok", true).put("needsPermission", false));
    }

    @PluginMethod
    public void hideFloatingJewel(PluginCall call) {
        getPrefs().edit()
            .putBoolean("floating_jewel_enabled", false)
            .putBoolean("floating_jewel_user_disabled", true)
            .apply();
        ZahedBackgroundAudioService.reloadConfigFromPrefs();
        call.resolve(new JSObject().put("ok", true));
    }

    @PluginMethod
    public void consumePendingRoute(PluginCall call) {
        SharedPreferences prefs = getPrefs();
        String route = prefs.getString("pending_route", "");
        if (route != null && !route.isEmpty()) {
            prefs.edit().remove("pending_route").apply();
        }
        call.resolve(new JSObject().put("route", route != null ? route : ""));
    }
}
`;

  // 4. MainActivity.java — Uses ONLY verified public Capacitor 9 APIs!
  //    - Remembers WebView Geolocation & Microphone grants permanently (ZERO repeat prompts!)
  //    - Auto-arms the unified background/floating jewel service when overlay permission is granted
  //    - Strictly enforces ONE jewel at a time (hides overlay in onResume, reveals in onStop)
  const mainActivityJava = `package com.alzahid.encyclopedia;

import android.Manifest;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Bundle;
import android.provider.Settings;
import android.webkit.GeolocationPermissions;
import android.webkit.PermissionRequest;
import androidx.core.content.ContextCompat;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebChromeClient;
import java.util.Arrays;
import java.util.List;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(ZahedNativePlugin.class);
        super.onCreate(savedInstanceState);
        installPersistentPermissionWebChromeClient();
        captureShortcutRoute(getIntent());
    }

    private boolean isOwnAppOrigin(Uri origin) {
        if (origin == null || getBridge() == null) return false;
        try {
            String appUrl = getBridge().getAppUrl();
            String localUrl = getBridge().getLocalUrl();
            if (appUrl != null && !appUrl.isEmpty()) {
                Uri appUri = Uri.parse(appUrl);
                if (sameOrigin(appUri, origin)) return true;
            }
            if (localUrl != null && !localUrl.isEmpty()) {
                Uri localUri = Uri.parse(localUrl);
                if (sameOrigin(localUri, origin)) return true;
            }
            String host = origin.getHost();
            return "localhost".equalsIgnoreCase(host) || "127.0.0.1".equals(host);
        } catch (Exception ignored) {
            return false;
        }
    }

    private boolean sameOrigin(Uri a, Uri b) {
        if (a == null || b == null) return false;
        String sa = a.getScheme();
        String sb = b.getScheme();
        String ha = a.getHost();
        String hb = b.getHost();
        return sa != null && ha != null && sa.equalsIgnoreCase(sb) && ha.equalsIgnoreCase(hb);
    }

    private void installPersistentPermissionWebChromeClient() {
        try {
            if (getBridge() == null || getBridge().getWebView() == null) return;
            getBridge().getWebView().setWebChromeClient(new BridgeWebChromeClient(getBridge()) {
                @Override
                public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback callback) {
                    boolean hasFine = ContextCompat.checkSelfPermission(MainActivity.this, Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED;
                    boolean hasCoarse = ContextCompat.checkSelfPermission(MainActivity.this, Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED;
                    if (hasFine || hasCoarse) {
                        callback.invoke(origin, true, true);
                        return;
                    }
                    super.onGeolocationPermissionsShowPrompt(origin, callback);
                }

                @Override
                public void onPermissionRequest(final PermissionRequest request) {
                    List<String> resources = Arrays.asList(request.getResources());
                    boolean wantsAudio = resources.contains(PermissionRequest.RESOURCE_AUDIO_CAPTURE);
                    boolean wantsVideo = resources.contains(PermissionRequest.RESOURCE_VIDEO_CAPTURE);
                    boolean hasAudio = ContextCompat.checkSelfPermission(MainActivity.this, Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED;
                    boolean hasCamera = ContextCompat.checkSelfPermission(MainActivity.this, Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED;

                    if (wantsAudio && hasAudio && (!wantsVideo || hasCamera)) {
                        if (isOwnAppOrigin(request.getOrigin())) {
                            request.grant(request.getResources());
                            return;
                        }
                    }
                    super.onPermissionRequest(request);
                }
            });
        } catch (Exception ignored) {
        }
    }

    @Override
    public void onResume() {
        super.onResume();
        ZahedBackgroundAudioService.setAppInForeground(true);
        autoArmFloatingJewelIfAllowed();
    }

    private void autoArmFloatingJewelIfAllowed() {
        try {
            if (!Settings.canDrawOverlays(this)) return;
            SharedPreferences prefs = getSharedPreferences("zahed_native_prefs", MODE_PRIVATE);
            if (prefs.getBoolean("floating_jewel_user_disabled", false)) return;

            if (!prefs.getBoolean("floating_jewel_enabled", false) || !ZahedBackgroundAudioService.isJewelOverlayActive) {
                prefs.edit().putBoolean("floating_jewel_enabled", true).apply();
                ZahedBackgroundAudioService.ensureStarted(this);
                ZahedBackgroundAudioService.reloadConfigFromPrefs();
            }
        } catch (Exception ignored) {
        }
    }

    @Override
    public void onStop() {
        super.onStop();
        ZahedBackgroundAudioService.setAppInForeground(false);
    }

    @Override
    public void onDestroy() {
        ZahedBackgroundAudioService.setAppInForeground(false);
        super.onDestroy();
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        captureShortcutRoute(intent);
    }

    private void captureShortcutRoute(Intent intent) {
        if (intent == null) return;
        String route = intent.getStringExtra("zahed_route");
        if (route != null && !route.isEmpty()) {
            SharedPreferences prefs = getSharedPreferences("zahed_native_prefs", MODE_PRIVATE);
            prefs.edit().putString("pending_route", route).apply();
        }
    }
}
`;

  fs.writeFileSync(path.join(JAVA_PKG_DIR, 'ZahedBackgroundAudioService.java'), unifiedServiceJava, 'utf8');
  fs.writeFileSync(path.join(JAVA_PKG_DIR, 'ZahedBootReceiver.java'), bootReceiverJava, 'utf8');
  fs.writeFileSync(path.join(JAVA_PKG_DIR, 'ZahedNativePlugin.java'), nativePluginJava, 'utf8');
  fs.writeFileSync(path.join(JAVA_PKG_DIR, 'MainActivity.java'), mainActivityJava, 'utf8');

  console.log(
    '[Al-Zahid APK] Generated 4 unified native Android Java components (Single Quiet Foreground Service + Overlay Jewel + Messenger Dismiss + Boot Receiver + Native Plugin + MainActivity).'
  );
}

async function downloadFileWithFallback(urls, destPath) {
  if (fs.existsSync(destPath) && fs.statSync(destPath).size > 20_000) {
    console.log(`[Al-Zahid APK] Using cached offline audio: ${path.basename(destPath)}`);
    return true;
  }
  for (const url of urls) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'Al-Zahid-Android-Builder/1.0' },
        signal: AbortSignal.timeout(25_000),
      });
      if (!res.ok) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.byteLength > 20_000) {
        fs.writeFileSync(destPath, buf);
        console.log(
          `[Al-Zahid APK] Bundled offline Adhan (${Math.round(buf.byteLength / 1024)} KB): ${path.basename(destPath)}`
        );
        return true;
      }
    } catch {
      // Try next mirror
    }
  }
  console.warn(
    `[Al-Zahid APK] Warning: could not download ${path.basename(destPath)}; Android default sound will be used.`
  );
  return false;
}

async function bundleOfflineAdhanAudio() {
  fs.mkdirSync(RAW_DIR, { recursive: true });
  await downloadFileWithFallback(
    [
      'https://cdn.aladhan.com/audio/adhans/a9.mp3',
      'https://cdn.aladhan.com/audio/adhans/a1.mp3',
      'https://archive.org/download/90---azan---90---azan--many----sound----mp3---alazan/042--.mp3',
    ],
    path.join(RAW_DIR, 'adhan.mp3')
  );
  await downloadFileWithFallback(
    [
      'https://cdn.aladhan.com/audio/adhans/a1.mp3',
      'https://cdn.aladhan.com/audio/adhans/a2.mp3',
    ],
    path.join(RAW_DIR, 'adhan_fajr.mp3')
  );
}

function applyLiveAppUrlIfConfigured() {
  const rawUrl = (process.env.LIVE_APP_URL || '').trim();
  if (!rawUrl) return;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') {
      console.warn('[Al-Zahid APK] Skipping non-HTTPS LIVE_APP_URL:', rawUrl);
      return;
    }
    const capAssetsConfig = path.join(APP_MAIN, 'assets', 'capacitor.config.json');
    if (!fs.existsSync(capAssetsConfig)) return;
    const cfg = JSON.parse(fs.readFileSync(capAssetsConfig, 'utf8'));
    cfg.server = {
      ...(cfg.server || {}),
      url: parsed.href.replace(/\/$/, ''),
      cleartext: false,
    };
    fs.writeFileSync(capAssetsConfig, JSON.stringify(cfg, null, 2), 'utf8');
    console.log(`[Al-Zahid APK] Enabled live updates from domain: ${cfg.server.url}`);
  } catch {
    console.warn('[Al-Zahid APK] Invalid LIVE_APP_URL ignored.');
  }
}

async function main() {
  patchAndroidManifest();
  patchAppVersionGradle();
  patchArabicStrings();
  copyLauncherAndNotificationIcons();
  writeNativeAndroidSources();
  applyLiveAppUrlIfConfigured();
  await bundleOfflineAdhanAudio();
  console.log('[Al-Zahid APK] Full Native Android project is ready for Gradle APK build.');
}

main().catch((err) => {
  console.error('[Al-Zahid APK] Setup failed:', err);
  process.exit(1);
});
