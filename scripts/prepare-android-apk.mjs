import fs from 'fs';
import path from 'path';
import {
  computeAndroidVersionCode,
  computeAndroidVersionName,
} from './android-version.mjs';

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
  'android.permission.USE_BIOMETRIC',
  'android.permission.USE_FINGERPRINT',
  'android.permission.REQUEST_INSTALL_PACKAGES',
];

// SINGLE unified foreground service hosting BOTH background playback AND the floating jewel + gentle screen adhkar
// -> GUARANTEES only ONE quiet notification in the Android notification shade (NEVER 2 app notifications!)
const SERVICE_AND_RECEIVER_XML = `
        <service
            android:name=".ZahedBackgroundAudioService"
            android:enabled="true"
            android:exported="false"
            android:stopWithTask="false"
            android:foregroundServiceType="mediaPlayback|specialUse">
            <property
                android:name="android.app.PROPERTY_SPECIAL_USE_FGS_SUBTYPE"
                android:value="Al-Zahid unified background worship audio, floating orb, and gentle screen adhkar" />
        </service>

        <receiver
            android:name=".ZahedAlarmReceiver"
            android:enabled="true"
            android:exported="false" />

        <service
            android:name=".ZahedKeepAliveJobService"
            android:enabled="true"
            android:exported="false"
            android:permission="android.permission.BIND_JOB_SERVICE" />

        <receiver
            android:name=".ZahedBootReceiver"
            android:enabled="true"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.BOOT_COMPLETED" />
                <action android:name="android.intent.action.LOCKED_BOOT_COMPLETED" />
                <action android:name="android.intent.action.MY_PACKAGE_REPLACED" />
                <action android:name="android.intent.action.QUICKBOOT_POWERON" />
                <action android:name="com.htc.intent.action.QUICKBOOT_POWERON" />
                <action android:name="com.alzahid.encyclopedia.ACTION_REVIVE_SERVICE" />
                <action android:name="com.alzahid.encyclopedia.ACTION_GENTLE_DHIKR_TICK" />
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
  if (!xml.includes('android:usesCleartextTraffic=')) {
    xml = xml.replace('<application', '<application\n        android:usesCleartextTraffic="true"');
  }

  const missingTags = REQUIRED_PERMISSIONS.filter((perm) => !xml.includes(perm)).map(
    (perm) => `    <uses-permission android:name="${perm}" />`
  );

  if (missingTags.length > 0) {
    xml = xml.replace('</manifest>', `${missingTags.join('\n')}\n</manifest>`);
  }

  // Android 11+ package visibility for Chrome Custom Tabs (prevents "Open with" chooser & auto-closes tab on return!)
  if (!xml.includes('android.support.customtabs.action.CustomTabsService')) {
    const customTabsQuery = `
    <queries>
        <intent>
            <action android:name="android.support.customtabs.action.CustomTabsService" />
        </intent>
    </queries>
`;
    xml = xml.replace('</manifest>', `${customTabsQuery}</manifest>`);
  }

  if (!xml.includes('ZahedBackgroundAudioService')) {
    xml = xml.replace('</application>', `${SERVICE_AND_RECEIVER_XML}\n    </application>`);
  }

  // Deep link for secure Chrome -> Android APK Google Sign-In callback (alzahid://auth-callback)
  if (!xml.includes('android:scheme="alzahid"')) {
    const authDeepLinkFilter = `
            <intent-filter>
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.BROWSABLE" />
                <data android:scheme="alzahid" android:host="auth-callback" />
            </intent-filter>
        </activity>`;
    xml = xml.replace('</activity>', authDeepLinkFilter);
  }

  fs.writeFileSync(MANIFEST_PATH, xml, 'utf8');
  console.log(
    `[Al-Zahid APK] AndroidManifest.xml updated (${missingTags.length} permissions + single unified service + auth deep link & boot receiver).`
  );
}

function patchFilePathsXml() {
  const xmlDir = path.join(RES_DIR, 'xml');
  fs.mkdirSync(xmlDir, { recursive: true });
  const fpPath = path.join(xmlDir, 'file_paths.xml');
  if (!fs.existsSync(fpPath)) {
    fs.writeFileSync(
      fpPath,
      `<?xml version="1.0" encoding="utf-8"?>\n<paths xmlns:android="http://schemas.android.com/apk/res/android">\n    <external-path name="my_images" path="." />\n    <cache-path name="apk_updates" path="updates/" />\n</paths>\n`,
      'utf8'
    );
    return;
  }
  let xml = fs.readFileSync(fpPath, 'utf8');
  if (!xml.includes('apk_updates')) {
    xml = xml.replace('</paths>', '    <cache-path name="apk_updates" path="updates/" />\n</paths>');
    fs.writeFileSync(fpPath, xml, 'utf8');
  }
}

function patchAppVersionGradle() {
  if (!fs.existsSync(APP_GRADLE)) return;
  const runNum = Number(process.env.GITHUB_RUN_NUMBER || '0');
  const versionCode = computeAndroidVersionCode(runNum);
  const versionName = computeAndroidVersionName(runNum);
  let gradle = fs.readFileSync(APP_GRADLE, 'utf8');
  gradle = gradle.replace(/versionCode\s+\d+/, `versionCode ${versionCode}`);
  gradle = gradle.replace(/versionName\s+"[^"]*"/, `versionName "${versionName}"`);

  // Pin deterministic signingConfigs.debug keystore path so in-place APK upgrades NEVER conflict
  // across runner images or ANDROID_USER_HOME differences.
  if (!gradle.includes('alzahid-pinned-debug-signing')) {
    const signingBlock = `    // alzahid-pinned-debug-signing
    signingConfigs {
        debug {
            def pinnedKs = file(System.getProperty("user.home") + "/.android/debug.keystore")
            if (pinnedKs.exists()) {
                storeFile pinnedKs
                storePassword "android"
                keyAlias "androiddebugkey"
                keyPassword "android"
            }
        }
    }
    buildTypes {
        debug {
            signingConfig signingConfigs.debug
        }
    }
`;
    gradle = gradle.replace(/android\s*\{/, `android {\n${signingBlock}`);
  }

  if (!gradle.includes('androidx.browser:browser')) {
    gradle = gradle.replace(
      /dependencies\s*\{/,
      'dependencies {\n    implementation "androidx.browser:browser:1.8.0"'
    );
  }
  fs.writeFileSync(APP_GRADLE, gradle, 'utf8');
  console.log(`[Al-Zahid APK] Updated Android versionCode=${versionCode}, versionName=${versionName} (+ Chrome Custom Tabs + pinned signing).`);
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
  const maskable512 = path.join(ROOT, 'public', 'icon-512-maskable.png');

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
  const srcAdaptive = fs.existsSync(maskable512) ? maskable512 : srcLauncher;

  if (srcLauncher && fs.existsSync(srcLauncher)) {
    for (const dir of mipmapDirs) {
      const targetDir = path.join(RES_DIR, dir);
      if (!fs.existsSync(targetDir)) continue;
      fs.copyFileSync(srcLauncher, path.join(targetDir, 'ic_launcher.png'));
      if (srcAdaptive && fs.existsSync(srcAdaptive)) {
        fs.copyFileSync(srcAdaptive, path.join(targetDir, 'ic_launcher_foreground.png'));
        fs.copyFileSync(srcAdaptive, path.join(targetDir, 'ic_launcher_round.png'));
      }
    }
    console.log('[Al-Zahid APK] Copied Al-Zahid launcher, adaptive maskable, jewel & notification icons.');
  }

  const icBgPath = path.join(RES_DIR, 'values', 'ic_launcher_background.xml');
  if (fs.existsSync(icBgPath)) {
    const bgXml = fs
      .readFileSync(icBgPath, 'utf8')
      .replace(/#[0-9A-Fa-f]{6,8}/g, '#0a3f4a');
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
  //    - Draws the IDENTICAL luxury Floating Al-Zahid Jewel ONLY when app is in background (ZERO double jewels!)
  //    - SAMSUNG-PROOF half-edge tucking: jewelRoot stays flush at x=0 or x=screenW-60dp with clipChildren=true,
  //      and medallionGroup smoothly translates ±32dp into the clipped edge & fades to 28% opacity after 2.5s idle!
  //    - Tapping the jewel opens the IDENTICAL 7-icon horizontal colored capsule (Mushaf, Adhkar, Tasbih, Radio,
  //      Alerts/Prayer, Home, and 3-Lines Menu ≡) — tapping ≡ opens the full Quick Shortcuts Menu!
  //    - Messenger-style bottom-center red "✕" drag-to-dismiss target + genuine Temporary Hide (returns on next app open!)
  //    - Gentle Screen Adhkar ("أذكار الشاشة الهادئة") non-blocking top ribbon outside the app
  const unifiedServiceJava = `package com.alzahid.encyclopedia;

import android.animation.ObjectAnimator;
import android.animation.ValueAnimator;
import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.SharedPreferences;
import android.content.pm.ServiceInfo;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.DashPathEffect;
import android.graphics.Outline;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.PixelFormat;
import android.graphics.RadialGradient;
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.media.AudioAttributes;
import android.media.AudioFocusRequest;
import android.media.AudioFormat;
import android.media.AudioManager;
import android.media.AudioTrack;
import android.media.MediaMetadata;
import android.media.MediaPlayer;
import android.media.session.MediaSession;
import android.media.session.PlaybackState;
import android.net.wifi.WifiManager;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import android.os.SystemClock;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.provider.Settings;
import android.text.SpannableStringBuilder;
import android.text.Spanned;
import android.text.style.BackgroundColorSpan;
import android.text.style.ForegroundColorSpan;
import android.text.style.StyleSpan;
import android.util.DisplayMetrics;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.ViewOutlineProvider;
import android.view.WindowManager;
import android.view.animation.DecelerateInterpolator;
import android.view.animation.LinearInterpolator;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.HorizontalScrollView;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.SeekBar;
import android.widget.TextView;
import androidx.core.app.NotificationCompat;
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONArray;
import org.json.JSONObject;

public class ZahedBackgroundAudioService extends Service {
    public static final String CHANNEL_ID = "alzahid_unified_media_v4";
    public static final int NOTIFICATION_ID = 9001;

    public static volatile boolean isRunning = false;
    public static volatile boolean isBackgroundAudioActive = false;
    public static volatile boolean isJewelOverlayActive = false;
    public static final String ACTION_REVIVE_SERVICE = "com.alzahid.encyclopedia.ACTION_REVIVE_SERVICE";
    public static final String ACTION_GENTLE_DHIKR_TICK = "com.alzahid.encyclopedia.ACTION_GENTLE_DHIKR_TICK";
    public static final String ACTION_MEDIA_TOGGLE = "com.alzahid.encyclopedia.ACTION_MEDIA_TOGGLE";
    public static final String ACTION_MEDIA_STOP = "com.alzahid.encyclopedia.ACTION_MEDIA_STOP";
    private static final int WATCHDOG_REQ_CODE = 7788;
    private static final int GENTLE_DHIKR_REQ_CODE = 7789;
    private static final int MEDIA_TOGGLE_REQ_CODE = 7791;
    private static final int MEDIA_STOP_REQ_CODE = 7792;
    private WifiManager.WifiLock wifiLock;
    private AudioManager audioManager;
    private AudioFocusRequest audioFocusRequest;
    private boolean hasAudioFocus = false;
    private MediaSession mediaSession;
    private MediaPlayer nativePlayer;
    private boolean nativePlayerPlaying = false;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private final AudioManager.OnAudioFocusChangeListener audioFocusChangeListener = focusChange -> {
        if (focusChange == AudioManager.AUDIOFOCUS_LOSS_TRANSIENT_CAN_DUCK) {
            if (nativePlayer != null && nativePlayerPlaying) {
                try {
                    nativePlayer.setVolume(0.25f, 0.25f);
                } catch (Exception ignored) {
                }
            }
        } else if (focusChange == AudioManager.AUDIOFOCUS_GAIN) {
            if (nativePlayer != null && nativePlayerPlaying) {
                try {
                    nativePlayer.setVolume(1.0f, 1.0f);
                } catch (Exception ignored) {
                }
            }
        } else if (focusChange == AudioManager.AUDIOFOCUS_LOSS) {
            hasAudioFocus = false;
            if (nativePlayer != null && nativePlayerPlaying) {
                try {
                    nativePlayer.pause();
                    nativePlayerPlaying = false;
                    mainHandler.post(() -> {
                        updateNativeRadioCardUi();
                        startUnifiedQuietForeground();
                    });
                } catch (Exception ignored) {
                }
            }
        }
    };
    // IMPORTANT: Must default to FALSE so when Android restarts this service in background after Doze/Power-Saver,
    // the Floating Jewel & Gentle Screen Adhkar immediately appear! MainActivity.onResume() sets it to true when app opens.
    public static volatile boolean appInForeground = false;
    public static volatile boolean temporarilyHiddenUntilNextOpen = false;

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

    // Native Mini Vintage Radio streams (mode 0 = Radio, 1 = Rare Recitations, 2 = Adhkar)
    private static final String[] RADIO_NAMES = new String[]{
        "إذاعة القرآن الكريم — القاهرة ٩٨.٢",
        "إذاعة القرآن الكريم — السعودية",
        "إذاعة الحرم المكي المباشرة",
        "إذاعة الشيخ محمود خليل الحصري",
        "إذاعة الشيخ محمد صديق المنشاوي",
        "إذاعة الشيخ عبد الباسط عبد الصمد",
        "إذاعة التلاوات الخاشعة",
        "إذاعة تفسير الشيخ الشعراوي"
    };
    private static final String[] RADIO_URLS = new String[]{
        "https://stream.radiojar.com/8s5u5tpdtwzuv",
        "https://stream.radiojar.com/4wqre23fytzuv",
        "https://backup.qurango.net/radio/tarateel",
        "https://backup.qurango.net/radio/mahmoud_khalil_alhussary",
        "https://backup.qurango.net/radio/mohammed_siddiq_alminshawi",
        "https://backup.qurango.net/radio/abdulbasit_abdulsamad_mojawwad",
        "https://backup.qurango.net/radio/salma",
        "https://backup.qurango.net/radio/tafseer"
    };
    private static final String[] RARE_NAMES = new String[]{
        "قرآن المغرب — الشيخ محمد رفعت (سورة هود)",
        "قرآن المغرب — الشيخ مصطفى إسماعيل (مريم والحاقة)",
        "قرآن المغرب — الشيخ عبد الباسط (آل عمران)",
        "قرآن المغرب — الشيخ محمود علي البنا (النمل)",
        "قرآن المغرب — الشيخ طه الفشني (ق والذاريات)",
        "قرآن المغرب — الشيخ كامل يوسف البهتيمي (فصلت)",
        "حفلة خارجية نادرة — الشيخ عبد الباسط ١",
        "سهرة قرآنية نادرة — الشيخ عبد الباسط ٢"
    };
    private static final String[] RARE_URLS = new String[]{
        "https://archive.org/download/6143325-7-2012/6143325-7-2012..mp3",
        "https://archive.org/download/9143328-7-2012/9143328-7-2012..mp3",
        "https://archive.org/download/2143321-7-2012/2143321-7-2012..mp3",
        "https://archive.org/download/3143322-7-2012/3143322-7-2012..mp3",
        "https://archive.org/download/23-7-201241433/4143323-7-2012..mp3",
        "https://archive.org/download/8143327-7-2012/8143327-7-2012..mp3",
        "https://archive.org/download/way2sona_20160404_1544/222.mp3",
        "https://archive.org/download/way2sona_20160404_1544/226.mp3"
    };
    private static final String[] ADHKAR_AUDIO_NAMES = new String[]{
        "أذكار الصباح الصوتية — العفاسي",
        "أذكار المساء الصوتية — العفاسي",
        "الرقية الشرعية الكاملة — العفاسي"
    };
    private static final String[] ADHKAR_AUDIO_URLS = new String[]{
        "https://backup.qurango.net/radio/athkar_sabah",
        "https://backup.qurango.net/radio/athkar_masa",
        "https://backup.qurango.net/radio/roqiah"
    };
    private static final String[] NATIVE_ADHKAR_CARDS = new String[]{
        "آية الكرسي: اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ... (مرة واحدة)",
        "سيد الاستغفار: اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ... (مرة واحدة)",
        "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ. (٣ مرات)",
        "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا. (٣ مرات)",
        "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ. (٧ مرات)",
        "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ. (مرة واحدة)",
        "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
        "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ. (٣ مرات)"
    };
    private final List<String> dynamicRadioNames = new ArrayList<>();
    private final List<String> dynamicRadioUrls = new ArrayList<>();

    private PowerManager.WakeLock wakeLock;
    private WindowManager windowManager;

    private View bgKeepAliveAnchor;
    private FrameLayout jewelRoot;
    private FrameLayout medallionGroup;
    private ObjectAnimator ringAnimator;
    private ValueAnimator snapXAnimator;
    private WindowManager.LayoutParams jewelParams;

    private LinearLayout dismissZoneRoot;
    private FrameLayout dismissCircle;
    private boolean dismissZoneShown = false;
    private boolean hoveringDismissZone = false;

    private View capsuleRoot;
    private boolean capsuleOpen = false;
    private View menuRoot;
    private boolean menuOpen = false;
    private View subCardRoot;
    private String activeSubCardKind = ""; // "radio" | "alerts" | "tasbih" | ""
    private View dhikrToastRoot;
    private long lastOutsideCloseMs = 0L;

    // External Floating Tasbih overlay state (Heart Mode + Beads Mode + Salawat/Istighfar Formulas + Custom Tasbih + Challenges)
    private static final String[] TASBIH_DHIKR_LIST = new String[]{
        "سبحان الله",
        "الحمد لله",
        "الله أكبر",
        "لا إله إلا الله",
        "أستغفر الله العظيم",
        "صَلَّى اللَّهُ عَلَى مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ."
    };
    private static final String[] TASBIH_SALAWAT_LABELS = new String[]{
        "الصيغة الأولى",
        "الصيغة الثانية",
        "الصيغة الثالثة",
        "الصيغة الرابعة",
        "الصيغة الخامسة",
        "الصيغة السادسة",
        "الصلاة الإبراهيمية"
    };
    private static final String[] TASBIH_SALAWAT_TEXTS = new String[]{
        "صَلَّى اللَّهُ عَلَى مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ.",
        "اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ.",
        "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى سَيِّدِنَا مُحَمَّدٍ.",
        "اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ النَّبِيِّ الْأُمِّيِّ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلِّمْ.",
        "اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلِّمْ تَسْلِيمًا كَثِيرًا.",
        "اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ وَعَلَى أَصْحَابِ سَيِّدِنَا مُحَمَّدٍ وَعَلَى أَنْصَارِ سَيِّدِنَا مُحَمَّدٍ وَعَلَى أَزْوَاجِ سَيِّدِنَا مُحَمَّدٍ وَعَلَى ذُرِّيَّةِ سَيِّدِنَا مُحَمَّدٍ وَسَلِّمْ تَسْلِيمًا كَثِيرًا.",
        "اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى سَيِّدِنَا إِبْرَاهِيمَ وَعَلَى آلِ سَيِّدِنَا إِبْرَاهِيمَ، وَبَارِكْ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى سَيِّدِنَا إِبْرَاهِيمَ وَعَلَى آلِ سَيِّدِنَا إِبْرَاهِيمَ فِي الْعَالَمِينَ إِنَّكَ حَمِيدٌ مَجِيدٌ."
    };
    private static final String[] TASBIH_ISTIGHFAR_TEXTS = new String[]{
        "أَسْتَغْفِرُ اللَّهَ",
        "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ وَأَتُوبُ إِلَيْهِ",
        "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ"
    };
    private final List<String> customTasbihIds = new ArrayList<>();
    private final List<String> customTasbihTexts = new ArrayList<>();
    private final List<Integer> customTasbihTargets = new ArrayList<>();
    private final List<Boolean> customTasbihEnabled = new ArrayList<>();
    private int tasbihCount = 0;
    private int tasbihTotal = 0;
    private int tasbihDhikrIdx = 0;
    private int tasbihSalawatIdx = 0;
    private int tasbihIstighfarIdx = 0;
    private int salawatChallengeCount = 0;
    private int salawatChallengeTarget = 1000000;
    private int istighfarChallengeCount = 0;
    private int istighfarChallengeTarget = 1000000;
    private boolean tasbihChallengeMode = false;
    private int tasbihChallengeIdx = 0; // 0 = Million Salawat, 1 = Million Istighfar
    private boolean tasbihHeartMode = true;
    private int tasbihBeadStyleIdx = 0; // 0 = emerald, 1 = amber, 2 = ruby, 3 = sapphire, 4 = oud, 5 = amethyst
    private int tasbihEnabledMask = 63; // 6-bit mask (default all 6 enabled)
    private int tasbihTargetsMask = 0;  // 6-bit mask (bit=0 => 33, bit=1 => 100)
    private boolean tasbihPickerOpen = false;
    private boolean tasbihAddCustomOpen = false;
    private boolean tasbihFormulaOpen = false;
    private TextView tasbihDhikrView;
    private TextView tasbihEnlargeBtn;
    private LinearLayout tasbihPreviewCard;
    private TextView tasbihPreviewTitle;
    private TextView tasbihPreviewBody;
    private String lastNativePreviewKey = "";
    private String lastRenderedDhikrText = "";
    private boolean lastRenderedPickerOpen = false;
    private boolean lastRenderedFormulaOpen = false;
    private int lastRenderedDhikrIdx = -1;
    private boolean lastRenderedChallengeMode = false;
    private int lastRenderedChallengeIdx = -1;
    private LinearLayout tasbihPickerPanel;
    private TextView tasbihFormulaChip;
    private LinearLayout tasbihFormulaPanel;
    private TextView tasbihChallengeBanner;
    private TextView tasbihCountView;
    private TextView tasbihTotalView;
    private TextView tasbihResetBtn;
    private TextView tasbihIconView;
    private FrameLayout tasbihMainBtnView;
    private NativeEcgMonitorView tasbihEcgView;
    private NativeBeadsArcView tasbihBeadsView;
    private LinearLayout tasbihBeadSwatchesRow;
    private TextView tasbihWirdTab;
    private TextView tasbihChallengeTab;
    private LinearLayout tasbihModeRow;
    private TextView tasbihModeHeartTab;
    private TextView tasbihModeBeadTab;
    private final Runnable hideTasbihPreviewRunnable = () -> {
        if (tasbihPreviewCard != null) {
            tasbihPreviewCard.setVisibility(View.GONE);
        }
    };
    private final Runnable tasbihAutoAdvanceRunnable = () -> {
        if (!"tasbih".equals(activeSubCardKind) || subCardRoot == null) return;
        int curTarget = getNativeTasbihTarget(tasbihDhikrIdx);
        if (tasbihCount < curTarget) return;
        tasbihDhikrIdx = getNextEnabledNativeDhikrIdx(tasbihDhikrIdx, 1);
        tasbihCount = 0;
        getPrefs().edit()
            .putInt("native_tasbih_dhikr_idx", tasbihDhikrIdx)
            .putInt("native_tasbih_count", 0)
            .commit();
        updateNativeTasbihUi();
    };

    // Real native MediaPlayer for outside-app Mini Vintage Radio!
    private boolean nativePlayerPreparing = false;
    private int nativeAudioMode = 0; // 0 = radio, 1 = quran, 2 = adhkar
    private int nativeAudioIndex = 0;
    private TextView radioTitleView;
    private TextView radioFreqView;
    private TextView radioPlayBtnView;
    private SeekBar radioSeekBar;
    private TextView radioTimeView;
    private boolean radioUserSeeking = false;

    // External Floating Mini Mushaf state (True Fullscreen Expand/Shrink + Pen 100% Font Zoom + Favorites + 5 Core Reciters)
    private static final String[] MUSHAF_CORE_RECITER_NAMES = new String[]{
        "البنا",
        "الحصري",
        "محمد جبريل",
        "العفاسي",
        "عبد الباسط"
    };
    private static final String[] MUSHAF_CORE_RECITER_SERVERS = new String[]{
        "https://cdn.mp3quran.net/audio/mahmoud-banna/r1/",
        "https://cdn.mp3quran.net/audio/mahmoud-husary/r1/",
        "https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/",
        "https://cdn.mp3quran.net/audio/mishary-alafasy/r1/",
        "https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/"
    };
    private final List<String> mushafReciterNames = new ArrayList<>();
    private final List<String> mushafReciterServers = new ArrayList<>();
    private int mushafSurahNum = 1;
    private boolean mushafExpanded = false;
    private boolean mushafNightMode = false;
    private boolean radioExpanded = false;
    private boolean mushafRepeatSurah = false;
    private int mushafFontScalePct = 100;
    private int mushafReciterIdx = 0;
    private boolean nativePlayingMushaf = false;
    private TextView mushafHeaderTitleView;
    private TextView mushafTopCartoucheView;
    private TextView mushafBottomCartoucheView;
    private ScrollView mushafScrollView;
    private TextView mushafBodyView;
    private TextView mushafFontPctView;
    private TextView mushafPlayBtnView;
    private TextView mushafRepeatBtnView;
    private LinearLayout mushafReciterStripView;
    private String mushafRawText = "";
    private final List<int[]> mushafAyahRanges = new ArrayList<>();
    private int lastHighlightedMushafAyahIdx = -1;

    private boolean dockedOnLeft = false;
    private float savedYRatio = 0.72f;
    private int outerPx = 0;
    private int dhikrCursor = 0;

    private final Runnable idleDockRunnable = this::applyIdleDockState;
    private final Runnable capsuleAutoCloseRunnable = () -> {
        if (capsuleOpen && !menuOpen && subCardRoot == null) {
            closeCapsuleAndMenu();
            applyIdleDockState();
        }
    };
    private final Runnable audioAutoCollapseRunnable = () -> {
        if ("radio".equals(activeSubCardKind) && !radioExpanded && subCardRoot != null && nativePlayerPlaying) {
            closeCapsuleAndMenu();
            applyIdleDockState();
        }
    };
    private final Runnable mushafAyahTickRunnable = new Runnable() {
        @Override
        public void run() {
            updateNativeMushafAyahHighlight();
            if (nativePlayingMushaf && nativePlayerPlaying && "mushaf".equals(activeSubCardKind)) {
                mainHandler.postDelayed(this, 450L);
            }
        }
    };
    private final Runnable radioSeekTickRunnable = new Runnable() {
        @Override
        public void run() {
            updateNativeRadioSeekUi();
            if (!nativePlayingMushaf && nativePlayerPlaying && "radio".equals(activeSubCardKind) && (nativeAudioMode == 1 || nativeAudioMode == 2)) {
                mainHandler.postDelayed(this, 500L);
            }
        }
    };
    private final Runnable hideDhikrRunnable = this::dismissGentleDhikrToast;
    private final Runnable gentleDhikrTickRunnable = new Runnable() {
        @Override
        public void run() {
            if (!appInForeground && !temporarilyHiddenUntilNextOpen && isJewelOverlayActive && Settings.canDrawOverlays(ZahedBackgroundAudioService.this)) {
                showGentleDhikrToast();
            }
            scheduleNextGentleDhikr();
        }
    };

    public static void setAppInForeground(boolean inForeground) {
        appInForeground = inForeground;
        if (inForeground) {
            // Re-opening Al-Zahid naturally clears any previous "temporary hide" so jewel returns next time user exits!
            temporarilyHiddenUntilNextOpen = false;
        }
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

    public static boolean isAnyAudioPlaying(Context ctx) {
        if (isBackgroundAudioActive) return true;
        ZahedBackgroundAudioService inst = activeInstance;
        if (inst != null && (inst.nativePlayerPlaying || inst.nativePlayerPreparing)) {
            return true;
        }
        try {
            SharedPreferences prefs = ctx.getSharedPreferences("zahed_native_prefs", Context.MODE_PRIVATE);
            return prefs.getBoolean("bg_service_enabled", false);
        } catch (Exception ignored) {
            return false;
        }
    }

    private static boolean isExternalJewelAllowedByVisibility(SharedPreferences prefs) {
        String mode = prefs.getString("native_orb_visibility_mode", "background_only");
        return !"in_app_only".equals(mode);
    }

    public static void ensureStarted(Context ctx) {
        SharedPreferences prefs = ctx.getSharedPreferences("zahed_native_prefs", Context.MODE_PRIVATE);
        boolean wantBg = prefs.getBoolean("bg_service_enabled", false) || isBackgroundAudioActive;
        boolean wantJewel = prefs.getBoolean("floating_jewel_enabled", false)
            && !prefs.getBoolean("floating_jewel_user_disabled", false)
            && isExternalJewelAllowedByVisibility(prefs)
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
            // If Android 12+ deferred background FGS start during Deep Doze, re-arm quick retry
            scheduleKeepAliveWatchdog(ctx, 60_000L);
        }
    }

    private static class RotatingGoldRingView extends View {
        private final Paint ringPaint = new Paint(Paint.ANTI_ALIAS_FLAG);

        public RotatingGoldRingView(Context context, float strokePx, float dashPx, float gapPx) {
            super(context);
            ringPaint.setStyle(Paint.Style.STROKE);
            ringPaint.setColor(Color.parseColor("#FFE082"));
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

    /** Crisp custom vector icons for the 7 colored buttons of the outside-app capsule (matches in-app Lucide icons!) */
    private static class CapsuleIconView extends View {
        public static final int ICON_BOOK = 1;
        public static final int ICON_MOON = 2;
        public static final int ICON_HEART = 3;
        public static final int ICON_RADIO = 4;
        public static final int ICON_BELL = 5;
        public static final int ICON_HOME = 6;
        public static final int ICON_MENU = 7;

        private final int iconType;
        private final Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint fillPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Path path = new Path();

        public CapsuleIconView(Context context, int iconType, int color, float strokePx) {
            super(context);
            this.iconType = iconType;
            paint.setColor(color);
            paint.setStyle(Paint.Style.STROKE);
            paint.setStrokeWidth(strokePx);
            paint.setStrokeCap(Paint.Cap.ROUND);
            paint.setStrokeJoin(Paint.Join.ROUND);

            fillPaint.setColor(color);
            fillPaint.setStyle(Paint.Style.FILL);
        }

        @Override
        protected void onDraw(Canvas c) {
            super.onDraw(c);
            float w = getWidth();
            float h = getHeight();
            float cx = w / 2f;
            float cy = h / 2f;
            float u = Math.min(w, h);
            path.reset();

            switch (iconType) {
                case ICON_BOOK:
                    // Open Mushaf book pages
                    path.moveTo(cx, h * 0.28f);
                    path.lineTo(cx, h * 0.78f);
                    path.moveTo(cx, h * 0.28f);
                    path.quadTo(w * 0.30f, h * 0.22f, w * 0.16f, h * 0.28f);
                    path.lineTo(w * 0.16f, h * 0.74f);
                    path.quadTo(w * 0.30f, h * 0.68f, cx, h * 0.76f);
                    path.moveTo(cx, h * 0.28f);
                    path.quadTo(w * 0.70f, h * 0.22f, w * 0.84f, h * 0.28f);
                    path.lineTo(w * 0.84f, h * 0.74f);
                    path.quadTo(w * 0.70f, h * 0.68f, cx, h * 0.76f);
                    c.drawPath(path, paint);
                    break;
                case ICON_MOON:
                    // Crescent moon + star dot
                    RectF moonArc = new RectF(w * 0.20f, h * 0.20f, w * 0.78f, h * 0.80f);
                    c.drawArc(moonArc, 38f, 250f, false, paint);
                    c.drawCircle(w * 0.72f, h * 0.32f, u * 0.075f, fillPaint);
                    break;
                case ICON_HEART:
                    // Tri-Color Heart & Tasbih emblem matching in-app TriColorHeartBadge (Emerald + Rose + Gold)
                    path.moveTo(cx, h * 0.78f);
                    path.cubicTo(w * 0.14f, h * 0.56f, w * 0.14f, h * 0.24f, w * 0.34f, h * 0.24f);
                    path.cubicTo(w * 0.44f, h * 0.24f, cx, h * 0.34f, cx, h * 0.38f);
                    path.cubicTo(cx, h * 0.34f, w * 0.56f, h * 0.24f, w * 0.66f, h * 0.24f);
                    path.cubicTo(w * 0.86f, h * 0.24f, w * 0.86f, h * 0.56f, cx, h * 0.78f);
                    Paint heartFill = new Paint(Paint.ANTI_ALIAS_FLAG);
                    heartFill.setStyle(Paint.Style.FILL);
                    heartFill.setColor(Color.parseColor("#E11D48"));
                    c.drawPath(path, heartFill);
                    c.drawPath(path, paint);
                    Paint emeraldDot = new Paint(Paint.ANTI_ALIAS_FLAG);
                    emeraldDot.setStyle(Paint.Style.FILL);
                    emeraldDot.setColor(Color.parseColor("#34D399"));
                    c.drawCircle(cx, h * 0.50f, u * 0.10f, emeraldDot);
                    break;
                case ICON_RADIO:
                    // Vintage radio body + antenna + dial circle
                    RectF body = new RectF(w * 0.16f, h * 0.38f, w * 0.84f, h * 0.78f);
                    c.drawRoundRect(body, u * 0.10f, u * 0.10f, paint);
                    c.drawLine(w * 0.26f, h * 0.38f, w * 0.68f, h * 0.18f, paint);
                    c.drawCircle(w * 0.66f, h * 0.58f, u * 0.09f, paint);
                    c.drawLine(w * 0.26f, h * 0.54f, w * 0.46f, h * 0.54f, paint);
                    c.drawLine(w * 0.26f, h * 0.64f, w * 0.46f, h * 0.64f, paint);
                    break;
                case ICON_BELL:
                    // Notification bell
                    RectF dome = new RectF(w * 0.26f, h * 0.20f, w * 0.74f, h * 0.68f);
                    c.drawArc(dome, 180f, 180f, false, paint);
                    c.drawLine(w * 0.26f, h * 0.44f, w * 0.22f, h * 0.70f, paint);
                    c.drawLine(w * 0.74f, h * 0.44f, w * 0.78f, h * 0.70f, paint);
                    c.drawLine(w * 0.18f, h * 0.70f, w * 0.82f, h * 0.70f, paint);
                    c.drawCircle(cx, h * 0.80f, u * 0.06f, fillPaint);
                    break;
                case ICON_HOME:
                    // House roof + base
                    path.moveTo(w * 0.18f, h * 0.48f);
                    path.lineTo(cx, h * 0.20f);
                    path.lineTo(w * 0.82f, h * 0.48f);
                    path.moveTo(w * 0.26f, h * 0.46f);
                    path.lineTo(w * 0.26f, h * 0.80f);
                    path.lineTo(w * 0.74f, h * 0.80f);
                    path.lineTo(w * 0.74f, h * 0.46f);
                    c.drawPath(path, paint);
                    break;
                case ICON_MENU:
                    // Three crisp horizontal lines (≡)
                    c.drawLine(w * 0.22f, h * 0.30f, w * 0.78f, h * 0.30f, paint);
                    c.drawLine(w * 0.22f, h * 0.50f, w * 0.78f, h * 0.50f, paint);
                    c.drawLine(w * 0.22f, h * 0.70f, w * 0.78f, h * 0.70f, paint);
                    break;
            }
        }
    }

    private BroadcastReceiver screenAndPowerReceiver;

    private void registerScreenAndPowerRecoveryReceiver() {
        if (screenAndPowerReceiver != null) return;
        screenAndPowerReceiver = new BroadcastReceiver() {
            @Override
            public void onReceive(Context context, Intent intent) {
                if (intent == null || intent.getAction() == null) return;
                String act = intent.getAction();
                if (Intent.ACTION_USER_PRESENT.equals(act)
                    || Intent.ACTION_SCREEN_ON.equals(act)
                    || Intent.ACTION_SCREEN_OFF.equals(act)
                    || PowerManager.ACTION_POWER_SAVE_MODE_CHANGED.equals(act)
                    || (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M
                        && PowerManager.ACTION_DEVICE_IDLE_MODE_CHANGED.equals(act))) {
                    mainHandler.post(() -> {
                        applyStateFromPrefs();
                        startUnifiedQuietForeground();
                        scheduleKeepAliveWatchdog(ZahedBackgroundAudioService.this, 5 * 60_000L);
                        if ((Intent.ACTION_USER_PRESENT.equals(act) || Intent.ACTION_SCREEN_ON.equals(act))
                            && !appInForeground && isJewelOverlayActive && jewelRoot != null && !temporarilyHiddenUntilNextOpen) {
                            jewelRoot.setVisibility(View.VISIBLE);
                            wakeJewel(true);
                        }
                    });
                }
            }
        };
        try {
            IntentFilter filter = new IntentFilter();
            filter.addAction(Intent.ACTION_USER_PRESENT);
            filter.addAction(Intent.ACTION_SCREEN_ON);
            filter.addAction(Intent.ACTION_SCREEN_OFF);
            filter.addAction(PowerManager.ACTION_POWER_SAVE_MODE_CHANGED);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                filter.addAction(PowerManager.ACTION_DEVICE_IDLE_MODE_CHANGED);
            }
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                registerReceiver(screenAndPowerReceiver, filter, Context.RECEIVER_NOT_EXPORTED);
            } else {
                registerReceiver(screenAndPowerReceiver, filter);
            }
        } catch (Exception ignored) {
        }
    }

    public static void scheduleKeepAliveWatchdog(Context ctx, long delayMs) {
        try {
            SharedPreferences prefs = ctx.getSharedPreferences("zahed_native_prefs", Context.MODE_PRIVATE);
            boolean wantBg = prefs.getBoolean("bg_service_enabled", false);
            boolean wantJewel = prefs.getBoolean("floating_jewel_enabled", false)
                && !prefs.getBoolean("floating_jewel_user_disabled", false)
                && isExternalJewelAllowedByVisibility(prefs);
            if (!wantBg && !wantJewel) return;

            AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
            if (am == null) return;
            Intent intent = new Intent(ctx, ZahedBootReceiver.class);
            intent.setAction(ACTION_REVIVE_SERVICE);
            int flags = PendingIntent.FLAG_UPDATE_CURRENT
                | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0);
            PendingIntent pi = PendingIntent.getBroadcast(ctx, WATCHDOG_REQ_CODE, intent, flags);
            long triggerAt = SystemClock.elapsedRealtime() + Math.max(1500L, delayMs);

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                if (am.canScheduleExactAlarms()) {
                    am.setExactAndAllowWhileIdle(AlarmManager.ELAPSED_REALTIME_WAKEUP, triggerAt, pi);
                } else {
                    am.setAndAllowWhileIdle(AlarmManager.ELAPSED_REALTIME_WAKEUP, triggerAt, pi);
                }
            } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                am.setExactAndAllowWhileIdle(AlarmManager.ELAPSED_REALTIME_WAKEUP, triggerAt, pi);
            } else {
                am.set(AlarmManager.ELAPSED_REALTIME_WAKEUP, triggerAt, pi);
            }
            // إنذار متكرر احتياطي: لو ضاع إنذار واحد بسبب Doze أو قتل جزئي، السلسلة ترجع من نفسه
            Intent repeatIntent = new Intent(ctx, ZahedBootReceiver.class);
            repeatIntent.setAction(ACTION_REVIVE_SERVICE);
            PendingIntent repeatPi = PendingIntent.getBroadcast(ctx, 7787, repeatIntent, flags);
            am.setInexactRepeating(
                AlarmManager.ELAPSED_REALTIME_WAKEUP,
                SystemClock.elapsedRealtime() + 15 * 60_000L,
                15 * 60_000L,
                repeatPi
            );
        } catch (Exception ignored) {
        }
    }

    private void initMediaSession() {
        if (mediaSession != null) return;
        try {
            mediaSession = new MediaSession(this, "AlZahidMediaSession");
            mediaSession.setFlags(
                MediaSession.FLAG_HANDLES_MEDIA_BUTTONS | MediaSession.FLAG_HANDLES_TRANSPORT_CONTROLS
            );
            mediaSession.setCallback(new MediaSession.Callback() {
                @Override
                public void onPlay() {
                    handleMediaToggleAction(true);
                }

                @Override
                public void onPause() {
                    handleMediaToggleAction(false);
                }

                @Override
                public void onStop() {
                    handleMediaStopAction();
                }
            });
        } catch (Exception ignored) {
            mediaSession = null;
        }
    }

    private void requestMediaAudioFocus() {
        try {
            if (audioManager == null) {
                audioManager = (AudioManager) getSystemService(Context.AUDIO_SERVICE);
            }
            if (audioManager == null) return;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                if (audioFocusRequest == null) {
                    AudioAttributes attrs = new AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_MEDIA)
                        .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                        .build();
                    audioFocusRequest = new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN)
                        .setAudioAttributes(attrs)
                        .setAcceptsDelayedFocusGain(true)
                        .setOnAudioFocusChangeListener(audioFocusChangeListener)
                        .build();
                }
                int res = audioManager.requestAudioFocus(audioFocusRequest);
                hasAudioFocus = (res == AudioManager.AUDIOFOCUS_REQUEST_GRANTED);
            } else {
                int res = audioManager.requestAudioFocus(
                    audioFocusChangeListener,
                    AudioManager.STREAM_MUSIC,
                    AudioManager.AUDIOFOCUS_GAIN
                );
                hasAudioFocus = (res == AudioManager.AUDIOFOCUS_REQUEST_GRANTED);
            }
        } catch (Exception ignored) {
        }
    }

    private void abandonMediaAudioFocus() {
        try {
            if (audioManager == null) return;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                if (audioFocusRequest != null) {
                    audioManager.abandonAudioFocusRequest(audioFocusRequest);
                }
            } else {
                audioManager.abandonAudioFocus(audioFocusChangeListener);
            }
            hasAudioFocus = false;
        } catch (Exception ignored) {
        }
    }

    private void handleMediaToggleAction(Boolean forcePlay) {
        if (nativePlayer != null) {
            try {
                boolean shouldPlay = forcePlay != null ? forcePlay : !nativePlayerPlaying;
                if (shouldPlay && !nativePlayerPlaying) {
                    requestMediaAudioFocus();
                    nativePlayer.start();
                    nativePlayerPlaying = true;
                    isBackgroundAudioActive = true;
                    getPrefs().edit().putBoolean("bg_service_enabled", true).commit();
                } else if (!shouldPlay && nativePlayerPlaying) {
                    nativePlayer.pause();
                    nativePlayerPlaying = false;
                }
                updateNativeRadioCardUi();
                startUnifiedQuietForeground();
                return;
            } catch (Exception ignored) {
            }
        }
        String cmd = forcePlay == null ? "toggle" : (forcePlay ? "play" : "pause");
        ZahedNativePlugin.notifyMediaCommand(cmd);
        if (Boolean.FALSE.equals(forcePlay)) {
            isBackgroundAudioActive = false;
            getPrefs().edit().putBoolean("bg_service_enabled", false).commit();
        } else if (Boolean.TRUE.equals(forcePlay)) {
            isBackgroundAudioActive = true;
            getPrefs().edit().putBoolean("bg_service_enabled", true).commit();
        }
        applyStateFromPrefs();
        startUnifiedQuietForeground();
    }

    private void handleMediaStopAction() {
        stopNativeAudio();
        isBackgroundAudioActive = false;
        getPrefs().edit().putBoolean("bg_service_enabled", false).commit();
        ZahedNativePlugin.notifyMediaCommand("stop");
        applyStateFromPrefs();
        if (isRunning && isJewelOverlayActive) {
            startUnifiedQuietForeground();
        }
    }

    @Override
    public void onCreate() {
        super.onCreate();
        activeInstance = this;
        createChannel();
        audioManager = (AudioManager) getSystemService(Context.AUDIO_SERVICE);
        initMediaSession();
        startUnifiedQuietForeground();

        PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
        if (pm != null) {
            wakeLock = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "AlZahid::UnifiedWakeLock");
            wakeLock.setReferenceCounted(false);
        }
        try {
            WifiManager wm = (WifiManager) getApplicationContext().getSystemService(Context.WIFI_SERVICE);
            if (wm != null) {
                int wifiMode = Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q
                    ? WifiManager.WIFI_MODE_FULL_LOW_LATENCY
                    : WifiManager.WIFI_MODE_FULL_HIGH_PERF;
                wifiLock = wm.createWifiLock(wifiMode, "AlZahid::UnifiedWifiLock");
                wifiLock.setReferenceCounted(false);
            }
        } catch (Exception ignored) {
            wifiLock = null;
        }
        windowManager = (WindowManager) getSystemService(WINDOW_SERVICE);
        registerScreenAndPowerRecoveryReceiver();
        ZahedKeepAliveJobService.schedule(this);
        isRunning = true;
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        String action = intent != null ? intent.getAction() : null;
        if (ACTION_MEDIA_TOGGLE.equals(action)) {
            handleMediaToggleAction(null);
            return START_STICKY;
        }
        if (ACTION_MEDIA_STOP.equals(action)) {
            handleMediaStopAction();
            return START_STICKY;
        }
        startUnifiedQuietForeground();
        applyStateFromPrefs();
        getPrefs().edit().putLong("service_last_alive", System.currentTimeMillis()).apply();
        // Refresh every 5 minutes (inside the 10-minute OEM deep-sleep threshold) so notification & jewel stay alive
        scheduleKeepAliveWatchdog(this, 5 * 60_000L);
        ZahedKeepAliveJobService.schedule(this);
        if (ACTION_GENTLE_DHIKR_TICK.equals(action)) {
            PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
            boolean screenInteractive = pm == null || pm.isInteractive();
            if (screenInteractive && !appInForeground && !temporarilyHiddenUntilNextOpen && isJewelOverlayActive && Settings.canDrawOverlays(this)) {
                mainHandler.post(this::showGentleDhikrToast);
            }
            scheduleNextGentleDhikr();
        }
        return START_STICKY;
    }

    @Override
    public void onTaskRemoved(Intent rootIntent) {
        appInForeground = false;
        try {
            startUnifiedQuietForeground();
        } catch (Exception ignored) {
        }
        scheduleKeepAliveWatchdog(getApplicationContext(), 1500L);
        ZahedKeepAliveJobService.schedule(getApplicationContext());
        super.onTaskRemoved(rootIntent);
    }

    @Override
    public void onTimeout(int startId, int fgsType) {
        ZahedKeepAliveJobService.schedule(this);
        scheduleKeepAliveWatchdog(getApplicationContext(), 60_000L);
        stopSelf(startId);
    }

    private SharedPreferences getPrefs() {
        return getSharedPreferences("zahed_native_prefs", MODE_PRIVATE);
    }

    private void applyStateFromPrefs() {
        SharedPreferences prefs = getPrefs();
        boolean wantBg = prefs.getBoolean("bg_service_enabled", false) || nativePlayerPlaying || nativePlayerPreparing;
        boolean userDisabledJewel = prefs.getBoolean("floating_jewel_user_disabled", false);
        boolean canOverlay = Settings.canDrawOverlays(this);
        boolean wantJewel = prefs.getBoolean("floating_jewel_enabled", false)
            && !userDisabledJewel
            && isExternalJewelAllowedByVisibility(prefs)
            && canOverlay;

        dockedOnLeft = prefs.getBoolean("jewel_on_left", false);
        savedYRatio = prefs.getFloat("jewel_y_ratio", 0.72f);

        // Self-heal overlay views if Android/OEM WindowManager detached them during deep phone sleep
        if (jewelRoot != null && !jewelRoot.isAttachedToWindow()) {
            removeJewelOverlayViews();
        }
        if (bgKeepAliveAnchor != null && !bgKeepAliveAnchor.isAttachedToWindow()) {
            removeBgKeepAliveAnchor();
        }

        isBackgroundAudioActive = wantBg;
        if (wantBg) {
            if (wakeLock != null && !wakeLock.isHeld()) {
                try {
                    wakeLock.acquire(12 * 60 * 60 * 1000L);
                } catch (Exception ignored) {
                }
            }
            if (wifiLock != null && !wifiLock.isHeld()) {
                try {
                    wifiLock.acquire();
                } catch (Exception ignored) {
                }
            }
            if (!hasAudioFocus) {
                requestMediaAudioFocus();
            }
            if (canOverlay) {
                ensureBgKeepAliveAnchor();
            }
        } else {
            if (wakeLock != null && wakeLock.isHeld()) {
                try {
                    wakeLock.release();
                } catch (Exception ignored) {
                }
            }
            if (wifiLock != null && wifiLock.isHeld()) {
                try {
                    wifiLock.release();
                } catch (Exception ignored) {
                }
            }
            if (!nativePlayerPlaying && !nativePlayerPreparing) {
                abandonMediaAudioFocus();
            }
            if (!wantJewel) {
                removeBgKeepAliveAnchor();
            }
        }

        if (wantJewel) {
            isJewelOverlayActive = true;
            ensureBgKeepAliveAnchor();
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
            removeBgKeepAliveAnchor();
            stopSelf();
        } else {
            startUnifiedQuietForeground();
        }
    }

    /** 1px invisible zero-touch keep-alive anchor so hiding/closing the visible Jewel NEVER drops Android's overlay/background keep-alive! */
    private void ensureBgKeepAliveAnchor() {
        if (bgKeepAliveAnchor != null || windowManager == null || !Settings.canDrawOverlays(this)) return;
        try {
            View anchor = new View(this);
            anchor.setBackgroundColor(Color.TRANSPARENT);
            int overlayType = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                ? WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY
                : WindowManager.LayoutParams.TYPE_PHONE;
            WindowManager.LayoutParams lp = new WindowManager.LayoutParams(
                1,
                1,
                overlayType,
                WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE | WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE,
                PixelFormat.TRANSLUCENT
            );
            lp.gravity = Gravity.TOP | Gravity.LEFT;
            lp.x = 0;
            lp.y = 0;
            windowManager.addView(anchor, lp);
            bgKeepAliveAnchor = anchor;
        } catch (Exception ignored) {
            bgKeepAliveAnchor = null;
        }
    }

    private void removeBgKeepAliveAnchor() {
        if (bgKeepAliveAnchor != null && windowManager != null) {
            View toRemove = bgKeepAliveAnchor;
            bgKeepAliveAnchor = null;
            try {
                windowManager.removeView(toRemove);
            } catch (Exception ignored) {
            }
        }
    }

    private void applySyncedPosition(boolean onLeft, float yRatio) {
        dockedOnLeft = onLeft;
        savedYRatio = Math.max(0.08f, Math.min(0.90f, yRatio));
        if (jewelRoot != null && jewelParams != null && windowManager != null) {
            DisplayMetrics dm = getResources().getDisplayMetrics();
            jewelParams.x = getFlushEdgeX();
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

    private float dp(float value) {
        return value * getResources().getDisplayMetrics().density;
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

    /** Flush edge X inside physical screen bounds (NEVER clamped by Samsung/Android WindowManager!) */
    private int getFlushEdgeX() {
        DisplayMetrics dm = getResources().getDisplayMetrics();
        return dockedOnLeft ? 0 : Math.max(0, dm.widthPixels - outerPx);
    }

    private void snapWindowToFlushEdge(long durationMs) {
        if (jewelRoot == null || jewelParams == null || windowManager == null) return;
        if (snapXAnimator != null) {
            try {
                snapXAnimator.cancel();
            } catch (Exception ignored) {
            }
            snapXAnimator = null;
        }
        int targetX = getFlushEdgeX();
        int startX = jewelParams.x;
        if (startX == targetX) return;
        snapXAnimator = ValueAnimator.ofInt(startX, targetX);
        snapXAnimator.setDuration(durationMs);
        snapXAnimator.setInterpolator(new DecelerateInterpolator());
        snapXAnimator.addUpdateListener(anim -> {
            if (jewelRoot == null || jewelParams == null || windowManager == null) return;
            jewelParams.x = (Integer) anim.getAnimatedValue();
            try {
                windowManager.updateViewLayout(jewelRoot, jewelParams);
            } catch (Exception ignored) {
            }
        });
        snapXAnimator.start();
    }

    private void syncForegroundVisibility(boolean inForeground) {
        if (jewelRoot == null) return;
        if (inForeground || !isJewelOverlayActive || temporarilyHiddenUntilNextOpen || !isExternalJewelAllowedByVisibility(getPrefs())) {
            mainHandler.removeCallbacks(idleDockRunnable);
            closeCapsuleAndMenu();
            hideDismissZone();
            dismissGentleDhikrToast();
            jewelRoot.setVisibility(View.GONE);
            if (ringAnimator != null && ringAnimator.isRunning()) {
                ringAnimator.pause();
            }
        } else {
            if (jewelParams != null && windowManager != null) {
                jewelParams.x = getFlushEdgeX();
                try {
                    windowManager.updateViewLayout(jewelRoot, jewelParams);
                } catch (Exception ignored) {
                }
            }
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
        snapWindowToFlushEdge(180L);
        if (medallionGroup != null) {
            medallionGroup.animate().cancel();
            medallionGroup.animate()
                .translationX(0f)
                .alpha(1.0f)
                .setDuration(200L)
                .setInterpolator(new DecelerateInterpolator())
                .start();
        }
        if (scheduleIdle && !capsuleOpen && !menuOpen && subCardRoot == null && !appInForeground && !temporarilyHiddenUntilNextOpen && isJewelOverlayActive) {
            mainHandler.postDelayed(idleDockRunnable, 2500L);
        }
    }

    /** SAMSUNG-PROOF QUARTER-RIM TUCK: Slides 75% of the 60dp jewel into the clipped edge (±45dp) at calm 30% opacity! */
    private void applyIdleDockState() {
        if (medallionGroup == null || capsuleOpen || menuOpen || subCardRoot != null || appInForeground || temporarilyHiddenUntilNextOpen || !isJewelOverlayActive) return;
        snapWindowToFlushEdge(150L);
        float tuckPx = dockedOnLeft ? -dp(45) : dp(45);
        medallionGroup.animate().cancel();
        medallionGroup.animate()
            .translationX(tuckPx)
            .alpha(0.30f)
            .setDuration(380L)
            .setInterpolator(new DecelerateInterpolator())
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
        hint.setText("اسحب هنا للإخفاء المؤقت");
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
        // Also arm a Doze-safe AlarmManager wakeup so long screen-off / Power Saver NEVER freezes gentle adhkar!
        try {
            AlarmManager am = (AlarmManager) getSystemService(Context.ALARM_SERVICE);
            if (am != null) {
                Intent intent = new Intent(this, ZahedBootReceiver.class);
                intent.setAction(ACTION_GENTLE_DHIKR_TICK);
                int flags = PendingIntent.FLAG_UPDATE_CURRENT
                    | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0);
                PendingIntent pi = PendingIntent.getBroadcast(this, GENTLE_DHIKR_REQ_CODE, intent, flags);
                long triggerAt = SystemClock.elapsedRealtime() + delayMs;
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                    am.setAndAllowWhileIdle(AlarmManager.ELAPSED_REALTIME_WAKEUP, triggerAt, pi);
                } else {
                    am.set(AlarmManager.ELAPSED_REALTIME_WAKEUP, triggerAt, pi);
                }
            }
        } catch (Exception ignored) {
        }
    }

    private void showGentleDhikrToast() {
        if (windowManager == null || appInForeground || temporarilyHiddenUntilNextOpen || !isJewelOverlayActive || !Settings.canDrawOverlays(this)) return;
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

    private void updateMediaSessionState(boolean audioPlaying, String title, String subtitle) {
        if (mediaSession == null) {
            initMediaSession();
        }
        if (mediaSession == null) return;
        try {
            MediaMetadata metadata = new MediaMetadata.Builder()
                .putString(MediaMetadata.METADATA_KEY_TITLE, title)
                .putString(MediaMetadata.METADATA_KEY_ARTIST, subtitle)
                .putString(MediaMetadata.METADATA_KEY_ALBUM, "موسوعة الزاهد")
                .build();
            mediaSession.setMetadata(metadata);

            long actions = PlaybackState.ACTION_PLAY
                | PlaybackState.ACTION_PAUSE
                | PlaybackState.ACTION_PLAY_PAUSE
                | PlaybackState.ACTION_STOP;
            int pbState = audioPlaying ? PlaybackState.STATE_PLAYING : PlaybackState.STATE_PAUSED;
            PlaybackState state = new PlaybackState.Builder()
                .setActions(actions)
                .setState(pbState, PlaybackState.PLAYBACK_POSITION_UNKNOWN, audioPlaying ? 1.0f : 0f)
                .build();
            mediaSession.setPlaybackState(state);
            mediaSession.setActive(audioPlaying);
        } catch (Exception ignored) {
        }
    }

    private void startUnifiedQuietForeground() {
        Intent openIntent = new Intent(this, MainActivity.class);
        openIntent.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        int piFlags = Build.VERSION.SDK_INT >= Build.VERSION_CODES.M
            ? PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
            : PendingIntent.FLAG_UPDATE_CURRENT;
        PendingIntent openPi = PendingIntent.getActivity(this, 0, openIntent, piFlags);

        Intent toggleIntent = new Intent(this, ZahedBackgroundAudioService.class);
        toggleIntent.setAction(ACTION_MEDIA_TOGGLE);
        PendingIntent togglePi = PendingIntent.getService(this, MEDIA_TOGGLE_REQ_CODE, toggleIntent, piFlags);

        Intent stopIntent = new Intent(this, ZahedBackgroundAudioService.class);
        stopIntent.setAction(ACTION_MEDIA_STOP);
        PendingIntent stopPi = PendingIntent.getService(this, MEDIA_STOP_REQ_CODE, stopIntent, piFlags);

        SharedPreferences prefs = getPrefs();
        boolean audioPlaying = isBackgroundAudioActive || nativePlayerPlaying || nativePlayerPreparing;
        String savedTitle = prefs.getString("bg_media_title", "");
        String savedBody = prefs.getString("bg_media_body", "");

        String notifTitle;
        String notifBody;
        if (nativePlayerPlaying || nativePlayerPreparing) {
            if (nativePlayingMushaf) {
                notifTitle = "سورة رقم " + mushafSurahNum + " — المصحف الصوتي";
                notifBody = (mushafReciterIdx >= 0 && mushafReciterIdx < mushafReciterNames.size())
                    ? mushafReciterNames.get(mushafReciterIdx)
                    : "موسوعة الزاهد";
            } else {
                String[] names = getActiveAudioNames();
                notifTitle = names.length > 0 ? names[Math.abs(nativeAudioIndex) % names.length] : "راديو الزاهد الإسلامي";
                notifBody = "البث الصوتي المباشر — موسوعة الزاهد";
            }
        } else if (audioPlaying && savedTitle != null && !savedTitle.isEmpty()) {
            notifTitle = savedTitle;
            notifBody = (savedBody != null && !savedBody.isEmpty())
                ? savedBody
                : "التشغيل الصوتي مستمر في الخلفية — موسوعة الزاهد";
        } else {
            notifTitle = "موسوعة الزاهد تعمل في الخلفية";
            notifBody = "الأذان والقرآن والأذكار وجوهرة الزاهد جاهزون — اضغط لفتح التطبيق";
        }

        updateMediaSessionState(audioPlaying, notifTitle, notifBody);

        Notification.Builder builder = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
            ? new Notification.Builder(this, CHANNEL_ID)
            : new Notification.Builder(this);

        builder
            .setContentTitle(notifTitle)
            .setContentText(notifBody)
            .setSmallIcon(R.drawable.ic_stat_zahed)
            .setContentIntent(openPi)
            .setOngoing(true)
            .setOnlyAlertOnce(true)
            .setVisibility(Notification.VISIBILITY_PUBLIC)
            .setCategory(audioPlaying ? Notification.CATEGORY_TRANSPORT : Notification.CATEGORY_SERVICE);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            builder.setForegroundServiceBehavior(Notification.FOREGROUND_SERVICE_IMMEDIATE);
        }

        if (audioPlaying) {
            builder.addAction(android.R.drawable.ic_media_pause, "إيقاف مؤقت", togglePi);
            builder.addAction(android.R.drawable.ic_menu_close_clear_cancel, "إيقاف", stopPi);
        } else {
            builder.addAction(android.R.drawable.ic_media_play, "تشغيل", togglePi);
            builder.addAction(android.R.drawable.ic_menu_close_clear_cancel, "إيقاف", stopPi);
        }

        if (mediaSession != null) {
            Notification.MediaStyle mediaStyle = new Notification.MediaStyle()
                .setMediaSession(mediaSession.getSessionToken())
                .setShowActionsInCompactView(0, 1);
            builder.setStyle(mediaStyle);
        }

        Notification notification = builder.build();

        if (Build.VERSION.SDK_INT >= 34) {
            // النوعان معاً دائماً (حتى وقت السكون) حتى تظل الخدمة مصنّفة كخدمة وسائط
            // في مديري الطاقة في Vivo Funtouch و Samsung One UI، فلا يقتلوها كخدمة خلفية عامة.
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

        // clipChildren = TRUE guarantees Samsung-proof half-edge tucking right against the physical screen edge!
        FrameLayout root = new FrameLayout(this);
        root.setClipChildren(true);
        root.setClipToPadding(true);

        FrameLayout group = new FrameLayout(this);
        group.setClipChildren(false);
        group.setClipToPadding(false);
        FrameLayout.LayoutParams groupLp = new FrameLayout.LayoutParams(outerPx, outerPx);
        groupLp.gravity = Gravity.CENTER;
        root.addView(group, groupLp);

        // 1. Bright rotating dashed golden halo ring (gleams visibly along the 25% peeking edge!)
        float ringStrokePx = Math.max(4f, 2.5f * getResources().getDisplayMetrics().density);
        RotatingGoldRingView ringView = new RotatingGoldRingView(this, ringStrokePx, dp(5), dp(4));
        FrameLayout.LayoutParams ringLp = new FrameLayout.LayoutParams(outerPx, outerPx);
        ringLp.gravity = Gravity.CENTER;
        group.addView(ringView, ringLp);

        ringAnimator = ObjectAnimator.ofFloat(ringView, "rotation", 0f, 360f);
        ringAnimator.setDuration(110000L);
        ringAnimator.setRepeatCount(ValueAnimator.INFINITE);
        ringAnimator.setInterpolator(new LinearInterpolator());
        ringAnimator.start();

        // 2. Crisp circular clipped emerald-gold medallion with gold bezel drawn ON TOP (ZERO square corners!)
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
        icon.setOutlineProvider(new ViewOutlineProvider() {
            @Override
            public void getOutline(View view, Outline outline) {
                outline.setOval(0, 0, view.getWidth(), view.getHeight());
            }
        });
        icon.setClipToOutline(true);
        FrameLayout.LayoutParams iconLp = new FrameLayout.LayoutParams(innerPx, innerPx);
        iconLp.gravity = Gravity.CENTER;
        medallion.addView(icon, iconLp);

        // Top gold bezel ring framing the clipped circular logo cleanly
        View goldRingOverlay = new View(this);
        GradientDrawable ringStroke = new GradientDrawable();
        ringStroke.setShape(GradientDrawable.OVAL);
        ringStroke.setColor(Color.TRANSPARENT);
        ringStroke.setStroke(dp(2), Color.parseColor("#D4AF37"));
        goldRingOverlay.setBackground(ringStroke);
        FrameLayout.LayoutParams overlayLp = new FrameLayout.LayoutParams(innerPx, innerPx);
        overlayLp.gravity = Gravity.CENTER;
        medallion.addView(goldRingOverlay, overlayLp);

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
            WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE,
            PixelFormat.TRANSLUCENT
        );

        DisplayMetrics dm = getResources().getDisplayMetrics();
        // Always use physical Gravity.LEFT (NOT Gravity.START!) so x=0 is ALWAYS physical left even on Arabic RTL phones!
        jewelParams.gravity = Gravity.TOP | Gravity.LEFT;
        jewelParams.x = getFlushEdgeX();
        jewelParams.y = Math.max(dp(40), Math.min(dm.heightPixels - outerPx - dp(24), Math.round(dm.heightPixels * savedYRatio)));

        root.setOnTouchListener(new View.OnTouchListener() {
            private int initialX, initialY;
            private float initialTouchX, initialTouchY;
            private boolean moved;
            private boolean wasOpenOnDown;

            @Override
            public boolean onTouch(View v, MotionEvent event) {
                switch (event.getAction()) {
                    case MotionEvent.ACTION_DOWN:
                        // Latch at ACTION_DOWN because overlay ACTION_OUTSIDE often fires milliseconds
                        // before jewelRoot receives ACTION_DOWN; latching here prevents long-press
                        // release from ever re-opening the capsule!
                        wasOpenOnDown = capsuleOpen || menuOpen || subCardRoot != null
                            || (SystemClock.uptimeMillis() - lastOutsideCloseMs) < 380L;
                        mainHandler.removeCallbacks(idleDockRunnable);
                        mainHandler.removeCallbacks(capsuleAutoCloseRunnable);
                        if (snapXAnimator != null) {
                            try {
                                snapXAnimator.cancel();
                            } catch (Exception ignored) {
                            }
                        }
                        if (medallionGroup != null) {
                            medallionGroup.animate().cancel();
                            medallionGroup.animate().translationX(0f).alpha(1.0f).setDuration(150L).start();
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
                            if (capsuleOpen || menuOpen || subCardRoot != null) closeCapsuleAndMenu();
                            showDismissZone();
                        }
                        if (moved) {
                            DisplayMetrics liveDm = getResources().getDisplayMetrics();
                            jewelParams.x = Math.max(0, Math.min(liveDm.widthPixels - outerPx, initialX + dx));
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
                            // Hide ONLY the visible jewel temporarily while KEEPING background service + overlay keep-alive 100% active!
                            getPrefs().edit().putBoolean("bg_service_enabled", true).commit();
                            isBackgroundAudioActive = true;
                            ensureBgKeepAliveAnchor();
                            temporarilyHiddenUntilNextOpen = true;
                            syncForegroundVisibility(false);
                            return true;
                        }
                        if (!moved) {
                            boolean recentlyClosedByOutside = (SystemClock.uptimeMillis() - lastOutsideCloseMs) < 480L;
                            if (wasOpenOnDown || recentlyClosedByOutside) {
                                closeCapsuleAndMenu();
                                wakeJewel(true);
                            } else {
                                toggleQuickCapsule();
                            }
                        } else {
                            DisplayMetrics snapDm = getResources().getDisplayMetrics();
                            int screenW = snapDm.widthPixels;
                            dockedOnLeft = (jewelParams.x + outerPx / 2) < (screenW / 2);
                            savedYRatio = Math.max(0.08f, Math.min(0.90f, (float) jewelParams.y / Math.max(1, snapDm.heightPixels)));
                            getPrefs().edit()
                                .putBoolean("jewel_on_left", dockedOnLeft)
                                .putFloat("jewel_y_ratio", savedYRatio)
                                .commit();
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

    private void toggleQuickCapsule() {
        if (capsuleOpen || menuOpen || subCardRoot != null) {
            closeCapsuleAndMenu();
            wakeJewel(true);
        } else {
            wakeJewel(false);
            openQuickCapsule();
        }
    }

    /** IDENTICAL RTL 6-ICON COLORED CAPSULE BESIDE THE JEWEL — 100% MATCH TO IN-APP JEWEL! */
    private void openQuickCapsule() {
        if (capsuleOpen || windowManager == null) return;

        LinearLayout bar = new LinearLayout(this);
        bar.setOrientation(LinearLayout.HORIZONTAL);
        bar.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        bar.setGravity(Gravity.CENTER_VERTICAL);
        bar.setPadding(dp(7), dp(6), dp(7), dp(6));

        GradientDrawable barBg = new GradientDrawable();
        barBg.setCornerRadius(dp(26));
        barBg.setColor(Color.parseColor("#F50B2C2D"));
        barBg.setStroke(dp(1), Color.parseColor("#D4AF37"));
        bar.setBackground(barBg);
        bar.setElevation(dp(12));

        // 1. Floating Mini Mushaf RIGHT OVER ANY APP (Expand/Shrink + Font Zoom + Audio Recitation!)
        bar.addView(makeCapsuleButton(CapsuleIconView.ICON_BOOK, "#059669", "#FFFFFF", null, () -> {
            mainHandler.removeCallbacks(capsuleAutoCloseRunnable);
            if ("mushaf".equals(activeSubCardKind) && subCardRoot != null) {
                closeSubCardOnly();
                scheduleCapsuleAutoClose();
            } else {
                closeMenuOnly();
                openNativeMushafCard();
            }
        }));
        // 2. Floating Tasbih Counter (Wird + Challenge) RIGHT OVER ANY APP (السبحة العائمة)
        View quickTasbihBtn = makeCapsuleButton(CapsuleIconView.ICON_MOON, "#10B981", "#FFFFFF", null, () -> {
            mainHandler.removeCallbacks(capsuleAutoCloseRunnable);
            if ("tasbih".equals(activeSubCardKind) && subCardRoot != null) {
                closeSubCardOnly();
                scheduleCapsuleAutoClose();
            } else {
                closeMenuOnly();
                openNativeTasbihCard();
            }
        });
        quickTasbihBtn.setContentDescription("السبحة العائمة");
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            quickTasbihBtn.setTooltipText("السبحة العائمة");
        }
        bar.addView(quickTasbihBtn);
        // 3. Mini Vintage Radio & Quran/Adhkar Player RIGHT OUTSIDE THE APP (Warm Amber!)
        bar.addView(makeCapsuleButton(CapsuleIconView.ICON_RADIO, "#F59E0B", "#1B1204", null, () -> {
            mainHandler.removeCallbacks(capsuleAutoCloseRunnable);
            if ("radio".equals(activeSubCardKind) && subCardRoot != null) {
                closeSubCardOnly();
                scheduleCapsuleAutoClose();
            } else {
                closeMenuOnly();
                openNativeRadioCard();
            }
        }));
        // 5. Daily Faith & Alerts Card RIGHT OUTSIDE THE APP (Vibrant Rose!)
        bar.addView(makeCapsuleButton(CapsuleIconView.ICON_BELL, "#F43F5E", "#FFFFFF", null, () -> {
            mainHandler.removeCallbacks(capsuleAutoCloseRunnable);
            if ("alerts".equals(activeSubCardKind) && subCardRoot != null) {
                closeSubCardOnly();
                scheduleCapsuleAutoClose();
            } else {
                closeMenuOnly();
                openNativeAlertsCard();
            }
        }));
        // 6. Home (Petrol + Gold ring)
        bar.addView(makeCapsuleButton(CapsuleIconView.ICON_HOME, "#0B2C2D", "#F2D68A", "#D4AF37", () -> {
            closeCapsuleAndMenu();
            launchAppAtRoute("/");
        }));
        // 7. 3-Lines Quick Shortcuts Menu (≡ right next to Home!)
        bar.addView(makeCapsuleButton(CapsuleIconView.ICON_MENU, "#124538", "#F2D68A", "#D4AF37", () -> {
            mainHandler.removeCallbacks(capsuleAutoCloseRunnable);
            if (menuOpen) {
                closeMenuOnly();
                scheduleCapsuleAutoClose();
            } else {
                closeSubCardOnly();
                openQuickMenu();
            }
        }));

        int overlayType = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
            ? WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY
            : WindowManager.LayoutParams.TYPE_PHONE;

        DisplayMetrics dm = getResources().getDisplayMetrics();
        WindowManager.LayoutParams lp = new WindowManager.LayoutParams(
            WindowManager.LayoutParams.WRAP_CONTENT,
            WindowManager.LayoutParams.WRAP_CONTENT,
            overlayType,
            WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL | WindowManager.LayoutParams.FLAG_WATCH_OUTSIDE_TOUCH,
            PixelFormat.TRANSLUCENT
        );
        // Physical LEFT/RIGHT gravity guarantees the capsule ALWAYS opens inward next to the jewel on Arabic RTL phones!
        lp.gravity = Gravity.TOP | (dockedOnLeft ? Gravity.LEFT : Gravity.RIGHT);
        lp.x = dp(64);
        int baseY = jewelParams != null ? jewelParams.y : Math.round(dm.heightPixels * 0.65f);
        lp.y = Math.max(dp(48), Math.min(dm.heightPixels - dp(72), baseY + dp(4)));

        bar.setOnTouchListener((v, event) -> {
            if (event.getAction() == MotionEvent.ACTION_OUTSIDE && !menuOpen && subCardRoot == null) {
                lastOutsideCloseMs = SystemClock.uptimeMillis();
                closeCapsuleAndMenu();
                wakeJewel(true);
                return true;
            }
            return false;
        });

        capsuleRoot = bar;
        try {
            windowManager.addView(capsuleRoot, lp);
            capsuleOpen = true;
            scheduleCapsuleAutoClose();
        } catch (Exception ignored) {
            capsuleRoot = null;
            capsuleOpen = false;
        }
    }

    private void scheduleCapsuleAutoClose() {
        mainHandler.removeCallbacks(capsuleAutoCloseRunnable);
        if (capsuleOpen && !menuOpen && subCardRoot == null) {
            mainHandler.postDelayed(capsuleAutoCloseRunnable, 3000L);
        }
    }

    private void scheduleAudioAutoCollapse() {
        mainHandler.removeCallbacks(audioAutoCollapseRunnable);
        if ("radio".equals(activeSubCardKind) && subCardRoot != null && nativePlayerPlaying) {
            mainHandler.postDelayed(audioAutoCollapseRunnable, 2000L);
        }
    }

    private void loadNativeCustomTasbihs(SharedPreferences prefs) {
        customTasbihIds.clear();
        customTasbihTexts.clear();
        customTasbihTargets.clear();
        customTasbihEnabled.clear();
        String raw = prefs.getString("native_tasbih_custom_json", "");
        if (raw == null || raw.trim().isEmpty()) return;
        try {
            JSONArray arr = new JSONArray(raw);
            for (int i = 0; i < arr.length() && customTasbihTexts.size() < 20; i++) {
                JSONObject obj = arr.optJSONObject(i);
                if (obj == null) continue;
                String ar = obj.optString("ar", "").trim();
                if (ar.isEmpty()) continue;
                String id = obj.optString("id", "native-" + i);
                int tgt = obj.optInt("target", 33) == 100 ? 100 : 33;
                boolean en = obj.optBoolean("enabled", true);
                customTasbihIds.add(id);
                customTasbihTexts.add(ar);
                customTasbihTargets.add(tgt);
                customTasbihEnabled.add(en);
            }
        } catch (Exception ignored) {
        }
    }

    private void saveNativeCustomTasbihs() {
        try {
            JSONArray arr = new JSONArray();
            for (int i = 0; i < customTasbihTexts.size(); i++) {
                JSONObject obj = new JSONObject();
                obj.put("id", customTasbihIds.get(i));
                obj.put("ar", customTasbihTexts.get(i));
                obj.put("target", customTasbihTargets.get(i));
                obj.put("enabled", customTasbihEnabled.get(i));
                arr.put(obj);
            }
            getPrefs().edit().putString("native_tasbih_custom_json", arr.toString()).commit();
        } catch (Exception ignored) {
        }
    }

    private int getTotalNativeTasbihCount() {
        return TASBIH_DHIKR_LIST.length + customTasbihTexts.size();
    }

    private String getNativeTasbihRawText(int idx) {
        int total = getTotalNativeTasbihCount();
        int safe = ((idx % total) + total) % total;
        if (safe < TASBIH_DHIKR_LIST.length) return TASBIH_DHIKR_LIST[safe];
        return customTasbihTexts.get(safe - TASBIH_DHIKR_LIST.length);
    }

    private String stripArabicTashkeel(String raw) {
        if (raw == null) return "";
        return raw.replaceAll("[\\u064B-\\u065F\\u0670]", "");
    }

    private boolean isNativeSalawatActive(int idx) {
        int total = getTotalNativeTasbihCount();
        int safe = ((idx % total) + total) % total;
        if (safe == 5) return true;
        String txt = stripArabicTashkeel(getNativeTasbihRawText(safe));
        return txt.contains("صل") && (txt.contains("محمد") || txt.contains("نبينا") || txt.contains("سيدنا") || txt.contains("الإبراهيمية"));
    }

    private boolean isNativeIstighfarActive(int idx) {
        if (isNativeSalawatActive(idx)) return false;
        int total = getTotalNativeTasbihCount();
        int safe = ((idx % total) + total) % total;
        if (safe == 4) return true;
        String txt = stripArabicTashkeel(getNativeTasbihRawText(safe));
        return txt.contains("أستغفر") || txt.contains("استغفر");
    }

    private String getNativeDisplayedDhikrText(int idx) {
        if (isNativeSalawatActive(idx)) {
            return TASBIH_SALAWAT_TEXTS[Math.abs(tasbihSalawatIdx) % TASBIH_SALAWAT_TEXTS.length];
        }
        if (isNativeIstighfarActive(idx)) {
            return TASBIH_ISTIGHFAR_TEXTS[Math.abs(tasbihIstighfarIdx) % TASBIH_ISTIGHFAR_TEXTS.length];
        }
        return getNativeTasbihRawText(idx);
    }

    private void showNativeLongFormulaPreview(String title, String body) {
        if (tasbihPreviewCard == null || tasbihPreviewTitle == null || tasbihPreviewBody == null) return;
        mainHandler.removeCallbacks(hideTasbihPreviewRunnable);
        tasbihPreviewTitle.setText(title);
        tasbihPreviewBody.setText(body);
        tasbihPreviewCard.setVisibility(View.VISIBLE);
        mainHandler.postDelayed(hideTasbihPreviewRunnable, 5500L);
    }

    private void dismissNativeLongFormulaPreview() {
        mainHandler.removeCallbacks(hideTasbihPreviewRunnable);
        if (tasbihPreviewCard != null) {
            tasbihPreviewCard.setVisibility(View.GONE);
        }
    }

    private boolean isNativeTasbihEnabled(int idx) {
        int total = getTotalNativeTasbihCount();
        int safe = ((idx % total) + total) % total;
        if (safe < TASBIH_DHIKR_LIST.length) {
            return (tasbihEnabledMask & (1 << safe)) != 0;
        }
        return Boolean.TRUE.equals(customTasbihEnabled.get(safe - TASBIH_DHIKR_LIST.length));
    }

    private int normalizeNativeEnabledMask(int raw) {
        int m = raw & 63;
        return m == 0 ? 63 : m;
    }

    private int getNativeTasbihTarget(int idx) {
        int total = getTotalNativeTasbihCount();
        int safeIdx = ((idx % total) + total) % total;
        if (safeIdx < TASBIH_DHIKR_LIST.length) {
            return ((tasbihTargetsMask & (1 << safeIdx)) != 0) ? 100 : 33;
        }
        return customTasbihTargets.get(safeIdx - TASBIH_DHIKR_LIST.length) == 100 ? 100 : 33;
    }

    private int getNextEnabledNativeDhikrIdx(int curIdx, int step) {
        int len = Math.max(1, getTotalNativeTasbihCount());
        int base = ((curIdx % len) + len) % len;
        for (int offset = 1; offset <= len; offset++) {
            int cand = (base + step * offset + len * 2) % len;
            if (isNativeTasbihEnabled(cand)) return cand;
        }
        return base;
    }

    private String getNativeChallengeTitle(int cIdx) {
        return (Math.abs(cIdx) % 2) == 1 ? "تحدي المليون استغفار" : "تحدي المليون صلاة على النبي ﷺ";
    }

    private String getNativeChallengePhrase(int cIdx) {
        if ((Math.abs(cIdx) % 2) == 1) {
            return TASBIH_ISTIGHFAR_TEXTS[Math.abs(tasbihIstighfarIdx) % TASBIH_ISTIGHFAR_TEXTS.length];
        }
        return TASBIH_SALAWAT_TEXTS[Math.abs(tasbihSalawatIdx) % TASBIH_SALAWAT_TEXTS.length];
    }

    private int getNativeChallengeCount(int cIdx) {
        return (Math.abs(cIdx) % 2) == 1 ? istighfarChallengeCount : salawatChallengeCount;
    }

    private int getNativeChallengeTarget(int cIdx) {
        return (Math.abs(cIdx) % 2) == 1 ? istighfarChallengeTarget : salawatChallengeTarget;
    }

    private void stepNativeTasbihDhikr(int step) {
        mainHandler.removeCallbacks(tasbihAutoAdvanceRunnable);
        tasbihFormulaOpen = false;
        if (tasbihChallengeMode) {
            tasbihChallengeIdx = ((tasbihChallengeIdx + step) % 2 + 2) % 2;
            getPrefs().edit().putInt("native_tasbih_challenge_idx", tasbihChallengeIdx).commit();
            vibrateLight();
            updateNativeTasbihUi();
            return;
        }
        tasbihDhikrIdx = getNextEnabledNativeDhikrIdx(tasbihDhikrIdx, step);
        tasbihCount = 0;
        getPrefs().edit()
            .putInt("native_tasbih_dhikr_idx", tasbihDhikrIdx)
            .putInt("native_tasbih_count", 0)
            .commit();
        vibrateLight();
        updateNativeTasbihUi();
    }

    private void rebuildNativeFormulaPanel() {
        if (tasbihFormulaChip == null || tasbihFormulaPanel == null) return;
        boolean isSal = tasbihChallengeMode ? ((Math.abs(tasbihChallengeIdx) % 2) == 0) : isNativeSalawatActive(tasbihDhikrIdx);
        boolean isIst = tasbihChallengeMode ? ((Math.abs(tasbihChallengeIdx) % 2) == 1) : isNativeIstighfarActive(tasbihDhikrIdx);
        if (!isSal && !isIst) {
            tasbihFormulaChip.setVisibility(View.GONE);
            tasbihFormulaPanel.setVisibility(View.GONE);
            return;
        }
        tasbihFormulaChip.setVisibility(View.VISIBLE);
        String label = isSal
            ? ("صيغة الصلاة ﷺ: " + TASBIH_SALAWAT_LABELS[Math.abs(tasbihSalawatIdx) % TASBIH_SALAWAT_LABELS.length] + (tasbihFormulaOpen ? " ▲" : " ▾"))
            : ("تغيير صيغة الاستغفار" + (tasbihFormulaOpen ? " ▲" : " ▾"));
        tasbihFormulaChip.setText(label);

        tasbihFormulaPanel.removeAllViews();
        if (!tasbihFormulaOpen) {
            tasbihFormulaPanel.setVisibility(View.GONE);
            return;
        }
        tasbihFormulaPanel.setVisibility(View.VISIBLE);
        ScrollView formulaScroll = new ScrollView(this) {
            @Override
            protected void onMeasure(int widthMeasureSpec, int heightMeasureSpec) {
                int maxH = dp(200);
                super.onMeasure(widthMeasureSpec, MeasureSpec.makeMeasureSpec(maxH, MeasureSpec.AT_MOST));
            }
        };
        formulaScroll.setVerticalScrollBarEnabled(false);
        LinearLayout formulaBox = new LinearLayout(this);
        formulaBox.setOrientation(LinearLayout.VERTICAL);
        formulaBox.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        formulaScroll.addView(formulaBox);

        String[] texts = isSal ? TASBIH_SALAWAT_TEXTS : TASBIH_ISTIGHFAR_TEXTS;
        int curSel = Math.abs(isSal ? tasbihSalawatIdx : tasbihIstighfarIdx) % texts.length;
        for (int i = 0; i < texts.length; i++) {
            final int fIdx = i;
            boolean active = (fIdx == curSel);
            TextView row = new TextView(this);
            String titlePrefix = isSal ? (TASBIH_SALAWAT_LABELS[fIdx] + "\\n") : "";
            row.setText(titlePrefix + texts[fIdx]);
            row.setTextSize(10.8f);
            row.setTypeface(null, Typeface.BOLD);
            row.setSingleLine(false);
            row.setEllipsize(null);
            row.setLineSpacing(dp(2), 1.0f);
            row.setTextColor(Color.parseColor(active ? "#FAF6EE" : "#D9CEB8"));
            row.setPadding(dp(8), dp(6), dp(8), dp(6));
            GradientDrawable rBg = new GradientDrawable();
            rBg.setCornerRadius(dp(8));
            rBg.setColor(Color.parseColor(active ? "#33D4AF37" : "#12FFFFFF"));
            rBg.setStroke(dp(1), Color.parseColor(active ? "#FDE68A" : "#22FFFFFF"));
            row.setBackground(rBg);
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
            );
            if (i > 0) lp.topMargin = dp(4);
            row.setLayoutParams(lp);
            row.setOnClickListener(v -> {
                if (isSal) {
                    tasbihSalawatIdx = fIdx;
                    getPrefs().edit().putInt("native_tasbih_salawat_idx", tasbihSalawatIdx).commit();
                } else {
                    tasbihIstighfarIdx = fIdx;
                    getPrefs().edit().putInt("native_tasbih_istighfar_idx", tasbihIstighfarIdx).commit();
                }
                tasbihFormulaOpen = false;
                lastRenderedDhikrText = "";
                vibrateLight();
                updateNativeTasbihUi();
            });
            formulaBox.addView(row);
        }
        tasbihFormulaPanel.addView(formulaScroll);
    }

    private void rebuildNativeTasbihPickerRows() {
        if (tasbihPickerPanel == null) return;
        tasbihPickerPanel.removeAllViews();
        if (tasbihChallengeMode || !tasbihPickerOpen) {
            tasbihPickerPanel.setVisibility(View.GONE);
            return;
        }
        tasbihPickerPanel.setVisibility(View.VISIBLE);

        int totalItems = getTotalNativeTasbihCount();
        int enabledCount = 0;
        for (int i = 0; i < totalItems; i++) {
            if (isNativeTasbihEnabled(i)) enabledCount++;
        }
        boolean allOn = (tasbihEnabledMask & 63) == 63;

        // Compact header row: [✓ الكل] [+ إضافة تسبيح]  [6/6]  [✕]
        LinearLayout headerRow = new LinearLayout(this);
        headerRow.setOrientation(LinearLayout.HORIZONTAL);
        headerRow.setGravity(Gravity.CENTER_VERTICAL);
        headerRow.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        LinearLayout.LayoutParams hLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        hLp.bottomMargin = dp(5);
        headerRow.setLayoutParams(hLp);

        TextView allBtn = new TextView(this);
        allBtn.setText("✓ الكل");
        allBtn.setTextSize(10.5f);
        allBtn.setTypeface(null, Typeface.BOLD);
        allBtn.setTextColor(Color.parseColor(allOn ? "#071E22" : "#FDE68A"));
        allBtn.setPadding(dp(7), dp(3), dp(7), dp(3));
        GradientDrawable allBg = new GradientDrawable();
        allBg.setCornerRadius(dp(7));
        allBg.setColor(Color.parseColor(allOn ? "#D4AF37" : "#22FFFFFF"));
        allBtn.setBackground(allBg);
        allBtn.setOnClickListener(v -> {
            mainHandler.removeCallbacks(tasbihAutoAdvanceRunnable);
            tasbihEnabledMask = ((tasbihEnabledMask & 63) == 63)
                ? (1 << (Math.abs(tasbihDhikrIdx) % TASBIH_DHIKR_LIST.length))
                : 63;
            getPrefs().edit().putInt("native_tasbih_enabled_mask", tasbihEnabledMask).commit();
            vibrateLight();
            updateNativeTasbihUi();
        });
        headerRow.addView(allBtn);

        TextView addBtn = new TextView(this);
        addBtn.setText("+ إضافة تسبيح");
        addBtn.setTextSize(10.5f);
        addBtn.setTypeface(null, Typeface.BOLD);
        addBtn.setTextColor(Color.parseColor("#FFFFFF"));
        addBtn.setPadding(dp(7), dp(3), dp(7), dp(3));
        GradientDrawable addBg = new GradientDrawable();
        addBg.setCornerRadius(dp(7));
        addBg.setColor(Color.parseColor("#CC059669"));
        addBtn.setBackground(addBg);
        LinearLayout.LayoutParams addLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.WRAP_CONTENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        addLp.setMarginStart(dp(5));
        addBtn.setLayoutParams(addLp);
        addBtn.setOnClickListener(v -> {
            tasbihAddCustomOpen = !tasbihAddCustomOpen;
            updateNativeTasbihUi();
        });
        headerRow.addView(addBtn);

        TextView countBadge = new TextView(this);
        countBadge.setText(enabledCount + "/" + totalItems);
        countBadge.setTextSize(10.5f);
        countBadge.setTypeface(null, Typeface.BOLD);
        countBadge.setTextColor(Color.parseColor("#D9CEB8"));
        countBadge.setGravity(Gravity.CENTER);
        headerRow.addView(countBadge, new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));

        TextView closeListBtn = new TextView(this);
        closeListBtn.setText("✕");
        closeListBtn.setTextSize(11f);
        closeListBtn.setTypeface(null, Typeface.BOLD);
        closeListBtn.setTextColor(Color.parseColor("#FDE68A"));
        closeListBtn.setGravity(Gravity.CENTER);
        GradientDrawable clBg = new GradientDrawable();
        clBg.setCornerRadius(dp(6));
        clBg.setColor(Color.parseColor("#22FFFFFF"));
        closeListBtn.setBackground(clBg);
        closeListBtn.setLayoutParams(new LinearLayout.LayoutParams(dp(22), dp(22)));
        closeListBtn.setOnClickListener(v -> {
            tasbihPickerOpen = false;
            tasbihAddCustomOpen = false;
            updateNativeTasbihUi();
        });
        headerRow.addView(closeListBtn);
        tasbihPickerPanel.addView(headerRow);

        // Optional inline Add Custom Tasbih input box
        if (tasbihAddCustomOpen) {
            LinearLayout addRow = new LinearLayout(this);
            addRow.setOrientation(LinearLayout.HORIZONTAL);
            addRow.setGravity(Gravity.CENTER_VERTICAL);
            addRow.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
            addRow.setPadding(dp(5), dp(5), dp(5), dp(5));
            GradientDrawable arBg = new GradientDrawable();
            arBg.setCornerRadius(dp(8));
            arBg.setColor(Color.parseColor("#44000000"));
            arBg.setStroke(dp(1), Color.parseColor("#5510B981"));
            addRow.setBackground(arBg);
            LinearLayout.LayoutParams arLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
            );
            arLp.bottomMargin = dp(5);
            addRow.setLayoutParams(arLp);

            final EditText customInput = new EditText(this);
            customInput.setHint("اكتب التسبيح المخصص...");
            customInput.setHintTextColor(Color.parseColor("#99D9CEB8"));
            customInput.setTextColor(Color.parseColor("#FAF6EE"));
            customInput.setTextSize(11.5f);
            customInput.setSingleLine(true);
            customInput.setPadding(dp(8), dp(4), dp(8), dp(4));
            GradientDrawable inBg = new GradientDrawable();
            inBg.setCornerRadius(dp(6));
            inBg.setColor(Color.parseColor("#FF0A2D24"));
            inBg.setStroke(dp(1), Color.parseColor("#66D4AF37"));
            customInput.setBackground(inBg);
            addRow.addView(customInput, new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));

            TextView saveCustomBtn = new TextView(this);
            saveCustomBtn.setText("حفظ");
            saveCustomBtn.setTextSize(11f);
            saveCustomBtn.setTypeface(null, Typeface.BOLD);
            saveCustomBtn.setTextColor(Color.parseColor("#071E22"));
            saveCustomBtn.setPadding(dp(10), dp(6), dp(10), dp(6));
            GradientDrawable svBg = new GradientDrawable();
            svBg.setCornerRadius(dp(6));
            svBg.setColor(Color.parseColor("#D4AF37"));
            saveCustomBtn.setBackground(svBg);
            LinearLayout.LayoutParams svLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.WRAP_CONTENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
            );
            svLp.setMarginStart(dp(5));
            saveCustomBtn.setLayoutParams(svLp);
            saveCustomBtn.setOnClickListener(v -> {
                String txt = customInput.getText() != null ? customInput.getText().toString().trim() : "";
                if (txt.isEmpty()) return;
                if (txt.length() > 120) txt = txt.substring(0, 120);
                customTasbihIds.add("native-" + System.currentTimeMillis());
                customTasbihTexts.add(txt);
                customTasbihTargets.add(33);
                customTasbihEnabled.add(true);
                saveNativeCustomTasbihs();
                tasbihDhikrIdx = getTotalNativeTasbihCount() - 1;
                tasbihCount = 0;
                tasbihAddCustomOpen = false;
                tasbihPickerOpen = false;
                getPrefs().edit()
                    .putInt("native_tasbih_dhikr_idx", tasbihDhikrIdx)
                    .putInt("native_tasbih_count", 0)
                    .commit();
                vibrateLight();
                updateNativeTasbihUi();
            });
            addRow.addView(saveCustomBtn);
            tasbihPickerPanel.addView(addRow);
        }

        // Scrollable rows list (never expands taller than dp(195))
        ScrollView listScroll = new ScrollView(this) {
            @Override
            protected void onMeasure(int widthMeasureSpec, int heightMeasureSpec) {
                int maxH = dp(195);
                super.onMeasure(widthMeasureSpec, MeasureSpec.makeMeasureSpec(maxH, MeasureSpec.AT_MOST));
            }
        };
        LinearLayout rowsBox = new LinearLayout(this);
        rowsBox.setOrientation(LinearLayout.VERTICAL);
        rowsBox.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        listScroll.addView(rowsBox);

        for (int i = 0; i < totalItems; i++) {
            final int idx = i;
            final boolean isCustom = idx >= TASBIH_DHIKR_LIST.length;
            final int customPos = idx - TASBIH_DHIKR_LIST.length;
            final int bit = isCustom ? 0 : (1 << idx);
            boolean isOn = isNativeTasbihEnabled(idx);
            boolean isActive = (((tasbihDhikrIdx % totalItems) + totalItems) % totalItems) == idx;
            int itemTarget = getNativeTasbihTarget(idx);

            LinearLayout row = new LinearLayout(this);
            row.setOrientation(LinearLayout.HORIZONTAL);
            row.setGravity(Gravity.CENTER_VERTICAL);
            row.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
            row.setPadding(dp(6), dp(4), dp(6), dp(4));
            GradientDrawable rBg = new GradientDrawable();
            rBg.setCornerRadius(dp(9));
            rBg.setColor(Color.parseColor(isActive ? "#2CD4AF37" : "#12FFFFFF"));
            rBg.setStroke(dp(1), Color.parseColor(isActive ? "#B8D4AF37" : "#22FFFFFF"));
            row.setBackground(rBg);
            LinearLayout.LayoutParams rLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
            );
            if (i > 0) rLp.topMargin = dp(4);
            row.setLayoutParams(rLp);

            // Compact Checkbox Icon
            TextView checkBox = new TextView(this);
            checkBox.setText(isOn ? "✓" : "");
            checkBox.setTextSize(10.5f);
            checkBox.setTypeface(null, Typeface.BOLD);
            checkBox.setTextColor(Color.parseColor("#051A14"));
            checkBox.setGravity(Gravity.CENTER);
            GradientDrawable cbBg = new GradientDrawable();
            cbBg.setCornerRadius(dp(5));
            cbBg.setColor(Color.parseColor(isOn ? "#10B981" : "#33000000"));
            cbBg.setStroke(dp(1), Color.parseColor(isOn ? "#6EE7B7" : "#66FFFFFF"));
            checkBox.setBackground(cbBg);
            LinearLayout.LayoutParams cbLp = new LinearLayout.LayoutParams(dp(18), dp(18));
            cbLp.setMarginEnd(dp(6));
            checkBox.setLayoutParams(cbLp);
            checkBox.setOnClickListener(v -> {
                mainHandler.removeCallbacks(tasbihAutoAdvanceRunnable);
                if (isCustom) {
                    customTasbihEnabled.set(customPos, !isOn);
                    saveNativeCustomTasbihs();
                } else {
                    int nextMask = isOn ? (tasbihEnabledMask & ~bit) : (tasbihEnabledMask | bit);
                    if ((nextMask & 63) == 0) return;
                    tasbihEnabledMask = nextMask & 63;
                    if (tasbihDhikrIdx < TASBIH_DHIKR_LIST.length && (tasbihEnabledMask & (1 << tasbihDhikrIdx)) == 0) {
                        tasbihDhikrIdx = getNextEnabledNativeDhikrIdx(tasbihDhikrIdx, 1);
                        tasbihCount = 0;
                    }
                    getPrefs().edit()
                        .putInt("native_tasbih_enabled_mask", tasbihEnabledMask)
                        .putInt("native_tasbih_dhikr_idx", tasbihDhikrIdx)
                        .putInt("native_tasbih_count", tasbihCount)
                        .commit();
                }
                vibrateLight();
                updateNativeTasbihUi();
            });
            row.addView(checkBox);

            // Phrase label (full text wrapped without dots — tap to jump straight to it & close picker)
            TextView label = new TextView(this);
            label.setText(idx == 5 && !isCustom ? getNativeDisplayedDhikrText(idx) : getNativeTasbihRawText(idx));
            label.setTextSize(10.8f);
            label.setTypeface(null, Typeface.BOLD);
            label.setSingleLine(false);
            label.setEllipsize(null);
            label.setLineSpacing(dp(1.5f), 1.0f);
            label.setTextColor(Color.parseColor(isOn ? "#FAF6EE" : "#77FAF6EE"));
            label.setGravity(Gravity.CENTER_VERTICAL | Gravity.START);
            label.setOnClickListener(v -> {
                mainHandler.removeCallbacks(tasbihAutoAdvanceRunnable);
                if (isCustom) {
                    customTasbihEnabled.set(customPos, true);
                    saveNativeCustomTasbihs();
                } else {
                    tasbihEnabledMask = (tasbihEnabledMask | bit) & 63;
                }
                tasbihDhikrIdx = idx;
                tasbihCount = 0;
                tasbihPickerOpen = false;
                tasbihFormulaOpen = false;
                getPrefs().edit()
                    .putInt("native_tasbih_enabled_mask", tasbihEnabledMask)
                    .putInt("native_tasbih_dhikr_idx", tasbihDhikrIdx)
                    .putInt("native_tasbih_count", 0)
                    .commit();
                vibrateLight();
                updateNativeTasbihUi();
            });
            row.addView(label, new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));

            // Compact [33 | 100] Toggle Pill
            LinearLayout targetGroup = new LinearLayout(this);
            targetGroup.setOrientation(LinearLayout.HORIZONTAL);
            targetGroup.setLayoutDirection(View.LAYOUT_DIRECTION_LTR);
            targetGroup.setPadding(dp(2), dp(2), dp(2), dp(2));
            GradientDrawable tgBg = new GradientDrawable();
            tgBg.setCornerRadius(dp(7));
            tgBg.setColor(Color.parseColor("#55000000"));
            tgBg.setStroke(dp(1), Color.parseColor("#24FFFFFF"));
            targetGroup.setBackground(tgBg);
            LinearLayout.LayoutParams tgLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.WRAP_CONTENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
            );
            tgLp.setMarginStart(dp(5));
            targetGroup.setLayoutParams(tgLp);

            int[] targetChoices = new int[]{ 33, 100 };
            for (int tVal : targetChoices) {
                final int chosenTarget = tVal;
                boolean tActive = itemTarget == chosenTarget;
                TextView tBtn = new TextView(this);
                tBtn.setText(chosenTarget == 33 ? "٣٣" : "١٠٠");
                tBtn.setTextSize(10f);
                tBtn.setTypeface(null, Typeface.BOLD);
                tBtn.setTextColor(Color.parseColor(tActive ? "#071E22" : "#D9CEB8"));
                tBtn.setPadding(dp(6), dp(2), dp(6), dp(2));
                GradientDrawable tbBg = new GradientDrawable();
                tbBg.setCornerRadius(dp(5));
                tbBg.setColor(Color.parseColor(tActive ? "#D4AF37" : "#00000000"));
                tBtn.setBackground(tbBg);
                tBtn.setOnClickListener(v -> {
                    mainHandler.removeCallbacks(tasbihAutoAdvanceRunnable);
                    if (isCustom) {
                        customTasbihTargets.set(customPos, chosenTarget);
                        saveNativeCustomTasbihs();
                    } else {
                        if (chosenTarget == 100) {
                            tasbihTargetsMask = (tasbihTargetsMask | bit) & 63;
                        } else {
                            tasbihTargetsMask = (tasbihTargetsMask & ~bit) & 63;
                        }
                    }
                    if (idx == tasbihDhikrIdx && tasbihCount >= chosenTarget) {
                        tasbihCount = 0;
                    }
                    getPrefs().edit()
                        .putInt("native_tasbih_targets_mask", tasbihTargetsMask)
                        .putInt("native_tasbih_count", tasbihCount)
                        .commit();
                    vibrateLight();
                    updateNativeTasbihUi();
                });
                targetGroup.addView(tBtn);
            }
            row.addView(targetGroup);

            if (isCustom) {
                TextView delBtn = new TextView(this);
                delBtn.setText("✕");
                delBtn.setTextSize(10f);
                delBtn.setTypeface(null, Typeface.BOLD);
                delBtn.setTextColor(Color.parseColor("#FECDD3"));
                delBtn.setGravity(Gravity.CENTER);
                GradientDrawable dBg = new GradientDrawable();
                dBg.setCornerRadius(dp(5));
                dBg.setColor(Color.parseColor("#33F43F5E"));
                delBtn.setBackground(dBg);
                LinearLayout.LayoutParams dLp = new LinearLayout.LayoutParams(dp(20), dp(20));
                dLp.setMarginStart(dp(4));
                delBtn.setLayoutParams(dLp);
                delBtn.setOnClickListener(v -> {
                    customTasbihIds.remove(customPos);
                    customTasbihTexts.remove(customPos);
                    customTasbihTargets.remove(customPos);
                    customTasbihEnabled.remove(customPos);
                    saveNativeCustomTasbihs();
                    if (tasbihDhikrIdx >= getTotalNativeTasbihCount()) {
                        tasbihDhikrIdx = 0;
                        tasbihCount = 0;
                    }
                    vibrateLight();
                    updateNativeTasbihUi();
                });
                row.addView(delBtn);
            }
            rowsBox.addView(row);
        }
        tasbihPickerPanel.addView(listScroll);
    }

    /** NATIVE FLOATING TASBIH OVERLAY — Unified with Web: Clamped Viewport, Steady Frames, Custom Tasbih, Salawat/Istighfar Formulas, Million Challenges, ECG & 33-Bead Rosary. */
    private void openNativeTasbihCard() {
        if (windowManager == null) return;
        mainHandler.removeCallbacks(capsuleAutoCloseRunnable);
        mainHandler.removeCallbacks(tasbihAutoAdvanceRunnable);
        closeSubCardOnly();

        SharedPreferences prefs = getPrefs();
        loadNativeCustomTasbihs(prefs);
        tasbihCount = prefs.getInt("native_tasbih_count", 0);
        tasbihTotal = prefs.getInt("native_tasbih_total", 0);
        tasbihEnabledMask = normalizeNativeEnabledMask(prefs.getInt("native_tasbih_enabled_mask", 63));
        tasbihTargetsMask = prefs.getInt("native_tasbih_targets_mask", 0) & 63;
        tasbihSalawatIdx = Math.abs(prefs.getInt("native_tasbih_salawat_idx", 0)) % TASBIH_SALAWAT_TEXTS.length;
        tasbihIstighfarIdx = Math.abs(prefs.getInt("native_tasbih_istighfar_idx", 0)) % TASBIH_ISTIGHFAR_TEXTS.length;
        salawatChallengeCount = Math.max(0, prefs.getInt("native_salawat_challenge_count", 0));
        salawatChallengeTarget = Math.max(100, prefs.getInt("native_salawat_challenge_target", 1000000));
        istighfarChallengeCount = Math.max(0, prefs.getInt("native_istighfar_challenge_count", 0));
        istighfarChallengeTarget = Math.max(100, prefs.getInt("native_istighfar_challenge_target", 1000000));
        int totalLen = Math.max(6, getTotalNativeTasbihCount());
        tasbihDhikrIdx = Math.abs(prefs.getInt("native_tasbih_dhikr_idx", 0)) % totalLen;
        if (!isNativeTasbihEnabled(tasbihDhikrIdx)) {
            tasbihDhikrIdx = getNextEnabledNativeDhikrIdx(tasbihDhikrIdx, 1);
        }
        tasbihHeartMode = prefs.getBoolean("native_tasbih_heart_mode", true);
        tasbihChallengeMode = prefs.getBoolean("native_tasbih_challenge_mode", false);
        tasbihChallengeIdx = Math.abs(prefs.getInt("native_tasbih_challenge_idx", 0)) % 2;
        tasbihBeadStyleIdx = Math.abs(prefs.getInt("native_tasbih_bead_style", 0)) % 6;
        tasbihPickerOpen = false;
        tasbihAddCustomOpen = false;
        tasbihFormulaOpen = false;

        LinearLayout card = new LinearLayout(this);
        card.setOrientation(LinearLayout.VERTICAL);
        card.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        card.setPadding(dp(12), dp(10), dp(12), dp(10));

        GradientDrawable cardBg = new GradientDrawable(
            GradientDrawable.Orientation.TOP_BOTTOM,
            new int[]{ Color.parseColor("#FA0D3B32"), Color.parseColor("#FA082722"), Color.parseColor("#FA061C19") }
        );
        cardBg.setCornerRadius(dp(20));
        cardBg.setStroke(dp(2), Color.parseColor("#D4AF37"));
        card.setBackground(cardBg);
        card.setElevation(dp(14));

        // Top Row: Title + Open Full Tasbih + Close
        LinearLayout topRow = new LinearLayout(this);
        topRow.setOrientation(LinearLayout.HORIZONTAL);
        topRow.setGravity(Gravity.CENTER_VERTICAL);

        TextView title = new TextView(this);
        title.setText("عداد الزاهد");
        title.setTextColor(Color.parseColor("#F2D68A"));
        title.setTextSize(13f);
        title.setTypeface(null, Typeface.BOLD);
        topRow.addView(title, new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));

        topRow.addView(makeMiniBadgeBtn("↗", "#24FFFFFF", "#F2D68A", () -> {
            closeCapsuleAndMenu();
            launchAppAtRoute("/adhkar/tasbih#challenge");
        }));
        topRow.addView(makeMiniBadgeBtn("✕", "#4DF43F5E", "#FFE4E6", () -> {
            closeCapsuleAndMenu();
            wakeJewel(true);
        }));
        card.addView(topRow);

        // Wird | Challenge Switcher Row (identical to in-app floating counter & full Tasbih page)
        LinearLayout wirdChallengeRow = new LinearLayout(this);
        wirdChallengeRow.setOrientation(LinearLayout.HORIZONTAL);
        wirdChallengeRow.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        wirdChallengeRow.setPadding(dp(2), dp(2), dp(2), dp(2));
        GradientDrawable wcBg = new GradientDrawable();
        wcBg.setCornerRadius(dp(11));
        wcBg.setColor(Color.parseColor("#4D000000"));
        wcBg.setStroke(dp(1), Color.parseColor("#4DD4AF37"));
        wirdChallengeRow.setBackground(wcBg);
        LinearLayout.LayoutParams wcRowLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        wcRowLp.topMargin = dp(7);
        wirdChallengeRow.setLayoutParams(wcRowLp);

        tasbihWirdTab = makeModeTabBtn("ورد", !tasbihChallengeMode, "#D4AF37", "#071E22", () -> {
            tasbihChallengeMode = false;
            tasbihPickerOpen = false;
            tasbihFormulaOpen = false;
            getPrefs().edit().putBoolean("native_tasbih_challenge_mode", false).commit();
            vibrateLight();
            updateNativeTasbihUi();
        });
        tasbihChallengeTab = makeModeTabBtn("تحدي", tasbihChallengeMode, "#D4AF37", "#071E22", () -> {
            tasbihChallengeMode = true;
            tasbihPickerOpen = false;
            tasbihFormulaOpen = false;
            getPrefs().edit().putBoolean("native_tasbih_challenge_mode", true).commit();
            vibrateLight();
            updateNativeTasbihUi();
        });
        wirdChallengeRow.addView(tasbihWirdTab);
        wirdChallengeRow.addView(tasbihChallengeTab);
        card.addView(wirdChallengeRow);

        // Mode Switcher Row: Heart Mode vs Beads Mode (Wird mode only)
        LinearLayout modeRow = new LinearLayout(this);
        tasbihModeRow = modeRow;
        modeRow.setOrientation(LinearLayout.HORIZONTAL);
        modeRow.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        LinearLayout.LayoutParams modeRowLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        modeRowLp.topMargin = dp(6);
        modeRowLp.bottomMargin = dp(7);
        modeRow.setLayoutParams(modeRowLp);

        tasbihModeHeartTab = makeModeTabBtn("♥ القلب", tasbihHeartMode, "#D4AF37", "#071E22", () -> {
            tasbihHeartMode = true;
            getPrefs().edit().putBoolean("native_tasbih_heart_mode", true).commit();
            updateNativeTasbihUi();
        });
        tasbihModeBeadTab = makeModeTabBtn("◉ السبحة", !tasbihHeartMode, "#059669", "#FFFFFF", () -> {
            tasbihHeartMode = false;
            getPrefs().edit().putBoolean("native_tasbih_heart_mode", false).commit();
            updateNativeTasbihUi();
        });
        modeRow.addView(tasbihModeHeartTab);
        modeRow.addView(tasbihModeBeadTab);
        card.addView(modeRow);

        // Top Multi-Select & Custom Tasbih Picker Panel (inline inside clamped scroll card!)
        tasbihPickerPanel = new LinearLayout(this);
        tasbihPickerPanel.setOrientation(LinearLayout.VERTICAL);
        tasbihPickerPanel.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        tasbihPickerPanel.setPadding(dp(7), dp(7), dp(7), dp(7));
        GradientDrawable pickerBg = new GradientDrawable();
        pickerBg.setCornerRadius(dp(12));
        pickerBg.setColor(Color.parseColor("#F507211B"));
        pickerBg.setStroke(dp(1), Color.parseColor("#B8D4AF37"));
        tasbihPickerPanel.setBackground(pickerBg);
        LinearLayout.LayoutParams pickerLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        pickerLp.bottomMargin = dp(6);
        tasbihPickerPanel.setLayoutParams(pickerLp);
        tasbihPickerPanel.setVisibility(View.GONE);
        card.addView(tasbihPickerPanel);

        // Compact 3-Part Dhikr Row: [ › ] [ التسبيح ] [ ‹ ]
        LinearLayout dhikrRow = new LinearLayout(this);
        dhikrRow.setOrientation(LinearLayout.HORIZONTAL);
        dhikrRow.setGravity(Gravity.CENTER_VERTICAL);
        dhikrRow.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);

        TextView prevDhikrBtn = new TextView(this);
        prevDhikrBtn.setText("›");
        prevDhikrBtn.setTextColor(Color.parseColor("#FDE68A"));
        prevDhikrBtn.setTextSize(16f);
        prevDhikrBtn.setTypeface(null, Typeface.BOLD);
        prevDhikrBtn.setGravity(Gravity.CENTER);
        GradientDrawable arrowBg1 = new GradientDrawable();
        arrowBg1.setCornerRadius(dp(9));
        arrowBg1.setColor(Color.parseColor("#1FFFFFFF"));
        arrowBg1.setStroke(dp(1), Color.parseColor("#66D4AF37"));
        prevDhikrBtn.setBackground(arrowBg1);
        LinearLayout.LayoutParams arrLp1 = new LinearLayout.LayoutParams(dp(28), dp(28));
        arrLp1.setMarginEnd(dp(6));
        prevDhikrBtn.setLayoutParams(arrLp1);
        prevDhikrBtn.setOnClickListener(v -> stepNativeTasbihDhikr(-1));
        dhikrRow.addView(prevDhikrBtn);

        tasbihDhikrView = new TextView(this);
        tasbihDhikrView.setTextColor(Color.parseColor("#FAF6EE"));
        tasbihDhikrView.setTextSize(12f);
        tasbihDhikrView.setTypeface(null, Typeface.BOLD);
        tasbihDhikrView.setSingleLine(false);
        tasbihDhikrView.setEllipsize(null);
        tasbihDhikrView.setLineSpacing(dp(2), 1.0f);
        tasbihDhikrView.setGravity(Gravity.CENTER);
        tasbihDhikrView.setPadding(dp(8), dp(6), dp(8), dp(6));
        GradientDrawable dhikrBg = new GradientDrawable();
        dhikrBg.setCornerRadius(dp(9));
        dhikrBg.setColor(Color.parseColor("#1FFFFFFF"));
        dhikrBg.setStroke(dp(1), Color.parseColor("#66D4AF37"));
        tasbihDhikrView.setBackground(dhikrBg);
        tasbihDhikrView.setOnClickListener(v -> {
            if (tasbihChallengeMode) {
                tasbihFormulaOpen = !tasbihFormulaOpen;
                tasbihPickerOpen = false;
            } else {
                tasbihPickerOpen = !tasbihPickerOpen;
                if (tasbihPickerOpen) tasbihFormulaOpen = false;
            }
            lastRenderedDhikrText = "";
            vibrateLight();
            updateNativeTasbihUi();
        });
        dhikrRow.addView(tasbihDhikrView, new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));

        tasbihEnlargeBtn = new TextView(this);
        tasbihEnlargeBtn.setText("⤢");
        tasbihEnlargeBtn.setTextColor(Color.parseColor("#FDE68A"));
        tasbihEnlargeBtn.setTextSize(13f);
        tasbihEnlargeBtn.setTypeface(null, Typeface.BOLD);
        tasbihEnlargeBtn.setGravity(Gravity.CENTER);
        GradientDrawable enlBg = new GradientDrawable();
        enlBg.setCornerRadius(dp(9));
        enlBg.setColor(Color.parseColor("#29D4AF37"));
        enlBg.setStroke(dp(1), Color.parseColor("#88D4AF37"));
        tasbihEnlargeBtn.setBackground(enlBg);
        LinearLayout.LayoutParams enlLp = new LinearLayout.LayoutParams(dp(28), dp(28));
        enlLp.setMarginStart(dp(5));
        tasbihEnlargeBtn.setLayoutParams(enlLp);
        tasbihEnlargeBtn.setVisibility(View.GONE);
        tasbihEnlargeBtn.setOnClickListener(v -> {
            String curText = tasbihChallengeMode
                ? getNativeChallengePhrase(tasbihChallengeIdx)
                : getNativeDisplayedDhikrText(tasbihDhikrIdx);
            boolean isSal = tasbihChallengeMode
                ? ((Math.abs(tasbihChallengeIdx) % 2) == 0)
                : isNativeSalawatActive(tasbihDhikrIdx);
            String cardTitle = (isSal && (Math.abs(tasbihSalawatIdx) % TASBIH_SALAWAT_LABELS.length) == 6)
                ? "الصلاة الإبراهيمية"
                : (isSal ? "الصلاة على النبي ﷺ" : "صيغة الذكر");
            showNativeLongFormulaPreview(cardTitle, curText);
        });
        dhikrRow.addView(tasbihEnlargeBtn);

        TextView nextDhikrBtn = new TextView(this);
        nextDhikrBtn.setText("‹");
        nextDhikrBtn.setTextColor(Color.parseColor("#FDE68A"));
        nextDhikrBtn.setTextSize(16f);
        nextDhikrBtn.setTypeface(null, Typeface.BOLD);
        nextDhikrBtn.setGravity(Gravity.CENTER);
        GradientDrawable arrowBg2 = new GradientDrawable();
        arrowBg2.setCornerRadius(dp(9));
        arrowBg2.setColor(Color.parseColor("#1FFFFFFF"));
        arrowBg2.setStroke(dp(1), Color.parseColor("#66D4AF37"));
        nextDhikrBtn.setBackground(arrowBg2);
        LinearLayout.LayoutParams arrLp2 = new LinearLayout.LayoutParams(dp(28), dp(28));
        arrLp2.setMarginStart(dp(6));
        nextDhikrBtn.setLayoutParams(arrLp2);
        nextDhikrBtn.setOnClickListener(v -> stepNativeTasbihDhikr(1));
        dhikrRow.addView(nextDhikrBtn);

        card.addView(dhikrRow);

        // Salawat / Istighfar Formula Selector Chip + Inline Drawer
        tasbihFormulaChip = new TextView(this);
        tasbihFormulaChip.setTextSize(10.5f);
        tasbihFormulaChip.setTypeface(null, Typeface.BOLD);
        tasbihFormulaChip.setSingleLine(false);
        tasbihFormulaChip.setEllipsize(null);
        tasbihFormulaChip.setTextColor(Color.parseColor("#FDE68A"));
        tasbihFormulaChip.setGravity(Gravity.CENTER);
        tasbihFormulaChip.setPadding(dp(8), dp(4), dp(8), dp(4));
        GradientDrawable fcBg = new GradientDrawable();
        fcBg.setCornerRadius(dp(8));
        fcBg.setColor(Color.parseColor("#22D4AF37"));
        fcBg.setStroke(dp(1), Color.parseColor("#66D4AF37"));
        tasbihFormulaChip.setBackground(fcBg);
        LinearLayout.LayoutParams fcLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        fcLp.topMargin = dp(5);
        tasbihFormulaChip.setLayoutParams(fcLp);
        tasbihFormulaChip.setVisibility(View.GONE);
        tasbihFormulaChip.setOnClickListener(v -> {
            tasbihFormulaOpen = !tasbihFormulaOpen;
            if (tasbihFormulaOpen) tasbihPickerOpen = false;
            lastRenderedDhikrText = "";
            vibrateLight();
            updateNativeTasbihUi();
        });
        card.addView(tasbihFormulaChip);

        tasbihFormulaPanel = new LinearLayout(this);
        tasbihFormulaPanel.setOrientation(LinearLayout.VERTICAL);
        tasbihFormulaPanel.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        tasbihFormulaPanel.setPadding(dp(6), dp(6), dp(6), dp(6));
        GradientDrawable fpBg = new GradientDrawable();
        fpBg.setCornerRadius(dp(10));
        fpBg.setColor(Color.parseColor("#F2061E19"));
        fpBg.setStroke(dp(1), Color.parseColor("#99D4AF37"));
        tasbihFormulaPanel.setBackground(fpBg);
        LinearLayout.LayoutParams fpLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        fpLp.topMargin = dp(4);
        tasbihFormulaPanel.setLayoutParams(fpLp);
        tasbihFormulaPanel.setVisibility(View.GONE);
        card.addView(tasbihFormulaPanel);

        // Initial Large Readable Card for Long Salawat Formulas (appears clearly first, then returns to normal slot!)
        tasbihPreviewCard = new LinearLayout(this);
        tasbihPreviewCard.setOrientation(LinearLayout.VERTICAL);
        tasbihPreviewCard.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        tasbihPreviewCard.setPadding(dp(10), dp(9), dp(10), dp(10));
        GradientDrawable prevBg = new GradientDrawable(
            GradientDrawable.Orientation.TOP_BOTTOM,
            new int[]{ Color.parseColor("#FC0F4438"), Color.parseColor("#FC07251F") }
        );
        prevBg.setCornerRadius(dp(14));
        prevBg.setStroke(dp(2), Color.parseColor("#FDE68A"));
        tasbihPreviewCard.setBackground(prevBg);
        LinearLayout.LayoutParams prevLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        prevLp.topMargin = dp(6);
        tasbihPreviewCard.setLayoutParams(prevLp);
        tasbihPreviewCard.setVisibility(View.GONE);
        tasbihPreviewCard.setOnClickListener(v -> dismissNativeLongFormulaPreview());

        LinearLayout prevHeader = new LinearLayout(this);
        prevHeader.setOrientation(LinearLayout.HORIZONTAL);
        prevHeader.setGravity(Gravity.CENTER_VERTICAL);
        prevHeader.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);

        tasbihPreviewTitle = new TextView(this);
        tasbihPreviewTitle.setTextColor(Color.parseColor("#FDE68A"));
        tasbihPreviewTitle.setTextSize(12f);
        tasbihPreviewTitle.setTypeface(null, Typeface.BOLD);
        prevHeader.addView(tasbihPreviewTitle, new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));

        TextView prevCloseBtn = new TextView(this);
        prevCloseBtn.setText("ابدأ التسبيح");
        prevCloseBtn.setTextSize(10.5f);
        prevCloseBtn.setTypeface(null, Typeface.BOLD);
        prevCloseBtn.setTextColor(Color.parseColor("#071E22"));
        prevCloseBtn.setPadding(dp(8), dp(3), dp(8), dp(3));
        GradientDrawable prevCloseBg = new GradientDrawable();
        prevCloseBg.setCornerRadius(dp(6));
        prevCloseBg.setColor(Color.parseColor("#D4AF37"));
        prevCloseBtn.setBackground(prevCloseBg);
        prevCloseBtn.setOnClickListener(v -> dismissNativeLongFormulaPreview());
        prevHeader.addView(prevCloseBtn);
        tasbihPreviewCard.addView(prevHeader);

        tasbihPreviewBody = new TextView(this);
        tasbihPreviewBody.setTextColor(Color.parseColor("#FFFAF0"));
        tasbihPreviewBody.setTextSize(14.5f);
        tasbihPreviewBody.setTypeface(null, Typeface.BOLD);
        tasbihPreviewBody.setSingleLine(false);
        tasbihPreviewBody.setEllipsize(null);
        tasbihPreviewBody.setLineSpacing(dp(4), 1.0f);
        tasbihPreviewBody.setGravity(Gravity.CENTER);
        LinearLayout.LayoutParams pbLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        pbLp.topMargin = dp(6);
        tasbihPreviewBody.setLayoutParams(pbLp);
        tasbihPreviewCard.addView(tasbihPreviewBody);
        card.addView(tasbihPreviewCard);

        lastNativePreviewKey = "";
        lastRenderedDhikrText = "";
        lastRenderedPickerOpen = false;
        lastRenderedFormulaOpen = false;
        lastRenderedDhikrIdx = -1;
        lastRenderedChallengeMode = !tasbihChallengeMode;
        lastRenderedChallengeIdx = -1;

        // Shared Interactive Stage Container (Outer & Inner Frames stay 100% steady on tap — NO scale bounce!)
        FrameLayout stageBox = new FrameLayout(this);
        LinearLayout.LayoutParams stageLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            dp(tasbihHeartMode ? 142 : 202)
        );
        stageLp.topMargin = dp(8);
        stageLp.bottomMargin = dp(8);
        stageBox.setLayoutParams(stageLp);

        Runnable handleTap = () -> {
            mainHandler.removeCallbacks(tasbihAutoAdvanceRunnable);
            if (tasbihChallengeMode) {
                boolean isIst = (Math.abs(tasbihChallengeIdx) % 2) == 1;
                if (isIst) {
                    istighfarChallengeCount += 1;
                } else {
                    salawatChallengeCount += 1;
                }
                int curCount = getNativeChallengeCount(tasbihChallengeIdx);
                int curTarget = getNativeChallengeTarget(tasbihChallengeIdx);
                boolean reachedStar = curCount > 0 && (curCount % 1000 == 0);
                getPrefs().edit()
                    .putInt("native_salawat_challenge_count", salawatChallengeCount)
                    .putInt("native_istighfar_challenge_count", istighfarChallengeCount)
                    .commit();
                if (tasbihHeartMode) {
                    vibrateDoubleBeat();
                    playNativeLubDubSound();
                    if (tasbihEcgView != null) {
                        tasbihEcgView.triggerBeat(curCount, curTarget, true);
                    }
                } else {
                    if (reachedStar) {
                        vibrateDoubleBeat();
                    } else {
                        vibrateLight();
                    }
                    playNativeBeadClickSound();
                    if (tasbihBeadsView != null) {
                        tasbihBeadsView.advanceBead(curCount, curTarget, tasbihBeadStyleIdx, true);
                    }
                }
                updateNativeTasbihUi();
                return;
            }
            int curTarget = getNativeTasbihTarget(tasbihDhikrIdx);
            boolean completedRound = false;
            if (tasbihCount >= curTarget) {
                tasbihDhikrIdx = getNextEnabledNativeDhikrIdx(tasbihDhikrIdx, 1);
                tasbihCount = 1;
                tasbihTotal += 1;
            } else {
                tasbihCount += 1;
                tasbihTotal += 1;
                if (tasbihCount >= curTarget) {
                    completedRound = true;
                }
            }
            if (isNativeSalawatActive(tasbihDhikrIdx)) {
                salawatChallengeCount += 1;
            } else if (isNativeIstighfarActive(tasbihDhikrIdx)) {
                istighfarChallengeCount += 1;
            }
            int updatedTarget = getNativeTasbihTarget(tasbihDhikrIdx);
            getPrefs().edit()
                .putInt("native_tasbih_dhikr_idx", tasbihDhikrIdx)
                .putInt("native_tasbih_count", tasbihCount)
                .putInt("native_tasbih_total", tasbihTotal)
                .putInt("native_salawat_challenge_count", salawatChallengeCount)
                .putInt("native_istighfar_challenge_count", istighfarChallengeCount)
                .commit();
            if (tasbihHeartMode) {
                vibrateDoubleBeat();
                playNativeLubDubSound();
                if (tasbihEcgView != null) {
                    tasbihEcgView.triggerBeat(tasbihCount, updatedTarget, false);
                }
            } else {
                if (completedRound) {
                    vibrateDoubleBeat();
                } else {
                    vibrateLight();
                }
                playNativeBeadClickSound();
                if (tasbihBeadsView != null) {
                    tasbihBeadsView.advanceBead(tasbihCount, updatedTarget, tasbihBeadStyleIdx, false);
                }
            }
            updateNativeTasbihUi();
            if (completedRound) {
                mainHandler.postDelayed(tasbihAutoAdvanceRunnable, 420L);
            }
        };

        // 1. Live ECG Heartbeat Monitor View
        tasbihEcgView = new NativeEcgMonitorView(this);
        tasbihEcgView.setClickable(true);
        tasbihEcgView.setOnClickListener(v -> handleTap.run());
        stageBox.addView(tasbihEcgView, new FrameLayout.LayoutParams(
            FrameLayout.LayoutParams.MATCH_PARENT,
            FrameLayout.LayoutParams.MATCH_PARENT
        ));

        // 2. Interactive 3D Gemstone Misbaha Bead Arc View
        tasbihBeadsView = new NativeBeadsArcView(this);
        tasbihBeadsView.setClickable(true);
        tasbihBeadsView.setOnClickListener(v -> handleTap.run());
        stageBox.addView(tasbihBeadsView, new FrameLayout.LayoutParams(
            FrameLayout.LayoutParams.MATCH_PARENT,
            FrameLayout.LayoutParams.MATCH_PARENT
        ));

        tasbihMainBtnView = stageBox;
        card.addView(stageBox);

        // 6 Unified Gemstone & Wood Swatches (2 rows x 3 chips — identical across Web & Android)
        tasbihBeadSwatchesRow = new LinearLayout(this);
        tasbihBeadSwatchesRow.setOrientation(LinearLayout.VERTICAL);
        tasbihBeadSwatchesRow.setGravity(Gravity.CENTER_HORIZONTAL);
        tasbihBeadSwatchesRow.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        LinearLayout.LayoutParams swLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        swLp.bottomMargin = dp(8);
        tasbihBeadSwatchesRow.setLayoutParams(swLp);

        String[] gemNames = new String[]{ "زمرد", "كهرمان", "عقيق", "ياقوت أزرق", "عود", "جمشت" };
        String[] gemColors = new String[]{ "#10B981", "#F59E0B", "#E11D48", "#2563EB", "#92400E", "#9333EA" };
        for (int row = 0; row < 2; row++) {
            LinearLayout rowBox = new LinearLayout(this);
            rowBox.setOrientation(LinearLayout.HORIZONTAL);
            rowBox.setGravity(Gravity.CENTER);
            rowBox.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
            LinearLayout.LayoutParams rowLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
            );
            if (row == 0) rowLp.bottomMargin = dp(5);
            rowBox.setLayoutParams(rowLp);

            for (int col = 0; col < 3; col++) {
                final int gIdx = row * 3 + col;
                TextView chip = new TextView(this);
                chip.setText("● " + gemNames[gIdx]);
                chip.setTextSize(11f);
                chip.setTypeface(null, Typeface.BOLD);
                chip.setTextColor(Color.parseColor("#FAF6EE"));
                chip.setPadding(dp(8), dp(4), dp(8), dp(4));
                GradientDrawable cBg = new GradientDrawable();
                cBg.setCornerRadius(dp(99));
                cBg.setColor(Color.parseColor("#1FFFFFFF"));
                cBg.setStroke(dp(1), Color.parseColor(gemColors[gIdx]));
                chip.setBackground(cBg);
                LinearLayout.LayoutParams cLp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.WRAP_CONTENT,
                    LinearLayout.LayoutParams.WRAP_CONTENT
                );
                cLp.setMargins(dp(3), 0, dp(3), 0);
                chip.setLayoutParams(cLp);
                chip.setOnClickListener(v -> {
                    tasbihBeadStyleIdx = gIdx;
                    getPrefs().edit().putInt("native_tasbih_bead_style", gIdx).commit();
                    updateNativeTasbihUi();
                });
                rowBox.addView(chip);
            }
            tasbihBeadSwatchesRow.addView(rowBox);
        }
        card.addView(tasbihBeadSwatchesRow);

        // Live Continuous Challenge Strip (Million Salawat / Million Istighfar)
        tasbihChallengeBanner = new TextView(this);
        tasbihChallengeBanner.setTextColor(Color.parseColor("#FDE68A"));
        tasbihChallengeBanner.setTextSize(10.5f);
        tasbihChallengeBanner.setTypeface(null, Typeface.BOLD);
        tasbihChallengeBanner.setGravity(Gravity.CENTER);
        tasbihChallengeBanner.setPadding(dp(8), dp(5), dp(8), dp(5));
        GradientDrawable chBg = new GradientDrawable();
        chBg.setCornerRadius(dp(10));
        chBg.setColor(Color.parseColor("#24D4AF37"));
        chBg.setStroke(dp(1), Color.parseColor("#77D4AF37"));
        tasbihChallengeBanner.setBackground(chBg);
        LinearLayout.LayoutParams chLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        chLp.bottomMargin = dp(6);
        tasbihChallengeBanner.setLayoutParams(chLp);
        tasbihChallengeBanner.setVisibility(View.GONE);
        card.addView(tasbihChallengeBanner);

        // Bottom Row: Total count + Reset
        LinearLayout bottomRow = new LinearLayout(this);
        bottomRow.setOrientation(LinearLayout.HORIZONTAL);
        bottomRow.setGravity(Gravity.CENTER_VERTICAL);

        tasbihTotalView = new TextView(this);
        tasbihTotalView.setTextColor(Color.parseColor("#D9CEB8"));
        tasbihTotalView.setTextSize(11.5f);
        tasbihTotalView.setTypeface(null, Typeface.BOLD);
        bottomRow.addView(tasbihTotalView, new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));

        tasbihResetBtn = new TextView(this);
        tasbihResetBtn.setText("تصفير");
        tasbihResetBtn.setTextColor(Color.parseColor("#FDE68A"));
        tasbihResetBtn.setTextSize(11.5f);
        tasbihResetBtn.setTypeface(null, Typeface.BOLD);
        tasbihResetBtn.setPadding(dp(10), dp(5), dp(10), dp(5));
        GradientDrawable rBg = new GradientDrawable();
        rBg.setCornerRadius(dp(9));
        rBg.setColor(Color.parseColor("#24FFFFFF"));
        tasbihResetBtn.setBackground(rBg);
        tasbihResetBtn.setOnClickListener(v -> {
            if (tasbihChallengeMode) {
                closeCapsuleAndMenu();
                launchAppAtRoute("/adhkar/tasbih#challenge");
                return;
            }
            mainHandler.removeCallbacks(tasbihAutoAdvanceRunnable);
            tasbihCount = 0;
            getPrefs().edit().putInt("native_tasbih_count", 0).commit();
            updateNativeTasbihUi();
        });
        bottomRow.addView(tasbihResetBtn);
        card.addView(bottomRow);

        updateNativeTasbihUi();
        attachSubCardOverlay(card, "tasbih");
    }

    private void updateNativeTasbihUi() {
        int activeCount = tasbihChallengeMode ? getNativeChallengeCount(tasbihChallengeIdx) : tasbihCount;
        int activeTarget = tasbihChallengeMode ? getNativeChallengeTarget(tasbihChallengeIdx) : getNativeTasbihTarget(tasbihDhikrIdx);
        String phraseOnly = tasbihChallengeMode
            ? getNativeChallengePhrase(tasbihChallengeIdx)
            : getNativeDisplayedDhikrText(tasbihDhikrIdx);
        String displayed = tasbihChallengeMode
            ? (getNativeChallengeTitle(tasbihChallengeIdx) + "\\n" + phraseOnly)
            : phraseOnly;
        int visibleLen = stripArabicTashkeel(phraseOnly).length();
        boolean headerDirty = !displayed.equals(lastRenderedDhikrText)
            || tasbihPickerOpen != lastRenderedPickerOpen
            || tasbihFormulaOpen != lastRenderedFormulaOpen
            || tasbihDhikrIdx != lastRenderedDhikrIdx
            || tasbihChallengeMode != lastRenderedChallengeMode
            || tasbihChallengeIdx != lastRenderedChallengeIdx;

        if (headerDirty) {
            lastRenderedDhikrText = displayed;
            lastRenderedPickerOpen = tasbihPickerOpen;
            lastRenderedFormulaOpen = tasbihFormulaOpen;
            lastRenderedDhikrIdx = tasbihDhikrIdx;
            lastRenderedChallengeMode = tasbihChallengeMode;
            lastRenderedChallengeIdx = tasbihChallengeIdx;

            if (tasbihDhikrView != null) {
                tasbihDhikrView.setText(displayed);
                float sp = visibleLen > 130 ? 9.2f : (visibleLen > 65 ? 10.2f : (visibleLen > 36 ? 11.0f : 11.8f));
                tasbihDhikrView.setTextSize(sp);
                GradientDrawable dhikrBg = new GradientDrawable();
                dhikrBg.setCornerRadius(dp(9));
                boolean highlighted = tasbihChallengeMode ? tasbihFormulaOpen : tasbihPickerOpen;
                dhikrBg.setColor(Color.parseColor(highlighted ? "#40D4AF37" : "#1FFFFFFF"));
                dhikrBg.setStroke(dp(1), Color.parseColor(highlighted ? "#FDE68A" : "#66D4AF37"));
                tasbihDhikrView.setBackground(dhikrBg);
            }
            if (tasbihEnlargeBtn != null) {
                tasbihEnlargeBtn.setVisibility(visibleLen >= 70 ? View.VISIBLE : View.GONE);
            }
            String previewKey = (tasbihChallengeMode ? "ch:" + tasbihChallengeIdx : "w:" + tasbihDhikrIdx) + ":" + tasbihSalawatIdx + ":" + phraseOnly;
            if (visibleLen >= 70 && !previewKey.equals(lastNativePreviewKey)) {
                lastNativePreviewKey = previewKey;
                boolean isSal = tasbihChallengeMode ? ((Math.abs(tasbihChallengeIdx) % 2) == 0) : isNativeSalawatActive(tasbihDhikrIdx);
                String cardTitle = (isSal && (Math.abs(tasbihSalawatIdx) % TASBIH_SALAWAT_LABELS.length) == 6)
                    ? "الصلاة الإبراهيمية"
                    : (isSal ? "الصلاة على النبي ﷺ" : "صيغة الذكر");
                showNativeLongFormulaPreview(cardTitle, phraseOnly);
            } else if (visibleLen < 70) {
                lastNativePreviewKey = previewKey;
                dismissNativeLongFormulaPreview();
            }
            rebuildNativeTasbihPickerRows();
            rebuildNativeFormulaPanel();
        } else if (!tasbihChallengeMode && tasbihPickerOpen) {
            rebuildNativeTasbihPickerRows();
        } else if (tasbihFormulaOpen) {
            rebuildNativeFormulaPanel();
        }
        if (tasbihChallengeBanner != null) {
            if (tasbihChallengeMode) {
                tasbihChallengeBanner.setVisibility(View.GONE);
            } else if (isNativeSalawatActive(tasbihDhikrIdx)) {
                tasbihChallengeBanner.setVisibility(View.VISIBLE);
                tasbihChallengeBanner.setText("تحدي المليون صلاة ﷺ: " + salawatChallengeCount + " / " + salawatChallengeTarget);
            } else if (isNativeIstighfarActive(tasbihDhikrIdx)) {
                tasbihChallengeBanner.setVisibility(View.VISIBLE);
                tasbihChallengeBanner.setText("تحدي المليون استغفار: " + istighfarChallengeCount + " / " + istighfarChallengeTarget);
            } else {
                tasbihChallengeBanner.setVisibility(View.GONE);
            }
        }
        if (tasbihModeRow != null) {
            tasbihModeRow.setVisibility(tasbihChallengeMode ? View.GONE : View.VISIBLE);
        }
        if (tasbihTotalView != null) {
            tasbihTotalView.setText(tasbihChallengeMode ? ("الهدف: " + activeTarget) : ("الإجمالي: " + tasbihTotal));
        }
        if (tasbihResetBtn != null) {
            tasbihResetBtn.setText(tasbihChallengeMode ? "كل التحديات" : "تصفير");
        }
        if (tasbihMainBtnView != null) {
            ViewGroup.LayoutParams lp = tasbihMainBtnView.getLayoutParams();
            int desiredH = dp(tasbihHeartMode ? 142 : 202);
            if (lp != null && lp.height != desiredH) {
                lp.height = desiredH;
                tasbihMainBtnView.setLayoutParams(lp);
            }
        }
        if (tasbihEcgView != null) {
            tasbihEcgView.setVisibility(tasbihHeartMode ? View.VISIBLE : View.GONE);
            tasbihEcgView.setCountState(activeCount, activeTarget, tasbihChallengeMode);
            if (tasbihHeartMode) {
                tasbihEcgView.startSweepLoop();
            } else {
                tasbihEcgView.stopSweepLoop();
            }
        }
        if (tasbihBeadsView != null) {
            tasbihBeadsView.setVisibility(!tasbihHeartMode ? View.VISIBLE : View.GONE);
            tasbihBeadsView.setBeadState(activeCount, activeTarget, tasbihBeadStyleIdx, tasbihChallengeMode);
        }
        if (tasbihBeadSwatchesRow != null) {
            tasbihBeadSwatchesRow.setVisibility(!tasbihHeartMode ? View.VISIBLE : View.GONE);
            String[] gemColors = new String[]{ "#10B981", "#F59E0B", "#E11D48", "#2563EB", "#92400E", "#9333EA" };
            int flatIdx = 0;
            for (int r = 0; r < tasbihBeadSwatchesRow.getChildCount(); r++) {
                View rowView = tasbihBeadSwatchesRow.getChildAt(r);
                if (rowView instanceof LinearLayout) {
                    LinearLayout rowLayout = (LinearLayout) rowView;
                    for (int c = 0; c < rowLayout.getChildCount(); c++) {
                        View chip = rowLayout.getChildAt(c);
                        GradientDrawable cBg = new GradientDrawable();
                        cBg.setCornerRadius(dp(99));
                        boolean active = flatIdx == tasbihBeadStyleIdx;
                        cBg.setColor(Color.parseColor(active ? "#44D4AF37" : "#16FFFFFF"));
                        cBg.setStroke(dp(active ? 2 : 1), Color.parseColor(active ? "#FDE68A" : gemColors[flatIdx % gemColors.length]));
                        chip.setBackground(cBg);
                        flatIdx++;
                    }
                }
            }
        }
        if (tasbihWirdTab != null) {
            GradientDrawable bg = new GradientDrawable();
            bg.setCornerRadius(dp(9));
            bg.setColor(Color.parseColor(!tasbihChallengeMode ? "#D4AF37" : "#00000000"));
            tasbihWirdTab.setBackground(bg);
            tasbihWirdTab.setTextColor(Color.parseColor(!tasbihChallengeMode ? "#071E22" : "#FDE68A"));
        }
        if (tasbihChallengeTab != null) {
            GradientDrawable bg = new GradientDrawable();
            bg.setCornerRadius(dp(9));
            bg.setColor(Color.parseColor(tasbihChallengeMode ? "#D4AF37" : "#00000000"));
            tasbihChallengeTab.setBackground(bg);
            tasbihChallengeTab.setTextColor(Color.parseColor(tasbihChallengeMode ? "#071E22" : "#FDE68A"));
        }
        if (tasbihModeHeartTab != null) {
            GradientDrawable bg = new GradientDrawable();
            bg.setCornerRadius(dp(9));
            bg.setColor(Color.parseColor(tasbihHeartMode ? "#D4AF37" : "#1CFFFFFF"));
            tasbihModeHeartTab.setBackground(bg);
            tasbihModeHeartTab.setTextColor(Color.parseColor(tasbihHeartMode ? "#071E22" : "#FDE68A"));
        }
        if (tasbihModeBeadTab != null) {
            GradientDrawable bg = new GradientDrawable();
            bg.setCornerRadius(dp(9));
            bg.setColor(Color.parseColor(!tasbihHeartMode ? "#059669" : "#1CFFFFFF"));
            tasbihModeBeadTab.setBackground(bg);
            tasbihModeBeadTab.setTextColor(Color.parseColor(!tasbihHeartMode ? "#FFFFFF" : "#FDE68A"));
        }
    }

    private void refreshNativeRadioStationsList(SharedPreferences prefs) {
        dynamicRadioNames.clear();
        dynamicRadioUrls.clear();
        String favJson = prefs.getString("native_radio_fav_stations_json", "");
        if (favJson != null && !favJson.trim().isEmpty()) {
            try {
                JSONArray arr = new JSONArray(favJson);
                for (int i = 0; i < arr.length(); i++) {
                    JSONObject obj = arr.optJSONObject(i);
                    if (obj == null) continue;
                    String name = obj.optString("name", "").trim();
                    String url = obj.optString("url", "").trim();
                    if (name.isEmpty() || url.isEmpty() || !url.startsWith("http")) continue;
                    if (!dynamicRadioUrls.contains(url)) {
                        dynamicRadioNames.add("★ " + name);
                        dynamicRadioUrls.add(url);
                    }
                }
            } catch (Exception ignored) {
            }
        }
        for (int i = 0; i < RADIO_URLS.length; i++) {
            if (!dynamicRadioUrls.contains(RADIO_URLS[i])) {
                dynamicRadioNames.add(RADIO_NAMES[i]);
                dynamicRadioUrls.add(RADIO_URLS[i]);
            }
        }
    }

    /** NATIVE VINTAGE WALNUT WOOD RADIO CARD — Streams Favorite Stations, Rare Recitations & Adhkar with full expanded list! */
    private void openNativeRadioCard() {
        if (windowManager == null) return;
        closeSubCardOnly();
        refreshNativeRadioStationsList(getPrefs());

        LinearLayout card = new LinearLayout(this);
        card.setOrientation(LinearLayout.VERTICAL);
        card.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        card.setPadding(dp(12), radioExpanded ? dp(16) : dp(12), dp(12), dp(12));

        // Authentic Vintage Walnut Wood Cabinet Gradient (matching in-app VintageIslamicRadioSanctuary)
        GradientDrawable cardBg = new GradientDrawable(
            GradientDrawable.Orientation.TOP_BOTTOM,
            new int[]{ Color.parseColor("#FC7E4B28"), Color.parseColor("#FC4B2610"), Color.parseColor("#FC2C1407") }
        );
        cardBg.setCornerRadius(radioExpanded ? 0 : dp(18));
        cardBg.setStroke(dp(2), Color.parseColor("#D8B058"));
        card.setBackground(cardBg);
        card.setElevation(dp(14));

        // Top Header (RTL): Station Title | Open-Radio Icon | Expand/Shrink Arrows (Next to X) | Close X
        LinearLayout topRow = new LinearLayout(this);
        topRow.setOrientation(LinearLayout.HORIZONTAL);
        topRow.setGravity(Gravity.CENTER_VERTICAL);

        radioTitleView = new TextView(this);
        radioTitleView.setText(getCurrentAudioTitle());
        radioTitleView.setTextColor(Color.parseColor("#F5DA8B"));
        radioTitleView.setTextSize(radioExpanded ? 15f : 12.5f);
        radioTitleView.setTypeface(null, Typeface.BOLD);
        radioTitleView.setSingleLine(true);
        LinearLayout.LayoutParams titleLp = new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f);
        topRow.addView(radioTitleView, titleLp);

        // Open Main Radio screen inside the app (clear vector Radio icon)
        CapsuleIconView openRadioBtn = new CapsuleIconView(this, CapsuleIconView.ICON_RADIO, Color.parseColor("#FDE68A"), dp(2));
        GradientDrawable radioBtnBg = new GradientDrawable();
        radioBtnBg.setCornerRadius(dp(9));
        radioBtnBg.setColor(Color.parseColor("#55059669"));
        radioBtnBg.setStroke(dp(1), Color.parseColor("#99D8B058"));
        openRadioBtn.setBackground(radioBtnBg);
        LinearLayout.LayoutParams radioBtnLp = new LinearLayout.LayoutParams(dp(32), dp(32));
        radioBtnLp.setMarginStart(dp(5));
        openRadioBtn.setLayoutParams(radioBtnLp);
        openRadioBtn.setClickable(true);
        openRadioBtn.setContentDescription("فتح صفحة الراديو داخل التطبيق");
        openRadioBtn.setOnClickListener(v -> {
            radioExpanded = false;
            closeCapsuleAndMenu();
            launchAppAtRoute("/radio");
        });
        topRow.addView(openRadioBtn);

        // Expand Fullscreen (outward arrows) <-> Shrink (inward arrows) RIGHT NEXT TO X
        topRow.addView(makeExpandShrinkIconBtn(radioExpanded, () -> {
            radioExpanded = !radioExpanded;
            openNativeRadioCard();
        }));

        TextView closeBtn = makeMiniBadgeBtn("✕", "#88E11D48", "#FFE4E6", () -> {
            radioExpanded = false;
            closeSubCardOnly();
            scheduleCapsuleAutoClose();
        });
        topRow.addView(closeBtn);
        card.addView(topRow);

        // Vintage Acoustic Brass Speaker Grille + Glowing Backlit Emerald Dial Box
        LinearLayout dialFrame = new LinearLayout(this);
        dialFrame.setOrientation(LinearLayout.VERTICAL);
        dialFrame.setPadding(dp(8), dp(7), dp(8), dp(8));
        GradientDrawable dialOuterBg = new GradientDrawable(
            GradientDrawable.Orientation.TOP_BOTTOM,
            new int[]{ Color.parseColor("#2B1509"), Color.parseColor("#1A0C05") }
        );
        dialOuterBg.setCornerRadius(dp(13));
        dialOuterBg.setStroke(dp(2), Color.parseColor("#D8B058"));
        dialFrame.setBackground(dialOuterBg);
        LinearLayout.LayoutParams dialLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        dialLp.topMargin = dp(8);
        dialLp.bottomMargin = dp(8);
        dialFrame.setLayoutParams(dialLp);

        // Authentic slotted brass speaker acoustic louver grille (1:1 matching in-app Vintage Radio)
        View grilleBar = new View(this) {
            private final Paint slatPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
            private final Paint bgPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
            @Override
            protected void onDraw(Canvas canvas) {
                float w = getWidth();
                float h = getHeight();
                bgPaint.setColor(Color.parseColor("#120804"));
                canvas.drawRoundRect(new RectF(0, 0, w, h), dp(4), dp(4), bgPaint);
                slatPaint.setColor(Color.parseColor("#99D8B058"));
                slatPaint.setStrokeWidth(Math.max(1.5f, dp(1)));
                int rows = 3;
                for (int r = 0; r < rows; r++) {
                    float y = (h / (rows + 1)) * (r + 1);
                    canvas.drawLine(dp(6), y, w - dp(6), y, slatPaint);
                }
            }
        };
        LinearLayout.LayoutParams gLp = new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, dp(14));
        gLp.bottomMargin = dp(6);
        dialFrame.addView(grilleBar, gLp);

        LinearLayout dialBox = new LinearLayout(this);
        dialBox.setOrientation(LinearLayout.VERTICAL);
        dialBox.setPadding(dp(10), dp(8), dp(10), dp(8));
        GradientDrawable dialBg = new GradientDrawable(
            GradientDrawable.Orientation.TOP_BOTTOM,
            new int[]{ Color.parseColor("#0B2E23"), Color.parseColor("#0F3F30"), Color.parseColor("#081F18") }
        );
        dialBg.setCornerRadius(dp(10));
        dialBg.setStroke(dp(1), Color.parseColor("#99D8B058"));
        dialBox.setBackground(dialBg);

        // Glowing Backlit Analog Frequency Scale + Ruby Tuning Needle (1:1 matching in-app Vintage Radio)
        final int activeDialSlot = Math.max(0, nativeAudioIndex);
        View analogScale = new View(this) {
            private final Paint tickPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
            private final Paint needlePaint = new Paint(Paint.ANTI_ALIAS_FLAG);
            private final Paint labelPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
            @Override
            protected void onDraw(Canvas canvas) {
                float w = getWidth();
                float h = getHeight();
                tickPaint.setColor(Color.parseColor("#88FDE68A"));
                tickPaint.setStrokeWidth(Math.max(1f, dp(1)));
                float baseY = h - dp(4);
                canvas.drawLine(dp(6), baseY, w - dp(6), baseY, tickPaint);
                int ticks = 24;
                for (int i = 0; i <= ticks; i++) {
                    float x = dp(8) + ((w - dp(16)) * i) / ticks;
                    float th = (i % 4 == 0) ? dp(8) : dp(4);
                    canvas.drawLine(x, baseY, x, baseY - th, tickPaint);
                }
                labelPaint.setColor(Color.parseColor("#CCF5DA8B"));
                labelPaint.setTextSize(dp(8));
                labelPaint.setTypeface(Typeface.MONOSPACE);
                String[] marks = new String[]{ "88", "94", "98.2", "104", "108" };
                for (int m = 0; m < marks.length; m++) {
                    float x = dp(8) + ((w - dp(26)) * m) / (marks.length - 1);
                    canvas.drawText(marks[m], x, dp(9), labelPaint);
                }
                float needleRatio = 0.16f + ((activeDialSlot % 7) * 0.11f);
                float nx = dp(8) + (w - dp(16)) * Math.min(0.92f, needleRatio);
                needlePaint.setColor(Color.parseColor("#EF4444"));
                needlePaint.setStrokeWidth(dp(2));
                canvas.drawLine(nx, dp(2), nx, h - dp(1), needlePaint);
            }
        };
        LinearLayout.LayoutParams scaleLp = new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, dp(22));
        scaleLp.bottomMargin = dp(4);
        dialBox.addView(analogScale, scaleLp);

        radioFreqView = new TextView(this);
        radioFreqView.setText(getCurrentAudioStatusLine());
        radioFreqView.setTextColor(Color.parseColor("#FDE68A"));
        radioFreqView.setTextSize(11f);
        radioFreqView.setTypeface(Typeface.MONOSPACE, Typeface.BOLD);
        radioFreqView.setGravity(Gravity.CENTER);
        dialBox.addView(radioFreqView);

        // Transport controls (Prev / Play-Pause / Next)
        LinearLayout controls = new LinearLayout(this);
        controls.setOrientation(LinearLayout.HORIZONTAL);
        controls.setGravity(Gravity.CENTER);
        controls.setLayoutDirection(View.LAYOUT_DIRECTION_LTR);
        LinearLayout.LayoutParams ctrlLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        ctrlLp.topMargin = dp(8);
        controls.setLayoutParams(ctrlLp);

        TextView prevBtn = makeDialCircleBtn("◀", dp(34), "#2B1509", "#F5DA8B", "#D8B058", () -> stepNativeAudio(-1));
        radioPlayBtnView = makeDialCircleBtn(nativePlayerPlaying ? "❚❚" : "▶", dp(42), "#E5B94C", "#1B1006", null, this::toggleNativeAudioPlayPause);
        TextView nextBtn = makeDialCircleBtn("▶", dp(34), "#2B1509", "#F5DA8B", "#D8B058", () -> stepNativeAudio(1));
        controls.addView(prevBtn);
        controls.addView(radioPlayBtnView);
        controls.addView(nextBtn);
        dialBox.addView(controls);

        // Interactive Audio Seek Bar & Live mm:ss Clock for Non-Live Tracks (Rare Recitations & Adhkar)
        if (nativeAudioMode == 1 || nativeAudioMode == 2) {
            LinearLayout seekWrap = new LinearLayout(this);
            seekWrap.setOrientation(LinearLayout.VERTICAL);
            seekWrap.setLayoutDirection(View.LAYOUT_DIRECTION_LTR);
            LinearLayout.LayoutParams sLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
            );
            sLp.topMargin = dp(6);
            seekWrap.setLayoutParams(sLp);

            radioSeekBar = new SeekBar(this);
            radioSeekBar.setMax(1000);
            radioSeekBar.setProgress(0);
            radioSeekBar.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener() {
                @Override
                public void onProgressChanged(SeekBar sb, int progress, boolean fromUser) {
                    if (fromUser && radioTimeView != null && nativePlayer != null) {
                        try {
                            int dur = nativePlayer.getDuration();
                            if (dur > 0) {
                                int targetMs = (int) ((progress / 1000.0) * dur);
                                radioTimeView.setText(formatDurationMs(targetMs) + " / " + formatDurationMs(dur));
                            }
                        } catch (Exception ignored) {
                        }
                    }
                }
                @Override
                public void onStartTrackingTouch(SeekBar sb) {
                    radioUserSeeking = true;
                    mainHandler.removeCallbacks(audioAutoCollapseRunnable);
                }
                @Override
                public void onStopTrackingTouch(SeekBar sb) {
                    radioUserSeeking = false;
                    if (nativePlayer != null && !nativePlayingMushaf) {
                        try {
                            int dur = nativePlayer.getDuration();
                            if (dur > 0) {
                                int targetMs = (int) ((sb.getProgress() / 1000.0) * dur);
                                nativePlayer.seekTo(targetMs);
                                updateNativeRadioSeekUi();
                            }
                        } catch (Exception ignored) {
                        }
                    }
                }
            });
            seekWrap.addView(radioSeekBar, new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
            ));

            radioTimeView = new TextView(this);
            radioTimeView.setText("00:00 / 00:00");
            radioTimeView.setTextColor(Color.parseColor("#EED99D"));
            radioTimeView.setTextSize(10f);
            radioTimeView.setTypeface(Typeface.MONOSPACE, Typeface.BOLD);
            radioTimeView.setGravity(Gravity.CENTER);
            seekWrap.addView(radioTimeView);

            dialBox.addView(seekWrap);
            startNativeRadioSeekTicker();
        }

        dialFrame.addView(dialBox);
        card.addView(dialFrame);

        // 3-Mode Switcher Strip (الراديو | تلاوات نادرة | الأذكار)
        LinearLayout tabsRow = new LinearLayout(this);
        tabsRow.setOrientation(LinearLayout.HORIZONTAL);
        tabsRow.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        tabsRow.addView(makeModeTabBtn("الراديو", nativeAudioMode == 0, "#D8B058", "#1A0D05", () -> switchNativeAudioMode(0)));
        tabsRow.addView(makeModeTabBtn("تلاوات نادرة", nativeAudioMode == 1, "#059669", "#FFFFFF", () -> switchNativeAudioMode(1)));
        tabsRow.addView(makeModeTabBtn("الأذكار", nativeAudioMode == 2, "#0D9488", "#FFFFFF", () -> switchNativeAudioMode(2)));
        card.addView(tabsRow);

        // Scrollable Lower List Container — fills 100% of remaining vertical space when expanded (ZERO empty space!)
        ScrollView listScroll = new ScrollView(this);
        GradientDrawable listBg = new GradientDrawable();
        listBg.setCornerRadius(dp(12));
        listBg.setColor(Color.parseColor("#881B0D06"));
        listBg.setStroke(dp(1), Color.parseColor("#44D8B058"));
        listScroll.setBackground(listBg);
        LinearLayout.LayoutParams listLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            radioExpanded ? 0 : dp(122),
            radioExpanded ? 1f : 0f
        );
        listLp.topMargin = dp(8);
        listScroll.setLayoutParams(listLp);

        LinearLayout listInner = new LinearLayout(this);
        listInner.setOrientation(LinearLayout.VERTICAL);
        listInner.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        listInner.setPadding(dp(8), dp(8), dp(8), dp(8));

        String[] activeNames = getActiveAudioNames();
        for (int i = 0; i < activeNames.length; i++) {
            final int idx = i;
            boolean selected = idx == (Math.abs(nativeAudioIndex) % activeNames.length);
            TextView rowBtn = new TextView(this);
            rowBtn.setText((selected ? "▶ " : "") + activeNames[idx]);
            rowBtn.setTextColor(Color.parseColor(selected ? "#FDE68A" : "#FAF3E3"));
            rowBtn.setTextSize(radioExpanded ? 13f : 11.5f);
            rowBtn.setTypeface(null, Typeface.BOLD);
            rowBtn.setPadding(dp(10), dp(9), dp(10), dp(9));
            GradientDrawable rBg = new GradientDrawable();
            rBg.setCornerRadius(dp(10));
            rBg.setColor(Color.parseColor(selected ? "#CC0E3F32" : "#55000000"));
            rBg.setStroke(dp(1), Color.parseColor(selected ? "#F5DA8B" : "#33D8B058"));
            rowBtn.setBackground(rBg);
            LinearLayout.LayoutParams rLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
            );
            rLp.bottomMargin = dp(6);
            rowBtn.setLayoutParams(rLp);
            rowBtn.setOnClickListener(v -> {
                nativeAudioIndex = idx;
                playCurrentNativeAudio();
                openNativeRadioCard();
            });
            listInner.addView(rowBtn);
        }

        // In Adhkar mode (especially when expanded), display full vowelled Daily Adhkar cards right below the audio streams!
        if (nativeAudioMode == 2) {
            for (String dhikrCard : NATIVE_ADHKAR_CARDS) {
                TextView dhikrTv = new TextView(this);
                dhikrTv.setText(dhikrCard);
                dhikrTv.setTextColor(Color.parseColor("#F5EFE0"));
                dhikrTv.setTextSize(radioExpanded ? 13.5f : 12f);
                dhikrTv.setLineSpacing(dp(4), 1.15f);
                dhikrTv.setPadding(dp(10), dp(9), dp(10), dp(9));
                GradientDrawable dBg = new GradientDrawable();
                dBg.setCornerRadius(dp(10));
                dBg.setColor(Color.parseColor("#660E2E26"));
                dBg.setStroke(dp(1), Color.parseColor("#5514B8A6"));
                dhikrTv.setBackground(dBg);
                LinearLayout.LayoutParams dLp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.MATCH_PARENT,
                    LinearLayout.LayoutParams.WRAP_CONTENT
                );
                dLp.bottomMargin = dp(6);
                dhikrTv.setLayoutParams(dLp);
                listInner.addView(dhikrTv);
            }
        }

        listScroll.addView(listInner);
        card.addView(listScroll);

        attachSubCardOverlay(card, "radio");
    }

    private void refreshMushafRecitersList(SharedPreferences prefs) {
        mushafReciterNames.clear();
        mushafReciterServers.clear();
        String favJson = prefs.getString("native_mushaf_fav_reciters_json", "");
        if (favJson != null && !favJson.trim().isEmpty()) {
            try {
                JSONArray arr = new JSONArray(favJson);
                for (int i = 0; i < arr.length(); i++) {
                    JSONObject obj = arr.optJSONObject(i);
                    if (obj == null) continue;
                    String name = obj.optString("name", "").trim();
                    String srv = obj.optString("server", "").trim();
                    if (name.isEmpty() || srv.isEmpty() || !srv.startsWith("http")) continue;
                    if (!srv.endsWith("/")) srv = srv + "/";
                    if (!mushafReciterServers.contains(srv)) {
                        mushafReciterNames.add("★ " + name);
                        mushafReciterServers.add(srv);
                    }
                }
            } catch (Exception ignored) {
            }
        }
        for (int i = 0; i < MUSHAF_CORE_RECITER_SERVERS.length; i++) {
            String srv = MUSHAF_CORE_RECITER_SERVERS[i];
            if (!mushafReciterServers.contains(srv)) {
                mushafReciterNames.add(MUSHAF_CORE_RECITER_NAMES[i]);
                mushafReciterServers.add(srv);
            }
        }
        if (mushafReciterServers.isEmpty()) {
            mushafReciterNames.add(MUSHAF_CORE_RECITER_NAMES[0]);
            mushafReciterServers.add(MUSHAF_CORE_RECITER_SERVERS[0]);
        }
        int savedIdx = prefs.getInt("native_mushaf_reciter_idx", 0);
        mushafReciterIdx = Math.abs(savedIdx) % mushafReciterServers.size();
    }

    private float getMushafFontSpFromPct() {
        return Math.round((19f * (mushafFontScalePct / 100f)) * 10f) / 10f;
    }

    private void rebuildMushafReciterChips() {
        if (mushafReciterStripView == null) return;
        mushafReciterStripView.removeAllViews();
        for (int i = 0; i < mushafReciterNames.size(); i++) {
            final int idx = i;
            boolean active = idx == mushafReciterIdx;
            TextView chip = new TextView(this);
            chip.setText(mushafReciterNames.get(idx));
            chip.setTextColor(Color.parseColor(active ? "#071E22" : "#E6F4EE"));
            chip.setTextSize(11f);
            chip.setTypeface(null, Typeface.BOLD);
            chip.setGravity(Gravity.CENTER);
            chip.setSingleLine(true);
            chip.setPadding(dp(10), dp(5), dp(10), dp(5));
            GradientDrawable cBg = new GradientDrawable();
            cBg.setCornerRadius(dp(9));
            cBg.setColor(Color.parseColor(active ? "#D4AF37" : "#22FFFFFF"));
            if (!active) {
                cBg.setStroke(dp(1), Color.parseColor("#44D4AF37"));
            }
            chip.setBackground(cBg);
            LinearLayout.LayoutParams cLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.WRAP_CONTENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
            );
            cLp.setMarginEnd(dp(5));
            chip.setLayoutParams(cLp);
            chip.setOnClickListener(v -> {
                mushafReciterIdx = idx;
                getPrefs().edit().putInt("native_mushaf_reciter_idx", mushafReciterIdx).commit();
                rebuildMushafReciterChips();
                if (mushafPlayBtnView != null) {
                    String activeName = mushafReciterNames.get(mushafReciterIdx).replace("★ ", "");
                    mushafPlayBtnView.setText(nativePlayerPlaying ? "❚❚ إيقاف — " + activeName : "▶ استماع — " + activeName);
                }
                if (nativePlayerPlaying) {
                    playCurrentNativeMushafSurah();
                }
            });
            mushafReciterStripView.addView(chip);
        }
    }

    /** Vector Canvas icon: Open Mushaf Book (opens full Mushaf page inside the app) */
    private View makeMushafBookIconBtn(Runnable onClick) {
        View v = new View(this) {
            private final Paint strokePaint = new Paint(Paint.ANTI_ALIAS_FLAG);
            private final Path bookPath = new Path();
            {
                strokePaint.setStyle(Paint.Style.STROKE);
                strokePaint.setStrokeCap(Paint.Cap.ROUND);
                strokePaint.setStrokeJoin(Paint.Join.ROUND);
                strokePaint.setColor(Color.parseColor("#F2D68A"));
            }
            @Override
            protected void onDraw(Canvas canvas) {
                super.onDraw(canvas);
                float w = getWidth();
                float h = getHeight();
                strokePaint.setStrokeWidth(Math.max(2f, w * 0.075f));
                float padX = w * 0.20f;
                float padY = h * 0.26f;
                float midX = w * 0.50f;
                float botY = h - padY;
                bookPath.reset();
                // Left open page
                bookPath.moveTo(midX, padY + h * 0.06f);
                bookPath.quadTo(w * 0.34f, padY, padX, padY + h * 0.04f);
                bookPath.lineTo(padX, botY - h * 0.04f);
                bookPath.quadTo(w * 0.34f, botY - h * 0.08f, midX, botY);
                // Right open page
                bookPath.moveTo(midX, padY + h * 0.06f);
                bookPath.quadTo(w * 0.66f, padY, w - padX, padY + h * 0.04f);
                bookPath.lineTo(w - padX, botY - h * 0.04f);
                bookPath.quadTo(w * 0.66f, botY - h * 0.08f, midX, botY);
                // Center spine
                bookPath.moveTo(midX, padY + h * 0.06f);
                bookPath.lineTo(midX, botY);
                canvas.drawPath(bookPath, strokePaint);
            }
        };
        GradientDrawable bg = new GradientDrawable();
        bg.setCornerRadius(dp(9));
        bg.setColor(Color.parseColor("#2E10B981"));
        bg.setStroke(dp(1), Color.parseColor("#66D4AF37"));
        v.setBackground(bg);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(dp(32), dp(32));
        lp.setMarginStart(dp(5));
        v.setLayoutParams(lp);
        v.setClickable(true);
        v.setContentDescription("فتح المصحف داخل التطبيق");
        v.setOnClickListener(view -> onClick.run());
        return v;
    }

    /** Vector Canvas icon: 2 outward arrows (Expand fullscreen) <-> 2 inward arrows (Shrink back) */
    private View makeExpandShrinkIconBtn(final boolean isExpanded, Runnable onClick) {
        View v = new View(this) {
            private final Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
            {
                p.setStyle(Paint.Style.STROKE);
                p.setStrokeCap(Paint.Cap.ROUND);
                p.setStrokeJoin(Paint.Join.ROUND);
                p.setColor(Color.parseColor("#071E22"));
            }
            @Override
            protected void onDraw(Canvas canvas) {
                super.onDraw(canvas);
                float w = getWidth();
                float h = getHeight();
                p.setStrokeWidth(Math.max(2.4f, w * 0.085f));
                float a = w * 0.24f;
                float b = w * 0.76f;
                float c1 = w * 0.43f;
                float c2 = w * 0.57f;
                float head = w * 0.16f;
                if (!isExpanded) {
                    // Outward Top-Right arrow (from center toward top-right corner)
                    canvas.drawLine(c2, c1, b, a, p);
                    canvas.drawLine(b, a, b - head, a, p);
                    canvas.drawLine(b, a, b, a + head, p);
                    // Outward Bottom-Left arrow (from center toward bottom-left corner)
                    canvas.drawLine(c1, c2, a, b, p);
                    canvas.drawLine(a, b, a + head, b, p);
                    canvas.drawLine(a, b, a, b - head, p);
                } else {
                    // Inward Top-Right arrow (from top-right corner pointing IN toward center)
                    canvas.drawLine(b, a, c2, c1, p);
                    canvas.drawLine(c2, c1, c2 + head, c1, p);
                    canvas.drawLine(c2, c1, c2, c1 - head, p);
                    // Inward Bottom-Left arrow (from bottom-left corner pointing IN toward center)
                    canvas.drawLine(a, b, c1, c2, p);
                    canvas.drawLine(c1, c2, c1 - head, c2, p);
                    canvas.drawLine(c1, c2, c1, c2 + head, p);
                }
            }
        };
        GradientDrawable bg = new GradientDrawable();
        bg.setCornerRadius(dp(9));
        bg.setColor(Color.parseColor("#D4AF37"));
        v.setBackground(bg);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(dp(32), dp(32));
        lp.setMarginStart(dp(5));
        v.setLayoutParams(lp);
        v.setClickable(true);
        v.setContentDescription(isExpanded ? "تصغير المصحف العائم" : "تكبير بملء الشاشة");
        v.setOnClickListener(view -> onClick.run());
        return v;
    }

    /** NATIVE FLOATING MUSHAF CARD — Emerald-Green Ornate Madinah Frame with Day/Night Toggle, Fullscreen Expand/Shrink, Pen 100% Font Zoom & Favorite Reciters! */
    private void openNativeMushafCard() {
        if (windowManager == null) return;
        closeSubCardOnly();

        SharedPreferences prefs = getPrefs();
        mushafSurahNum = Math.max(1, Math.min(114, prefs.getInt("native_mushaf_surah", mushafSurahNum)));
        mushafFontScalePct = Math.max(80, Math.min(160, prefs.getInt("native_mushaf_font_pct", mushafFontScalePct)));
        mushafNightMode = prefs.getBoolean("native_mushaf_night_mode", mushafNightMode);
        refreshMushafRecitersList(prefs);

        LinearLayout card = new LinearLayout(this);
        card.setOrientation(LinearLayout.VERTICAL);
        card.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        card.setPadding(dp(10), mushafExpanded ? dp(14) : dp(10), dp(10), dp(10));

        GradientDrawable cardBg = new GradientDrawable(
            GradientDrawable.Orientation.TOP_BOTTOM,
            mushafNightMode
                ? new int[]{ Color.parseColor("#FC0A261B"), Color.parseColor("#FC0D2F21"), Color.parseColor("#FC081C14") }
                : new int[]{ Color.parseColor("#FC1B7A50"), Color.parseColor("#FC14603E"), Color.parseColor("#FC114F34") }
        );
        cardBg.setCornerRadius(mushafExpanded ? 0 : dp(18));
        cardBg.setStroke(dp(2), Color.parseColor(mushafNightMode ? "#34A874" : "#8ADAB2"));
        card.setBackground(cardBg);
        card.setElevation(dp(16));

        // Top Bar (RTL): Surah Title | Day/Night Toggle | Open-Mushaf Book Icon | Expand/Shrink Arrows (NEXT TO X) | Close X
        LinearLayout topRow = new LinearLayout(this);
        topRow.setOrientation(LinearLayout.HORIZONTAL);
        topRow.setGravity(Gravity.CENTER_VERTICAL);

        mushafHeaderTitleView = new TextView(this);
        String cachedName = prefs.getString("native_mushaf_name_" + mushafSurahNum, "سورة رقم " + mushafSurahNum);
        mushafHeaderTitleView.setText(cachedName);
        mushafHeaderTitleView.setTextColor(Color.parseColor("#E8F8EE"));
        mushafHeaderTitleView.setTextSize(mushafExpanded ? 15f : 13f);
        mushafHeaderTitleView.setTypeface(null, Typeface.BOLD);
        mushafHeaderTitleView.setSingleLine(true);
        topRow.addView(mushafHeaderTitleView, new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));

        // Day / Night Reading Toggle Pill
        TextView dayNightBtn = new TextView(this);
        dayNightBtn.setText(mushafNightMode ? "☀ نهاري" : "☾ ليلي");
        dayNightBtn.setTextColor(Color.parseColor(mushafNightMode ? "#FDE68A" : "#E8F8EE"));
        dayNightBtn.setTextSize(10.5f);
        dayNightBtn.setTypeface(null, Typeface.BOLD);
        dayNightBtn.setGravity(Gravity.CENTER);
        dayNightBtn.setPadding(dp(7), dp(4), dp(7), dp(4));
        GradientDrawable dnBg = new GradientDrawable();
        dnBg.setCornerRadius(dp(9));
        dnBg.setColor(Color.parseColor(mushafNightMode ? "#33F59E0B" : "#2EFFFFFF"));
        dnBg.setStroke(dp(1), Color.parseColor(mushafNightMode ? "#99FDE68A" : "#80B8ECD0"));
        dayNightBtn.setBackground(dnBg);
        LinearLayout.LayoutParams dnLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.WRAP_CONTENT,
            dp(30)
        );
        dnLp.setMarginStart(dp(4));
        dayNightBtn.setLayoutParams(dnLp);
        dayNightBtn.setOnClickListener(v -> {
            mushafNightMode = !mushafNightMode;
            getPrefs().edit().putBoolean("native_mushaf_night_mode", mushafNightMode).commit();
            openNativeMushafCard();
        });
        topRow.addView(dayNightBtn);

        // Open full Mushaf page inside main app
        topRow.addView(makeMushafBookIconBtn(() -> {
            mushafExpanded = false;
            closeCapsuleAndMenu();
            launchAppAtRoute("/quran/mushaf");
        }));

        // Expand Fullscreen (2 outward arrows) <-> Shrink (2 inward arrows) — IMMEDIATELY NEXT TO X
        topRow.addView(makeExpandShrinkIconBtn(mushafExpanded, () -> {
            mushafExpanded = !mushafExpanded;
            openNativeMushafCard();
        }));

        // Close X
        topRow.addView(makeMiniBadgeBtn("✕", "#88E11D48", "#FFE4E6", () -> {
            mushafExpanded = false;
            closeSubCardOnly();
            scheduleCapsuleAutoClose();
        }));
        card.addView(topRow);

        // Toolbar Row 2: Surah Prev | Font Size Capsule [ − | ✎ 100% | + ] | Surah Next
        LinearLayout navRow = new LinearLayout(this);
        navRow.setOrientation(LinearLayout.HORIZONTAL);
        navRow.setGravity(Gravity.CENTER_VERTICAL);
        LinearLayout.LayoutParams navLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        navLp.topMargin = dp(6);
        navLp.bottomMargin = dp(6);
        navRow.setLayoutParams(navLp);

        navRow.addView(makeModeTabBtn("السابقة ▶", false, "#115336", "#FFFFFF", () -> {
            mushafSurahNum = mushafSurahNum <= 1 ? 114 : mushafSurahNum - 1;
            getPrefs().edit().putInt("native_mushaf_surah", mushafSurahNum).commit();
            loadSurahIntoNativeMushaf(mushafSurahNum);
            if (nativePlayingMushaf && nativePlayerPlaying) {
                playCurrentNativeMushafSurah();
            }
        }));

        // Unified Oval Pill Font Zoom Capsule: [ − | ✎ 100% | + ]
        LinearLayout fontCapsule = new LinearLayout(this);
        fontCapsule.setOrientation(LinearLayout.HORIZONTAL);
        fontCapsule.setGravity(Gravity.CENTER);
        fontCapsule.setLayoutDirection(View.LAYOUT_DIRECTION_LTR);
        GradientDrawable fcBg = new GradientDrawable();
        fcBg.setCornerRadius(dp(18));
        fcBg.setColor(Color.parseColor("#33082419"));
        fcBg.setStroke(dp(1), Color.parseColor("#88A7E3C3"));
        fontCapsule.setBackground(fcBg);
        fontCapsule.setPadding(dp(4), dp(2), dp(4), dp(2));
        LinearLayout.LayoutParams fcLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.WRAP_CONTENT,
            dp(32)
        );
        fcLp.setMarginStart(dp(4));
        fcLp.setMarginEnd(dp(4));
        fontCapsule.setLayoutParams(fcLp);

        TextView minusFontBtn = new TextView(this);
        minusFontBtn.setText("−");
        minusFontBtn.setTextColor(Color.parseColor("#C7F2DA"));
        minusFontBtn.setTextSize(15f);
        minusFontBtn.setTypeface(null, Typeface.BOLD);
        minusFontBtn.setGravity(Gravity.CENTER);
        minusFontBtn.setLayoutParams(new LinearLayout.LayoutParams(dp(26), dp(26)));
        minusFontBtn.setOnClickListener(v -> {
            mushafFontScalePct = Math.max(80, mushafFontScalePct - 10);
            getPrefs().edit().putInt("native_mushaf_font_pct", mushafFontScalePct).commit();
            if (mushafFontPctView != null) mushafFontPctView.setText("✎ " + mushafFontScalePct + "%");
            if (mushafBodyView != null) mushafBodyView.setTextSize(getMushafFontSpFromPct());
        });

        mushafFontPctView = new TextView(this);
        mushafFontPctView.setText("✎ " + mushafFontScalePct + "%");
        mushafFontPctView.setTextColor(Color.parseColor("#F2FAF5"));
        mushafFontPctView.setTextSize(11f);
        mushafFontPctView.setTypeface(null, Typeface.BOLD);
        mushafFontPctView.setGravity(Gravity.CENTER);
        mushafFontPctView.setPadding(dp(5), 0, dp(5), 0);
        mushafFontPctView.setOnClickListener(v -> {
            mushafFontScalePct = 100;
            getPrefs().edit().putInt("native_mushaf_font_pct", 100).commit();
            if (mushafFontPctView != null) mushafFontPctView.setText("✎ 100%");
            if (mushafBodyView != null) mushafBodyView.setTextSize(getMushafFontSpFromPct());
        });

        TextView plusFontBtn = new TextView(this);
        plusFontBtn.setText("+");
        plusFontBtn.setTextColor(Color.parseColor("#C7F2DA"));
        plusFontBtn.setTextSize(15f);
        plusFontBtn.setTypeface(null, Typeface.BOLD);
        plusFontBtn.setGravity(Gravity.CENTER);
        plusFontBtn.setLayoutParams(new LinearLayout.LayoutParams(dp(26), dp(26)));
        plusFontBtn.setOnClickListener(v -> {
            mushafFontScalePct = Math.min(160, mushafFontScalePct + 10);
            getPrefs().edit().putInt("native_mushaf_font_pct", mushafFontScalePct).commit();
            if (mushafFontPctView != null) mushafFontPctView.setText("✎ " + mushafFontScalePct + "%");
            if (mushafBodyView != null) mushafBodyView.setTextSize(getMushafFontSpFromPct());
        });

        fontCapsule.addView(minusFontBtn);
        fontCapsule.addView(mushafFontPctView);
        fontCapsule.addView(plusFontBtn);
        navRow.addView(fontCapsule);

        navRow.addView(makeModeTabBtn("◀ التالية", false, "#115336", "#FFFFFF", () -> {
            mushafSurahNum = mushafSurahNum >= 114 ? 1 : mushafSurahNum + 1;
            getPrefs().edit().putInt("native_mushaf_surah", mushafSurahNum).commit();
            loadSurahIntoNativeMushaf(mushafSurahNum);
            if (nativePlayingMushaf && nativePlayerPlaying) {
                playCurrentNativeMushafSurah();
            }
        }));
        card.addView(navRow);

        // EMERALD-GREEN ORNATE MADINAH ARABESQUE FILIGREE MUSHAF PAGE SHELL (1:1 matching in-app Floating Mushaf!)
        final boolean nightFrame = mushafNightMode;
        FrameLayout emeraldFrame = new FrameLayout(this) {
            private final Paint fillPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
            private final Paint strokePaint = new Paint(Paint.ANTI_ALIAS_FLAG);
            private final Paint diamondPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
            private final Paint pearlPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
            @Override
            protected void onDraw(Canvas canvas) {
                super.onDraw(canvas);
                float w = getWidth();
                float h = getHeight();
                fillPaint.setStyle(Paint.Style.FILL);
                fillPaint.setColor(Color.parseColor(nightFrame ? "#114A31" : "#1B7A50"));
                canvas.drawRoundRect(new RectF(0, 0, w, h), dp(10), dp(10), fillPaint);

                strokePaint.setStyle(Paint.Style.STROKE);
                strokePaint.setColor(Color.parseColor(nightFrame ? "#08291B" : "#0D442B"));
                strokePaint.setStrokeWidth(dp(2));
                canvas.drawRoundRect(new RectF(dp(1), dp(1), w - dp(1), h - dp(1)), dp(9), dp(9), strokePaint);

                // Repeating Emerald Madinah Arabesque Diamond Filigree Motifs along all 4 sides
                diamondPaint.setStyle(Paint.Style.STROKE);
                diamondPaint.setColor(Color.parseColor(nightFrame ? "#89DDB3" : "#D3F4E1"));
                diamondPaint.setStrokeWidth(Math.max(1.2f, dp(1)));
                pearlPaint.setStyle(Paint.Style.FILL);
                pearlPaint.setColor(Color.parseColor(nightFrame ? "#63C294" : "#EBF7F0"));
                float step = dp(14);
                float half = dp(4);
                float margin = dp(6);
                for (float x = step * 0.7f; x < w - step * 0.5f; x += step) {
                    drawDiamondMotif(canvas, x, margin, half, diamondPaint, pearlPaint);
                    drawDiamondMotif(canvas, x, h - margin, half, diamondPaint, pearlPaint);
                }
                for (float y = step * 0.7f; y < h - step * 0.5f; y += step) {
                    drawDiamondMotif(canvas, margin, y, half, diamondPaint, pearlPaint);
                    drawDiamondMotif(canvas, w - margin, y, half, diamondPaint, pearlPaint);
                }
            }
            private void drawDiamondMotif(Canvas c, float cx, float cy, float r, Paint sp, Paint pp) {
                Path p = new Path();
                p.moveTo(cx, cy - r);
                p.lineTo(cx + r, cy);
                p.lineTo(cx, cy + r);
                p.lineTo(cx - r, cy);
                p.close();
                c.drawPath(p, sp);
                c.drawCircle(cx, cy, Math.max(1.2f, r * 0.28f), pp);
            }
        };
        emeraldFrame.setWillNotDraw(false);
        emeraldFrame.setPadding(dp(12), dp(12), dp(12), dp(12));
        LinearLayout.LayoutParams efLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            mushafExpanded ? 0 : dp(228),
            mushafExpanded ? 1f : 0f
        );
        emeraldFrame.setLayoutParams(efLp);

        LinearLayout innerPageCol = new LinearLayout(this);
        innerPageCol.setOrientation(LinearLayout.VERTICAL);
        innerPageCol.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        GradientDrawable paperBg = new GradientDrawable();
        paperBg.setCornerRadius(dp(6));
        paperBg.setColor(Color.parseColor(mushafNightMode ? "#0D1E17" : "#F4F2EB"));
        paperBg.setStroke(dp(2), Color.parseColor(mushafNightMode ? "#34A874" : "#135739"));
        innerPageCol.setBackground(paperBg);
        innerPageCol.setLayoutParams(new FrameLayout.LayoutParams(
            FrameLayout.LayoutParams.MATCH_PARENT,
            FrameLayout.LayoutParams.MATCH_PARENT
        ));

        // Top Ornate Madinah Cartouche Header Strip inside paper (matching in-app Floating Mushaf!)
        mushafTopCartoucheView = new TextView(this);
        mushafTopCartoucheView.setText("۞  " + cachedName + "  •  المصحف الشريف  ۞");
        mushafTopCartoucheView.setTextColor(Color.parseColor(mushafNightMode ? "#8ADAB2" : "#115336"));
        mushafTopCartoucheView.setTextSize(10.5f);
        mushafTopCartoucheView.setTypeface(null, Typeface.BOLD);
        mushafTopCartoucheView.setGravity(Gravity.CENTER);
        mushafTopCartoucheView.setPadding(dp(8), dp(5), dp(8), dp(5));
        GradientDrawable topCartBg = new GradientDrawable();
        topCartBg.setColor(Color.parseColor(mushafNightMode ? "#1A34A874" : "#1A1B7A50"));
        mushafTopCartoucheView.setBackground(topCartBg);
        innerPageCol.addView(mushafTopCartoucheView, new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        ));

        mushafScrollView = new ScrollView(this);
        LinearLayout.LayoutParams scrollLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            0,
            1f
        );
        mushafScrollView.setLayoutParams(scrollLp);

        mushafBodyView = new TextView(this);
        mushafBodyView.setTextColor(Color.parseColor(mushafNightMode ? "#F2ECDD" : "#121814"));
        mushafBodyView.setTextSize(getMushafFontSpFromPct());
        mushafBodyView.setLineSpacing(dp(7), 1.25f);
        mushafBodyView.setPadding(dp(14), dp(10), dp(14), dp(12));
        mushafBodyView.setTextDirection(View.TEXT_DIRECTION_RTL);
        mushafBodyView.setText("جارٍ تحميل آيات السورة...");
        mushafScrollView.addView(mushafBodyView);
        innerPageCol.addView(mushafScrollView);

        // Bottom Madinah Emerald Number Cartouche Badge (also shows live Active Ayah while reciting!)
        mushafBottomCartoucheView = new TextView(this);
        mushafBottomCartoucheView.setText("﴿ سورة رقم " + mushafSurahNum + " ﴾");
        mushafBottomCartoucheView.setTextColor(Color.parseColor(mushafNightMode ? "#A7E3C3" : "#115336"));
        mushafBottomCartoucheView.setTextSize(10f);
        mushafBottomCartoucheView.setTypeface(null, Typeface.BOLD);
        mushafBottomCartoucheView.setGravity(Gravity.CENTER);
        mushafBottomCartoucheView.setPadding(dp(8), dp(3), dp(8), dp(4));
        innerPageCol.addView(mushafBottomCartoucheView, new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        ));

        emeraldFrame.addView(innerPageCol);
        card.addView(emeraldFrame);

        // Reciters Horizontal Picker Strip (User's Favorites ★ + 5 Permanent Core Reciters)
        HorizontalScrollView reciterScroller = new HorizontalScrollView(this);
        reciterScroller.setHorizontalScrollBarEnabled(false);
        reciterScroller.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        LinearLayout.LayoutParams rsLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        rsLp.topMargin = dp(7);
        reciterScroller.setLayoutParams(rsLp);

        mushafReciterStripView = new LinearLayout(this);
        mushafReciterStripView.setOrientation(LinearLayout.HORIZONTAL);
        mushafReciterStripView.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        mushafReciterStripView.setGravity(Gravity.CENTER_VERTICAL);
        reciterScroller.addView(mushafReciterStripView);
        rebuildMushafReciterChips();
        card.addView(reciterScroller);

        // Bottom Audio Bar: Play/Pause Current Surah + Continuous / Repeat Surah Toggle (1:1 parity with Web)
        LinearLayout audioRow = new LinearLayout(this);
        audioRow.setOrientation(LinearLayout.HORIZONTAL);
        audioRow.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        audioRow.setGravity(Gravity.CENTER_VERTICAL);
        LinearLayout.LayoutParams aLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        aLp.topMargin = dp(7);
        audioRow.setLayoutParams(aLp);

        mushafRepeatSurah = getPrefs().getBoolean("native_mushaf_repeat_surah", false);
        String activeReciterClean = mushafReciterNames.get(mushafReciterIdx).replace("★ ", "");
        mushafPlayBtnView = makeModeTabBtn(
            nativePlayerPlaying ? "❚❚ إيقاف — " + activeReciterClean : "▶ استماع — " + activeReciterClean,
            true,
            "#E8F8EE",
            "#0D442B",
            this::toggleNativeMushafAudio
        );
        audioRow.addView(mushafPlayBtnView);

        mushafRepeatBtnView = new TextView(this);
        mushafRepeatBtnView.setText(mushafRepeatSurah ? "🔂 تكرار" : "🔁 متواصل");
        mushafRepeatBtnView.setTextSize(11f);
        mushafRepeatBtnView.setTypeface(null, Typeface.BOLD);
        mushafRepeatBtnView.setGravity(Gravity.CENTER);
        mushafRepeatBtnView.setPadding(dp(10), dp(7), dp(10), dp(7));
        GradientDrawable repBg = new GradientDrawable();
        repBg.setCornerRadius(dp(9));
        repBg.setColor(Color.parseColor(mushafRepeatSurah ? "#D4AF37" : "#1CFFFFFF"));
        mushafRepeatBtnView.setBackground(repBg);
        mushafRepeatBtnView.setTextColor(Color.parseColor(mushafRepeatSurah ? "#071E22" : "#FDE68A"));
        LinearLayout.LayoutParams repLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.WRAP_CONTENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        repLp.setMarginStart(dp(5));
        mushafRepeatBtnView.setLayoutParams(repLp);
        mushafRepeatBtnView.setOnClickListener(v -> {
            mushafRepeatSurah = !mushafRepeatSurah;
            getPrefs().edit().putBoolean("native_mushaf_repeat_surah", mushafRepeatSurah).commit();
            vibrateLight();
            updateNativeRadioCardUi();
        });
        audioRow.addView(mushafRepeatBtnView);

        card.addView(audioRow);

        attachSubCardOverlay(card, "mushaf");
        loadSurahIntoNativeMushaf(mushafSurahNum);
    }

    private void toggleNativeMushafAudio() {
        if (nativePlayer != null && nativePlayerPlaying && nativePlayingMushaf) {
            try {
                nativePlayer.pause();
                nativePlayerPlaying = false;
            } catch (Exception ignored) {
            }
            mainHandler.removeCallbacks(mushafAyahTickRunnable);
            updateNativeRadioCardUi();
            return;
        }
        if (nativePlayer != null && !nativePlayerPreparing && nativePlayingMushaf) {
            try {
                nativePlayer.start();
                nativePlayerPlaying = true;
                updateNativeRadioCardUi();
                startNativeMushafAyahTicker();
                return;
            } catch (Exception ignored) {
            }
        }
        playCurrentNativeMushafSurah();
    }

    private void playCurrentNativeMushafSurah() {
        if (mushafReciterServers.isEmpty()) {
            refreshMushafRecitersList(getPrefs());
        }
        int count = mushafReciterServers.size();
        int idx = Math.abs(mushafReciterIdx) % count;
        String padded = String.format(java.util.Locale.US, "%03d", mushafSurahNum);
        String primary = mushafReciterServers.get(idx) + padded + ".mp3";
        String fallback = mushafReciterServers.get((idx + 1) % count) + padded + ".mp3";
        stopNativeAudio();
        nativePlayingMushaf = true;
        nativePlayerPreparing = true;
        updateNativeRadioCardUi();
        startNativePlayerWithFallback(primary, fallback);
    }

    private void parseMushafAyahRanges(String text) {
        mushafRawText = text != null ? text : "";
        mushafAyahRanges.clear();
        lastHighlightedMushafAyahIdx = -1;
        if (mushafRawText.isEmpty()) return;
        int len = mushafRawText.length();
        int start = 0;
        int seq = 0;
        int pos = 0;
        while (pos < len) {
            int openMarker = mushafRawText.indexOf("﴿", pos);
            if (openMarker < 0) break;
            int closeMarker = mushafRawText.indexOf("﴾", openMarker + 1);
            if (closeMarker < 0) break;
            seq++;
            int ayahNum = seq;
            try {
                String digits = mushafRawText.substring(openMarker + 1, closeMarker).trim();
                ayahNum = Integer.parseInt(digits);
            } catch (Exception ignored) {
            }
            int end = closeMarker + 1;
            while (start < end && Character.isWhitespace(mushafRawText.charAt(start))) {
                start++;
            }
            if (end > start) {
                mushafAyahRanges.add(new int[]{start, end, ayahNum});
            }
            pos = end;
            start = end;
        }
    }

    private void startNativeMushafAyahTicker() {
        mainHandler.removeCallbacks(mushafAyahTickRunnable);
        if (nativePlayingMushaf && nativePlayerPlaying && "mushaf".equals(activeSubCardKind)) {
            mainHandler.post(mushafAyahTickRunnable);
        }
    }

    private void updateNativeMushafAyahHighlight() {
        if (!nativePlayingMushaf || nativePlayer == null || mushafBodyView == null || mushafAyahRanges.isEmpty()) {
            return;
        }
        int dur = 0;
        int cur = 0;
        try {
            dur = nativePlayer.getDuration();
            cur = nativePlayer.getCurrentPosition();
        } catch (Exception ignored) {
            return;
        }
        if (dur <= 0) return;

        double ratio = Math.max(0.0, Math.min(0.9999, (double) cur / (double) dur));
        boolean hasBasmalah = mushafSurahNum != 1 && mushafSurahNum != 9;
        double basmalahWeight = hasBasmalah ? 36.0 : 0.0;
        double totalWeight = basmalahWeight;
        for (int[] r : mushafAyahRanges) {
            totalWeight += Math.max(12.0, (r[1] - r[0]) + 6.0);
        }
        if (totalWeight <= 0.0) return;

        int activeIdx = mushafAyahRanges.size() - 1;
        double cursor = basmalahWeight;
        for (int i = 0; i < mushafAyahRanges.size(); i++) {
            int[] r = mushafAyahRanges.get(i);
            cursor += Math.max(12.0, (r[1] - r[0]) + 6.0);
            if (ratio < (cursor / totalWeight)) {
                activeIdx = i;
                break;
            }
        }

        if (activeIdx == lastHighlightedMushafAyahIdx) return;
        lastHighlightedMushafAyahIdx = activeIdx;

        int[] range = mushafAyahRanges.get(activeIdx);
        int start = Math.max(0, Math.min(range[0], mushafRawText.length()));
        int end = Math.max(start, Math.min(range[1], mushafRawText.length()));
        int ayahNum = range[2];

        SpannableStringBuilder ssb = new SpannableStringBuilder(mushafRawText);
        int hlBg = Color.parseColor(mushafNightMode ? "#4DF5C542" : "#CCF8E7B2");
        int hlFg = Color.parseColor(mushafNightMode ? "#FFF8DC" : "#0B3322");
        ssb.setSpan(new BackgroundColorSpan(hlBg), start, end, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
        ssb.setSpan(new ForegroundColorSpan(hlFg), start, end, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
        ssb.setSpan(new StyleSpan(Typeface.BOLD), start, end, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
        mushafBodyView.setText(ssb);

        if (mushafBottomCartoucheView != null) {
            mushafBottomCartoucheView.setText("﴿ سورة رقم " + mushafSurahNum + "  •  الآية " + ayahNum + " 🔊 ﴾");
        }
        if (mushafScrollView != null && mushafBodyView.getLayout() != null) {
            try {
                int line = mushafBodyView.getLayout().getLineForOffset(start);
                int lineTop = mushafBodyView.getLayout().getLineTop(line);
                int targetY = Math.max(0, lineTop - dp(54));
                mushafScrollView.smoothScrollTo(0, targetY);
            } catch (Exception ignored) {
            }
        }
    }

    private void applyNativeMushafSurahText(int surahNum, String displayName, String versesText) {
        if (mushafHeaderTitleView != null) {
            mushafHeaderTitleView.setText(displayName);
        }
        if (mushafTopCartoucheView != null) {
            mushafTopCartoucheView.setText("۞  " + displayName + "  •  المصحف الشريف  ۞");
        }
        if (mushafBottomCartoucheView != null) {
            mushafBottomCartoucheView.setText("﴿ سورة رقم " + surahNum + " ﴾");
        }
        parseMushafAyahRanges(versesText);
        if (mushafBodyView != null) {
            mushafBodyView.setText(versesText);
        }
        if (mushafScrollView != null) {
            mushafScrollView.scrollTo(0, 0);
        }
        startNativeMushafAyahTicker();
    }

    private void loadSurahIntoNativeMushaf(final int surahNum) {
        SharedPreferences prefs = getPrefs();
        String cachedName = prefs.getString("native_mushaf_name_" + surahNum, "");
        String cachedText = prefs.getString("native_mushaf_text_" + surahNum, "");
        if (!cachedText.isEmpty()) {
            String title = !cachedName.isEmpty() ? cachedName : "سورة رقم " + surahNum;
            applyNativeMushafSurahText(surahNum, title, cachedText);
            return;
        }
        if (mushafHeaderTitleView != null) {
            mushafHeaderTitleView.setText("سورة رقم " + surahNum);
        }
        if (mushafTopCartoucheView != null) {
            mushafTopCartoucheView.setText("۞  سورة رقم " + surahNum + "  •  المصحف الشريف  ۞");
        }
        if (mushafBottomCartoucheView != null) {
            mushafBottomCartoucheView.setText("﴿ سورة رقم " + surahNum + " ﴾");
        }
        mushafRawText = "";
        mushafAyahRanges.clear();
        lastHighlightedMushafAyahIdx = -1;
        if (mushafBodyView != null) {
            mushafBodyView.setText("جارٍ تحميل آيات السورة وحفظها للقراءة بدون إنترنت...");
        }
        new Thread(() -> {
            HttpURLConnection conn = null;
            try {
                URL url = new URL("https://api.alquran.cloud/v1/surah/" + surahNum + "/quran-uthmani");
                conn = (HttpURLConnection) url.openConnection();
                conn.setConnectTimeout(7000);
                conn.setReadTimeout(9000);
                conn.setRequestMethod("GET");
                if (conn.getResponseCode() == 200) {
                    BufferedReader br = new BufferedReader(new InputStreamReader(conn.getInputStream(), "UTF-8"));
                    StringBuilder sb = new StringBuilder();
                    String line;
                    while ((line = br.readLine()) != null) sb.append(line);
                    br.close();

                    JSONObject root = new JSONObject(sb.toString());
                    JSONObject data = root.getJSONObject("data");
                    String surahName = data.optString("name", "سورة رقم " + surahNum);
                    JSONArray ayahs = data.getJSONArray("ayahs");
                    StringBuilder verses = new StringBuilder();
                    for (int i = 0; i < ayahs.length(); i++) {
                        JSONObject a = ayahs.getJSONObject(i);
                        String txt = a.optString("text", "").trim();
                        int num = a.optInt("numberInSurah", i + 1);
                        if (!txt.isEmpty()) {
                            verses.append(txt).append(" ﴿").append(num).append("﴾ ");
                        }
                    }
                    final String finalName = surahName;
                    final String finalVerses = verses.toString().trim();
                    if (!finalVerses.isEmpty()) {
                        getPrefs().edit()
                            .putString("native_mushaf_name_" + surahNum, finalName)
                            .putString("native_mushaf_text_" + surahNum, finalVerses)
                            .commit();
                        mainHandler.post(() -> {
                            if (mushafSurahNum == surahNum && "mushaf".equals(activeSubCardKind)) {
                                applyNativeMushafSurahText(surahNum, finalName, finalVerses);
                            }
                        });
                        return;
                    }
                }
            } catch (Exception ignored) {
            } finally {
                if (conn != null) conn.disconnect();
            }
            mainHandler.post(() -> {
                if (mushafSurahNum == surahNum && mushafBodyView != null) {
                    mushafBodyView.setText("تعذّر تحميل هذه السورة حالياً — تأكد من الاتصال بالإنترنت لمرة واحدة ثم تُحفظ تلقائياً.");
                }
            });
        }).start();
    }

    /** NATIVE DAILY FAITH & ALERTS CARD — Matches the Rose Bell sub-card inside the app! */
    private void openNativeAlertsCard() {
        if (windowManager == null) return;
        closeSubCardOnly();

        LinearLayout card = new LinearLayout(this);
        card.setOrientation(LinearLayout.VERTICAL);
        card.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        card.setPadding(dp(12), dp(12), dp(12), dp(12));

        GradientDrawable cardBg = new GradientDrawable();
        cardBg.setCornerRadius(dp(18));
        cardBg.setColor(Color.parseColor("#F70B2C2D"));
        cardBg.setStroke(dp(1), Color.parseColor("#D4AF37"));
        card.setBackground(cardBg);
        card.setElevation(dp(14));

        LinearLayout hdrRow = new LinearLayout(this);
        hdrRow.setOrientation(LinearLayout.HORIZONTAL);
        hdrRow.setGravity(Gravity.CENTER_VERTICAL);
        TextView header = new TextView(this);
        header.setText("الإشعارات ويومك الإيماني");
        header.setTextColor(Color.parseColor("#F2D68A"));
        header.setTextSize(13f);
        header.setTypeface(null, Typeface.BOLD);
        header.setPadding(dp(6), dp(2), dp(6), dp(8));
        hdrRow.addView(header, new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));
        hdrRow.addView(makeMiniBadgeBtn("✕", "#66F43F5E", "#FFE4E6", () -> {
            closeSubCardOnly();
            scheduleCapsuleAutoClose();
        }));
        card.addView(hdrRow);

        addMenuItem(card, "بطاقة يومك الإيماني والورد اليومي", "/__daily-faith");
        addMenuItem(card, "مواقيت الصلاة والأذان", "/adhkar/prayer");
        addMenuItem(card, "الإعدادات والأذونات", "/__permissions");

        TextView dhikrNowBtn = new TextView(this);
        dhikrNowBtn.setText("عرض ذكر هادئ على الشاشة الآن");
        dhikrNowBtn.setTextColor(Color.parseColor("#A7F3D0"));
        dhikrNowBtn.setTextSize(12.5f);
        dhikrNowBtn.setTypeface(null, Typeface.BOLD);
        dhikrNowBtn.setPadding(dp(12), dp(9), dp(12), dp(9));
        GradientDrawable dBg = new GradientDrawable();
        dBg.setCornerRadius(dp(10));
        dBg.setColor(Color.parseColor("#2410B981"));
        dhikrNowBtn.setBackground(dBg);
        dhikrNowBtn.setOnClickListener(v -> {
            closeCapsuleAndMenu();
            showGentleDhikrToast();
            wakeJewel(true);
        });
        card.addView(dhikrNowBtn);

        attachSubCardOverlay(card, "alerts");
    }

    private void attachSubCardOverlay(View card, String kind) {
        int overlayType = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
            ? WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY
            : WindowManager.LayoutParams.TYPE_PHONE;
        DisplayMetrics dm = getResources().getDisplayMetrics();
        boolean fullOverlay = ("mushaf".equals(kind) && mushafExpanded) || ("radio".equals(kind) && radioExpanded);
        int widthPx = fullOverlay
            ? WindowManager.LayoutParams.MATCH_PARENT
            : Math.min(dp(332), dm.widthPixels - dp(16));
        int heightPx = fullOverlay
            ? WindowManager.LayoutParams.MATCH_PARENT
            : WindowManager.LayoutParams.WRAP_CONTENT;

        // Clamp tall non-fullscreen cards (Tasbih / Alerts) inside 86% of screen height so the top NEVER clips!
        View rootToAttach = card;
        if (!fullOverlay && ("tasbih".equals(kind) || "alerts".equals(kind))) {
            final int maxOverlayH = (int) (dm.heightPixels * 0.86f);
            ScrollView clampedScroll = new ScrollView(this) {
                @Override
                protected void onMeasure(int widthMeasureSpec, int heightMeasureSpec) {
                    super.onMeasure(
                        widthMeasureSpec,
                        MeasureSpec.makeMeasureSpec(maxOverlayH, MeasureSpec.AT_MOST)
                    );
                }
            };
            clampedScroll.setVerticalScrollBarEnabled(false);
            clampedScroll.setOverScrollMode(View.OVER_SCROLL_NEVER);
            clampedScroll.addView(card, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.WRAP_CONTENT
            ));
            rootToAttach = clampedScroll;
        }

        WindowManager.LayoutParams lp = new WindowManager.LayoutParams(
            widthPx,
            heightPx,
            overlayType,
            WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL | WindowManager.LayoutParams.FLAG_WATCH_OUTSIDE_TOUCH,
            PixelFormat.TRANSLUCENT
        );
        lp.gravity = Gravity.CENTER;

        rootToAttach.setOnTouchListener((v, event) -> {
            if (event.getAction() == MotionEvent.ACTION_OUTSIDE) {
                lastOutsideCloseMs = SystemClock.uptimeMillis();
                mushafExpanded = false;
                radioExpanded = false;
                closeCapsuleAndMenu();
                wakeJewel(true);
                return true;
            }
            return false;
        });

        subCardRoot = rootToAttach;
        activeSubCardKind = kind;
        try {
            windowManager.addView(subCardRoot, lp);
        } catch (Exception ignored) {
            subCardRoot = null;
            activeSubCardKind = "";
        }
    }

    private TextView makeMiniBadgeBtn(String symbol, String bgHex, String textHex, Runnable onClick) {
        TextView btn = new TextView(this);
        btn.setText(symbol);
        btn.setTextColor(Color.parseColor(textHex));
        btn.setTextSize(13f);
        btn.setTypeface(null, Typeface.BOLD);
        btn.setGravity(Gravity.CENTER);
        btn.setClickable(true);
        GradientDrawable bg = new GradientDrawable();
        bg.setCornerRadius(dp(9));
        bg.setColor(Color.parseColor(bgHex));
        btn.setBackground(bg);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(dp(30), dp(30));
        lp.setMarginStart(dp(4));
        btn.setLayoutParams(lp);
        btn.setOnClickListener(v -> onClick.run());
        return btn;
    }

    private TextView makeDialCircleBtn(String symbol, int sizePx, String bgHex, String textHex, String strokeHex, Runnable onClick) {
        TextView btn = new TextView(this);
        btn.setText(symbol);
        btn.setTextColor(Color.parseColor(textHex));
        btn.setTextSize(sizePx > dp(36) ? 15f : 12f);
        btn.setTypeface(null, Typeface.BOLD);
        btn.setGravity(Gravity.CENTER);
        GradientDrawable bg = new GradientDrawable();
        bg.setShape(GradientDrawable.OVAL);
        bg.setColor(Color.parseColor(bgHex));
        if (strokeHex != null) bg.setStroke(dp(1), Color.parseColor(strokeHex));
        btn.setBackground(bg);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(sizePx, sizePx);
        lp.setMargins(dp(8), 0, dp(8), 0);
        btn.setLayoutParams(lp);
        btn.setOnClickListener(v -> onClick.run());
        return btn;
    }

    private TextView makeModeTabBtn(String label, boolean active, String activeBgHex, String activeTextHex, Runnable onClick) {
        TextView tv = new TextView(this);
        tv.setText(label);
        tv.setTextSize(11.5f);
        tv.setTypeface(null, Typeface.BOLD);
        tv.setGravity(Gravity.CENTER);
        tv.setPadding(dp(6), dp(7), dp(6), dp(7));
        GradientDrawable bg = new GradientDrawable();
        bg.setCornerRadius(dp(9));
        bg.setColor(Color.parseColor(active ? activeBgHex : "#1CFFFFFF"));
        tv.setBackground(bg);
        tv.setTextColor(Color.parseColor(active ? activeTextHex : "#FDE68A"));
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f);
        lp.setMargins(dp(3), 0, dp(3), 0);
        tv.setLayoutParams(lp);
        tv.setOnClickListener(v -> onClick.run());
        return tv;
    }

    private String[] getActiveAudioNames() {
        if (nativeAudioMode == 1) return RARE_NAMES;
        if (nativeAudioMode == 2) return ADHKAR_AUDIO_NAMES;
        if (!dynamicRadioNames.isEmpty()) {
            return dynamicRadioNames.toArray(new String[0]);
        }
        return RADIO_NAMES;
    }

    private String[] getActiveAudioUrls() {
        if (nativeAudioMode == 1) return RARE_URLS;
        if (nativeAudioMode == 2) return ADHKAR_AUDIO_URLS;
        if (!dynamicRadioUrls.isEmpty()) {
            return dynamicRadioUrls.toArray(new String[0]);
        }
        return RADIO_URLS;
    }

    private String getCurrentAudioTitle() {
        String[] names = getActiveAudioNames();
        return names[Math.abs(nativeAudioIndex) % names.length];
    }

    private String getCurrentAudioStatusLine() {
        if (nativePlayerPreparing) return "جارٍ التحميل والاتصال بالبث...";
        if (nativePlayerPlaying) {
            if (nativeAudioMode == 0) return "● بث مباشر — FM 98.2 MHz";
            if (nativeAudioMode == 1) return "● تلاوة نادرة تعمل بالخلفية";
            return "● الأذكار الصوتية تعمل بالخلفية";
        }
        if (nativeAudioMode == 0) return "FM 98.2 MHz — اضغط ▶ للتشغيل";
        if (nativeAudioMode == 1) return "تلاوات نادرة — اضغط ▶ للتشغيل";
        return "أذكار صوتية — اضغط ▶ للتشغيل";
    }

    private void switchNativeAudioMode(int mode) {
        mainHandler.removeCallbacks(audioAutoCollapseRunnable);
        nativeAudioMode = mode;
        nativeAudioIndex = 0;
        playCurrentNativeAudio();
        openNativeRadioCard();
    }

    private void stepNativeAudio(int delta) {
        mainHandler.removeCallbacks(audioAutoCollapseRunnable);
        String[] names = getActiveAudioNames();
        nativeAudioIndex = (nativeAudioIndex + delta + names.length) % names.length;
        playCurrentNativeAudio();
    }

    private void toggleNativeAudioPlayPause() {
        mainHandler.removeCallbacks(audioAutoCollapseRunnable);
        if (nativePlayer != null && nativePlayerPlaying) {
            try {
                nativePlayer.pause();
                nativePlayerPlaying = false;
            } catch (Exception ignored) {
            }
            updateNativeRadioCardUi();
            return;
        }
        if (nativePlayer != null && !nativePlayerPreparing) {
            try {
                nativePlayer.start();
                nativePlayerPlaying = true;
                updateNativeRadioCardUi();
                scheduleAudioAutoCollapse();
                return;
            } catch (Exception ignored) {
            }
        }
        playCurrentNativeAudio();
    }

    private void playCurrentNativeAudio() {
        mainHandler.removeCallbacks(audioAutoCollapseRunnable);
        stopNativeAudio();
        nativePlayingMushaf = false;
        String[] urls = getActiveAudioUrls();
        int idx = Math.abs(nativeAudioIndex) % urls.length;
        String url = urls[idx];
        String fallbackUrl = (nativeAudioMode == 0 && idx == 0)
            ? "https://backup.qurango.net/radio/mix"
            : null;
        startNativePlayerWithFallback(url, fallbackUrl);
    }

    private void startNativePlayerWithFallback(String url, String fallbackUrl) {
        nativePlayerPreparing = true;
        nativePlayerPlaying = false;
        getPrefs().edit().putBoolean("bg_service_enabled", true).commit();
        isBackgroundAudioActive = true;
        updateNativeRadioCardUi();

        try {
            MediaPlayer mp = new MediaPlayer();
            mp.setAudioAttributes(
                new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_MEDIA)
                    .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                    .build()
            );
            mp.setDataSource(url);
            mp.setOnPreparedListener(player -> {
                nativePlayerPreparing = false;
                nativePlayerPlaying = true;
                try {
                    player.start();
                } catch (Exception ignored) {
                }
                mainHandler.post(() -> {
                    updateNativeRadioCardUi();
                    startUnifiedQuietForeground();
                    if (nativePlayingMushaf) {
                        startNativeMushafAyahTicker();
                    } else {
                        if (nativeAudioMode == 1 || nativeAudioMode == 2) {
                            startNativeRadioSeekTicker();
                        }
                        // Automatically fold the Radio card & tuck the jewel after 2 seconds while audio keeps playing!
                        scheduleAudioAutoCollapse();
                    }
                });
            });
            mp.setOnCompletionListener(player -> {
                nativePlayerPlaying = false;
                mainHandler.removeCallbacks(mushafAyahTickRunnable);
                mainHandler.removeCallbacks(radioSeekTickRunnable);
                mainHandler.post(() -> {
                    if (nativePlayingMushaf) {
                        if (mushafRepeatSurah) {
                            // Repeat Surah Mode: replay the exact same Surah smoothly from the beginning!
                            try {
                                player.seekTo(0);
                                player.start();
                                nativePlayerPlaying = true;
                                lastHighlightedMushafAyahIdx = -1;
                                updateNativeRadioCardUi();
                                startNativeMushafAyahTicker();
                                return;
                            } catch (Exception ignored) {
                                playCurrentNativeMushafSurah();
                                return;
                            }
                        }
                        // Continuous Quran recitation: automatically advance to next Surah & sync Mushaf text!
                        mushafSurahNum = mushafSurahNum >= 114 ? 1 : mushafSurahNum + 1;
                        getPrefs().edit().putInt("native_mushaf_surah", mushafSurahNum).commit();
                        lastHighlightedMushafAyahIdx = -1;
                        if ("mushaf".equals(activeSubCardKind)) {
                            loadSurahIntoNativeMushaf(mushafSurahNum);
                        }
                        playCurrentNativeMushafSurah();
                        return;
                    }
                    if (nativeAudioMode == 1 || nativeAudioMode == 2) {
                        // Continuous Rare Recitations & Adhkar: automatically advance to next track!
                        String[] urls = getActiveAudioUrls();
                        if (urls.length > 0) {
                            nativeAudioIndex = (nativeAudioIndex + 1) % urls.length;
                            playCurrentNativeAudio();
                            return;
                        }
                    }
                    updateNativeRadioCardUi();
                    startUnifiedQuietForeground();
                });
            });
            mp.setOnErrorListener((player, what, extra) -> {
                if (fallbackUrl != null && !fallbackUrl.equals(url)) {
                    mainHandler.post(() -> {
                        boolean keepMushaf = nativePlayingMushaf;
                        stopNativeAudio();
                        nativePlayingMushaf = keepMushaf;
                        startNativePlayerWithFallback(fallbackUrl, null);
                    });
                    return true;
                }
                nativePlayerPreparing = false;
                nativePlayerPlaying = false;
                mainHandler.removeCallbacks(mushafAyahTickRunnable);
                mainHandler.removeCallbacks(radioSeekTickRunnable);
                mainHandler.post(() -> {
                    updateNativeRadioCardUi();
                    startUnifiedQuietForeground();
                });
                return true;
            });
            nativePlayer = mp;
            requestMediaAudioFocus();
            mp.prepareAsync();
        } catch (Exception ignored) {
            if (fallbackUrl != null && !fallbackUrl.equals(url)) {
                startNativePlayerWithFallback(fallbackUrl, null);
                return;
            }
            nativePlayerPreparing = false;
            nativePlayerPlaying = false;
            updateNativeRadioCardUi();
        }
    }

    private void stopNativeAudio() {
        mainHandler.removeCallbacks(mushafAyahTickRunnable);
        mainHandler.removeCallbacks(radioSeekTickRunnable);
        nativePlayerPreparing = false;
        nativePlayerPlaying = false;
        if (nativePlayer != null) {
            try {
                nativePlayer.stop();
            } catch (Exception ignored) {
            }
            try {
                nativePlayer.release();
            } catch (Exception ignored) {
            }
            nativePlayer = null;
        }
        if (!isBackgroundAudioActive) {
            abandonMediaAudioFocus();
        }
    }

    private void startNativeRadioSeekTicker() {
        mainHandler.removeCallbacks(radioSeekTickRunnable);
        updateNativeRadioSeekUi();
        if (!nativePlayingMushaf && nativePlayerPlaying && "radio".equals(activeSubCardKind) && (nativeAudioMode == 1 || nativeAudioMode == 2)) {
            mainHandler.postDelayed(radioSeekTickRunnable, 500L);
        }
    }

    private void updateNativeRadioSeekUi() {
        if (radioSeekBar == null || radioTimeView == null || radioUserSeeking) return;
        if (nativePlayer == null || nativePlayingMushaf) {
            radioSeekBar.setProgress(0);
            radioTimeView.setText("00:00 / 00:00");
            return;
        }
        try {
            int dur = nativePlayer.getDuration();
            int pos = nativePlayer.getCurrentPosition();
            if (dur > 0 && pos >= 0) {
                int progress = Math.max(0, Math.min(1000, (int) ((pos * 1000L) / dur)));
                radioSeekBar.setProgress(progress);
                radioTimeView.setText(formatDurationMs(pos) + " / " + formatDurationMs(dur));
            }
        } catch (Exception ignored) {
        }
    }

    private String formatDurationMs(int ms) {
        int totalSec = Math.max(0, ms / 1000);
        int mins = totalSec / 60;
        int secs = totalSec % 60;
        return String.format(java.util.Locale.US, "%02d:%02d", mins, secs);
    }

    private void updateNativeRadioCardUi() {
        if (radioTitleView != null) radioTitleView.setText(getCurrentAudioTitle());
        if (radioFreqView != null) radioFreqView.setText(getCurrentAudioStatusLine());
        if (radioPlayBtnView != null) radioPlayBtnView.setText((nativePlayerPlaying && !nativePlayingMushaf) ? "❚❚" : "▶");
        updateNativeRadioSeekUi();
        if (mushafPlayBtnView != null) {
            String activeRecName = (!mushafReciterNames.isEmpty() && mushafReciterIdx >= 0 && mushafReciterIdx < mushafReciterNames.size())
                ? mushafReciterNames.get(mushafReciterIdx).replace("★ ", "")
                : "القارئ";
            boolean mushafActive = nativePlayerPlaying && nativePlayingMushaf;
            boolean mushafPrep = nativePlayerPreparing && nativePlayingMushaf;
            mushafPlayBtnView.setText(mushafPrep ? "جارٍ التشغيل..." : (mushafActive ? "❚❚ إيقاف — " + activeRecName : "▶ استماع — " + activeRecName));
        }
        if (mushafRepeatBtnView != null) {
            mushafRepeatBtnView.setText(mushafRepeatSurah ? "🔂 تكرار" : "🔁 متواصل");
            GradientDrawable repBg = new GradientDrawable();
            repBg.setCornerRadius(dp(9));
            repBg.setColor(Color.parseColor(mushafRepeatSurah ? "#D4AF37" : "#1CFFFFFF"));
            mushafRepeatBtnView.setBackground(repBg);
            mushafRepeatBtnView.setTextColor(Color.parseColor(mushafRepeatSurah ? "#071E22" : "#FDE68A"));
        }
    }

    private View makeCapsuleButton(int iconType, String bgHex, String iconHex, String borderHex, Runnable onClick) {
        int btnPx = dp(33);
        FrameLayout btn = new FrameLayout(this);
        GradientDrawable bg = new GradientDrawable();
        bg.setShape(GradientDrawable.OVAL);
        bg.setColor(Color.parseColor(bgHex));
        if (borderHex != null) {
            bg.setStroke(dp(1), Color.parseColor(borderHex));
        }
        btn.setBackground(bg);

        CapsuleIconView iv = new CapsuleIconView(this, iconType, Color.parseColor(iconHex), dp(2));
        FrameLayout.LayoutParams ivLp = new FrameLayout.LayoutParams(dp(19), dp(19));
        ivLp.gravity = Gravity.CENTER;
        btn.addView(iv, ivLp);

        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(btnPx, btnPx);
        lp.setMargins(dp(2), 0, dp(2), 0);
        btn.setLayoutParams(lp);
        btn.setOnClickListener(v -> onClick.run());
        return btn;
    }

    private void openQuickMenu() {
        if (menuOpen || windowManager == null) return;

        LinearLayout card = new LinearLayout(this);
        card.setOrientation(LinearLayout.VERTICAL);
        card.setPadding(dp(12), dp(12), dp(12), dp(12));
        card.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);

        GradientDrawable cardBg = new GradientDrawable();
        cardBg.setCornerRadius(dp(18));
        cardBg.setColor(Color.parseColor("#F70B2C2D"));
        cardBg.setStroke(dp(1), Color.parseColor("#D4AF37"));
        card.setBackground(cardBg);
        card.setElevation(dp(14));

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
        addMenuItem(card, "يومك الإيماني والورد اليومي", "/__daily-faith");
        addMenuItem(card, "تحدي المليون", "/adhkar/tasbih#challenge");
        addMenuItem(card, "إعدادات الأذان وأذونات الجوهرة", "/__permissions");

        TextView hideBtn = new TextView(this);
        hideBtn.setText("إخفاء الجوهرة مؤقتاً");
        hideBtn.setTextColor(Color.parseColor("#FCA5A5"));
        hideBtn.setTextSize(12f);
        hideBtn.setTypeface(null, Typeface.BOLD);
        hideBtn.setPadding(dp(10), dp(10), dp(10), dp(6));
        hideBtn.setOnClickListener(v -> {
            closeCapsuleAndMenu();
            // Genuine TEMPORARY hide while KEEPING background service + overlay keep-alive 100% active!
            getPrefs().edit().putBoolean("bg_service_enabled", true).commit();
            isBackgroundAudioActive = true;
            ensureBgKeepAliveAnchor();
            temporarilyHiddenUntilNextOpen = true;
            syncForegroundVisibility(false);
        });
        card.addView(hideBtn);

        int overlayType = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
            ? WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY
            : WindowManager.LayoutParams.TYPE_PHONE;

        WindowManager.LayoutParams menuParams = new WindowManager.LayoutParams(
            dp(248),
            WindowManager.LayoutParams.WRAP_CONTENT,
            overlayType,
            WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL | WindowManager.LayoutParams.FLAG_WATCH_OUTSIDE_TOUCH,
            PixelFormat.TRANSLUCENT
        );
        menuParams.gravity = Gravity.CENTER;

        card.setOnTouchListener((v, event) -> {
            if (event.getAction() == MotionEvent.ACTION_OUTSIDE) {
                lastOutsideCloseMs = SystemClock.uptimeMillis();
                closeCapsuleAndMenu();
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
            menuRoot = null;
            menuOpen = false;
        }
    }

    private void addMenuItem(LinearLayout parent, String label, String route) {
        TextView tv = new TextView(this);
        tv.setText(label);
        tv.setTextColor(Color.parseColor("#FAF6EE"));
        tv.setTextSize(13f);
        tv.setTypeface(null, Typeface.BOLD);
        tv.setPadding(dp(12), dp(9), dp(12), dp(9));

        GradientDrawable itemBg = new GradientDrawable();
        itemBg.setCornerRadius(dp(10));
        itemBg.setColor(Color.parseColor("#18FFFFFF"));
        tv.setBackground(itemBg);

        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        lp.bottomMargin = dp(5);
        tv.setLayoutParams(lp);

        tv.setOnClickListener(v -> {
            closeCapsuleAndMenu();
            launchAppAtRoute(route);
        });
        parent.addView(tv);
    }

    private void launchAppAtRoute(String route) {
        getPrefs().edit().putString("pending_route", route).commit();

        Intent launch = new Intent(this, MainActivity.class);
        launch.putExtra("zahed_route", route);
        launch.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        startActivity(launch);
    }

    private void closeSubCardOnly() {
        mainHandler.removeCallbacks(audioAutoCollapseRunnable);
        mainHandler.removeCallbacks(mushafAyahTickRunnable);
        mainHandler.removeCallbacks(radioSeekTickRunnable);
        mainHandler.removeCallbacks(tasbihAutoAdvanceRunnable);
        mainHandler.removeCallbacks(hideTasbihPreviewRunnable);
        tasbihPickerOpen = false;
        tasbihPickerPanel = null;
        if (subCardRoot != null && windowManager != null) {
            try {
                windowManager.removeView(subCardRoot);
            } catch (Exception ignored) {
            }
        }
        subCardRoot = null;
        activeSubCardKind = "";
        radioTitleView = null;
        radioFreqView = null;
        radioPlayBtnView = null;
        radioSeekBar = null;
        radioTimeView = null;
        radioUserSeeking = false;
        mushafHeaderTitleView = null;
        mushafTopCartoucheView = null;
        mushafBottomCartoucheView = null;
        mushafScrollView = null;
        mushafBodyView = null;
        mushafFontPctView = null;
        mushafPlayBtnView = null;
        mushafRepeatBtnView = null;
        mushafReciterStripView = null;
        tasbihDhikrView = null;
        tasbihEnlargeBtn = null;
        tasbihPreviewCard = null;
        tasbihPreviewTitle = null;
        tasbihPreviewBody = null;
        lastNativePreviewKey = "";
        lastRenderedDhikrText = "";
        lastRenderedDhikrIdx = -1;
        tasbihCountView = null;
        tasbihTotalView = null;
        tasbihIconView = null;
        tasbihMainBtnView = null;
        tasbihEcgView = null;
        tasbihBeadsView = null;
        tasbihBeadSwatchesRow = null;
        tasbihModeHeartTab = null;
        tasbihModeBeadTab = null;
    }

    private void closeMenuOnly() {
        if (menuRoot != null && windowManager != null) {
            try {
                windowManager.removeView(menuRoot);
            } catch (Exception ignored) {
            }
        }
        menuRoot = null;
        menuOpen = false;
    }

    private void closeCapsuleAndMenu() {
        mainHandler.removeCallbacks(capsuleAutoCloseRunnable);
        mainHandler.removeCallbacks(audioAutoCollapseRunnable);
        closeSubCardOnly();
        closeMenuOnly();
        if (capsuleRoot != null && windowManager != null) {
            try {
                windowManager.removeView(capsuleRoot);
            } catch (Exception ignored) {
            }
        }
        capsuleRoot = null;
        capsuleOpen = false;
    }

    private void removeJewelOverlayViews() {
        mainHandler.removeCallbacks(idleDockRunnable);
        mainHandler.removeCallbacks(capsuleAutoCloseRunnable);
        mainHandler.removeCallbacks(audioAutoCollapseRunnable);
        mainHandler.removeCallbacks(gentleDhikrTickRunnable);
        mainHandler.removeCallbacks(hideDhikrRunnable);
        if (snapXAnimator != null) {
            try {
                snapXAnimator.cancel();
            } catch (Exception ignored) {
            }
            snapXAnimator = null;
        }
        if (ringAnimator != null) {
            try {
                ringAnimator.cancel();
            } catch (Exception ignored) {
            }
            ringAnimator = null;
        }
        closeCapsuleAndMenu();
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
        boolean shouldRevive = false;
        try {
            SharedPreferences prefs = getPrefs();
            boolean wantBg = prefs.getBoolean("bg_service_enabled", false);
            boolean wantJewel = prefs.getBoolean("floating_jewel_enabled", false)
                && !prefs.getBoolean("floating_jewel_user_disabled", false)
                && isExternalJewelAllowedByVisibility(prefs);
            shouldRevive = wantBg || wantJewel;
        } catch (Exception ignored) {
        }
        if (screenAndPowerReceiver != null) {
            try {
                unregisterReceiver(screenAndPowerReceiver);
            } catch (Exception ignored) {
            }
            screenAndPowerReceiver = null;
        }
        isRunning = false;
        isBackgroundAudioActive = false;
        isJewelOverlayActive = false;
        activeInstance = null;
        stopNativeAudio();
        abandonMediaAudioFocus();
        if (mediaSession != null) {
            try {
                mediaSession.setActive(false);
                mediaSession.release();
            } catch (Exception ignored) {
            }
            mediaSession = null;
        }
        removeJewelOverlayViews();
        removeBgKeepAliveAnchor();
        if (wakeLock != null && wakeLock.isHeld()) {
            try {
                wakeLock.release();
            } catch (Exception ignored) {
            }
        }
        if (wifiLock != null && wifiLock.isHeld()) {
            try {
                wifiLock.release();
            } catch (Exception ignored) {
            }
        }
        if (shouldRevive) {
            scheduleKeepAliveWatchdog(getApplicationContext(), 2500L);
            ZahedKeepAliveJobService.schedule(getApplicationContext());
        }
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    private void vibrateDoubleBeat() {
        try {
            Vibrator vib = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
            if (vib == null) return;
            long[] pattern = new long[]{ 0L, 22L, 65L, 34L };
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                vib.vibrate(VibrationEffect.createWaveform(pattern, -1));
            } else {
                vib.vibrate(pattern, -1);
            }
        } catch (Exception ignored) {
        }
    }

    private short[] cachedPureHeartbeatPcm;

    /**
     * Synthesizes once (cached in RAM) a pure, warm stethoscope-grade acoustic human heartbeat
     * ("lub-dub": S1 + S2) at 44.1kHz using proper phase integration, raised-cosine attack,
     * exponential decay, and 2-stage low-pass + DC-blocking filtering (zero clicks, zero clipping).
     */
    private short[] getOrBuildPureHeartbeatPcm() {
        if (cachedPureHeartbeatPcm != null) return cachedPureHeartbeatPcm;
        int sampleRate = 44100;
        int totalSamples = (int) (sampleRate * 0.44);
        double[] buf = new double[totalSamples];

        // S1 ("Lub"): 0.006s .. 0.146s, smooth downward pitch 74Hz -> 36Hz + subtle chest body 132Hz -> 60Hz
        // S2 ("Dub"): 0.184s .. 0.288s, tighter pitch 88Hz -> 46Hz + subtle valve body 150Hz -> 74Hz
        double s1Start = 0.006;
        double s1Dur = 0.138;
        double s2Start = 0.184;
        double s2Dur = 0.102;

        double phiS1 = 0.0;
        double phiS1Body = 0.0;
        double phiS2 = 0.0;
        double phiS2Body = 0.0;
        double dt = 1.0 / sampleRate;

        for (int i = 0; i < totalSamples; i++) {
            double t = i * dt;
            double v = 0.0;

            if (t >= s1Start && t < s1Start + s1Dur) {
                double u = t - s1Start;
                double frac = u / s1Dur;
                double fFund = 74.0 * Math.pow(36.0 / 74.0, frac);
                double fBody = 132.0 * Math.pow(60.0 / 132.0, Math.min(1.0, frac / 0.65));
                phiS1 += 2.0 * Math.PI * fFund * dt;
                phiS1Body += 2.0 * Math.PI * fBody * dt;

                double attack = u < 0.014 ? 0.5 * (1.0 - Math.cos(Math.PI * (u / 0.014))) : 1.0;
                double decay = Math.exp(-Math.max(0.0, u - 0.010) * 26.0);
                double tailFade = frac > 0.88 ? Math.max(0.0, (1.0 - frac) / 0.12) : 1.0;
                double env = attack * decay * tailFade;
                double bodyEnv = attack * Math.exp(-Math.max(0.0, u - 0.008) * 44.0) * tailFade;

                v += Math.sin(phiS1) * env * 0.90 + Math.sin(phiS1Body) * bodyEnv * 0.22;
            }

            if (t >= s2Start && t < s2Start + s2Dur) {
                double u = t - s2Start;
                double frac = u / s2Dur;
                double fFund = 88.0 * Math.pow(46.0 / 88.0, frac);
                double fBody = 150.0 * Math.pow(74.0 / 150.0, Math.min(1.0, frac / 0.65));
                phiS2 += 2.0 * Math.PI * fFund * dt;
                phiS2Body += 2.0 * Math.PI * fBody * dt;

                double attack = u < 0.011 ? 0.5 * (1.0 - Math.cos(Math.PI * (u / 0.011))) : 1.0;
                double decay = Math.exp(-Math.max(0.0, u - 0.008) * 34.0);
                double tailFade = frac > 0.85 ? Math.max(0.0, (1.0 - frac) / 0.15) : 1.0;
                double env = attack * decay * tailFade;
                double bodyEnv = attack * Math.exp(-Math.max(0.0, u - 0.006) * 54.0) * tailFade;

                v += Math.sin(phiS2) * env * 0.66 + Math.sin(phiS2Body) * bodyEnv * 0.14;
            }

            buf[i] = v;
        }

        // Gentle 2-stage low-pass (~175Hz) + DC-blocker (~28Hz) for silky stethoscope warmth
        double rcLp = 1.0 / (2.0 * Math.PI * 175.0);
        double alphaLp = dt / (rcLp + dt);
        double rcHp = 1.0 / (2.0 * Math.PI * 28.0);
        double alphaHp = rcHp / (rcHp + dt);

        double lp1 = 0.0;
        double lp2 = 0.0;
        double hpOut = 0.0;
        double prevIn = 0.0;
        short[] pcm = new short[totalSamples];

        for (int i = 0; i < totalSamples; i++) {
            double x = buf[i];
            hpOut = alphaHp * (hpOut + x - prevIn);
            prevIn = x;
            lp1 += alphaLp * (hpOut - lp1);
            lp2 += alphaLp * (lp1 - lp2);
            // Soft tanh headroom ceiling so phone speakers never distort or buzz
            double shaped = Math.tanh(lp2 * 1.35) * 0.72;
            pcm[i] = (short) Math.max(-32767, Math.min(32767, shaped * 32767.0));
        }

        cachedPureHeartbeatPcm = pcm;
        return pcm;
    }

    /** Pure Stethoscope-Grade Acoustic Lub-Dub Heartbeat player for Outside-App Native Tasbih */
    private void playNativeLubDubSound() {
        new Thread(() -> {
            AudioTrack track = null;
            try {
                int sampleRate = 44100;
                short[] pcm = getOrBuildPureHeartbeatPcm();
                track = new AudioTrack.Builder()
                    .setAudioAttributes(new AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_MEDIA)
                        .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                        .build())
                    .setAudioFormat(new AudioFormat.Builder()
                        .setEncoding(AudioFormat.ENCODING_PCM_16BIT)
                        .setSampleRate(sampleRate)
                        .setChannelMask(AudioFormat.CHANNEL_OUT_MONO)
                        .build())
                    .setTransferMode(AudioTrack.MODE_STATIC)
                    .setBufferSizeInBytes(pcm.length * 2)
                    .build();
                track.write(pcm, 0, pcm.length);
                track.play();
                Thread.sleep(470L);
            } catch (Exception ignored) {
            } finally {
                if (track != null) {
                    try {
                        track.stop();
                        track.release();
                    } catch (Exception ignored) {
                    }
                }
            }
        }).start();
    }

    /** Crisp Wooden/Gemstone Misbaha Bead Clack PCM synthesizer for Outside-App Native Tasbih */
    private void playNativeBeadClickSound() {
        new Thread(() -> {
            AudioTrack track = null;
            try {
                int sampleRate = 22050;
                int totalSamples = (int) (sampleRate * 0.065);
                short[] pcm = new short[totalSamples];
                for (int i = 0; i < totalSamples; i++) {
                    double t = i / (double) sampleRate;
                    double env = Math.exp(-t * 95.0);
                    double s1 = Math.sin(2.0 * Math.PI * 1180.0 * t);
                    double s2 = Math.sin(2.0 * Math.PI * 2340.0 * t) * 0.45;
                    double v = (s1 + s2) * env * 0.72;
                    pcm[i] = (short) Math.max(-32767, Math.min(32767, v * 28000.0));
                }
                track = new AudioTrack.Builder()
                    .setAudioAttributes(new AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_MEDIA)
                        .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                        .build())
                    .setAudioFormat(new AudioFormat.Builder()
                        .setEncoding(AudioFormat.ENCODING_PCM_16BIT)
                        .setSampleRate(sampleRate)
                        .setChannelMask(AudioFormat.CHANNEL_OUT_MONO)
                        .build())
                    .setTransferMode(AudioTrack.MODE_STATIC)
                    .setBufferSizeInBytes(pcm.length * 2)
                    .build();
                track.write(pcm, 0, pcm.length);
                track.play();
                Thread.sleep(90L);
            } catch (Exception ignored) {
            } finally {
                if (track != null) {
                    try {
                        track.stop();
                        track.release();
                    } catch (Exception ignored) {
                    }
                }
            }
        }).start();
    }

    /** Frame-by-Frame Rolling Phosphor ECG Heartbeat Monitor Canvas View (1:1 Parity with Web Floating Jewel Heart Mode) */
    private class NativeEcgMonitorView extends View {
        private static final int TOTAL_POINTS = 216;
        private static final int ERASE_GAP = 14;
        private static final float SAMPLES_PER_SEC = 80f;
        private final float[] pqrsComplex = new float[]{
            0.0f, 0.04f, 0.11f, 0.16f, 0.17f, 0.13f, 0.06f, 0.01f,
            0.0f, 0.0f, 0.0f,
            -0.14f, 0.28f, 0.88f, 1.0f, 0.42f, -0.34f, -0.22f, -0.05f,
            0.0f, 0.0f, 0.0f, 0.02f,
            0.08f, 0.17f, 0.25f, 0.28f, 0.26f, 0.20f, 0.12f, 0.05f, 0.01f, 0.0f
        };

        private final Paint bgPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint borderPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint gridPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint baselinePaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint tracePaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint haloPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint dotPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint textPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint subPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint barBgPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint barFillPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Path bandPath = new Path();

        private final float[] samples = new float[TOTAL_POINTS];
        private final float[] beatQueue = new float[128];
        private int qHead = 0;
        private int qSize = 0;
        private int headIdx = 0;
        private float sampleAccum = 0f;
        private float beatGlow = 0f;
        private long lastFrameNs = 0L;
        private boolean sweepRunning = false;
        private int countVal = 0;
        private int targetVal = 33;
        private boolean challengeMode = false;

        private final Runnable sweepFrameRunnable = new Runnable() {
            @Override
            public void run() {
                if (!sweepRunning || !isAttachedToWindow() || getVisibility() != View.VISIBLE) {
                    sweepRunning = false;
                    return;
                }
                long nowNs = System.nanoTime();
                float dt = lastFrameNs == 0L ? 0.016f : (nowNs - lastFrameNs) / 1_000_000_000f;
                lastFrameNs = nowNs;
                if (dt > 0.05f) dt = 0.05f;
                if (dt < 0.001f) dt = 0.001f;

                sampleAccum += dt * SAMPLES_PER_SEC;
                while (sampleAccum >= 1f) {
                    sampleAccum -= 1f;
                    headIdx = (headIdx + 1) % TOTAL_POINTS;
                    float nextVal = 0f;
                    if (qSize > 0) {
                        nextVal = beatQueue[qHead];
                        qHead = (qHead + 1) % beatQueue.length;
                        qSize--;
                    }
                    samples[headIdx] = nextVal;
                }
                if (beatGlow > 0f) {
                    beatGlow = Math.max(0f, beatGlow - dt * 2.1f);
                }
                invalidate();
                postOnAnimation(this);
            }
        };

        NativeEcgMonitorView(Context ctx) {
            super(ctx);
            bgPaint.setColor(Color.parseColor("#03120E"));
            borderPaint.setStyle(Paint.Style.STROKE);
            borderPaint.setStrokeWidth(dp(1.5f));
            borderPaint.setColor(Color.parseColor("#88D4AF37"));
            gridPaint.setColor(Color.parseColor("#2110B981"));
            gridPaint.setStrokeWidth(1f);
            baselinePaint.setColor(Color.parseColor("#2E34D399"));
            baselinePaint.setStrokeWidth(1f);
            tracePaint.setStyle(Paint.Style.STROKE);
            tracePaint.setStrokeCap(Paint.Cap.ROUND);
            tracePaint.setStrokeJoin(Paint.Join.ROUND);
            dotPaint.setColor(Color.parseColor("#FFFFFF"));
            textPaint.setColor(Color.parseColor("#FAF6EE"));
            textPaint.setTextSize(dp(16));
            textPaint.setTypeface(Typeface.create(Typeface.MONOSPACE, Typeface.BOLD));
            textPaint.setTextAlign(Paint.Align.CENTER);
            subPaint.setColor(Color.parseColor("#D9CEB8"));
            subPaint.setTextSize(dp(10.5f));
            subPaint.setTypeface(Typeface.create(Typeface.DEFAULT, Typeface.BOLD));
            subPaint.setTextAlign(Paint.Align.CENTER);
            barBgPaint.setColor(Color.parseColor("#24FFFFFF"));
            barFillPaint.setColor(Color.parseColor("#D4AF37"));
        }

        void startSweepLoop() {
            if (sweepRunning) return;
            sweepRunning = true;
            lastFrameNs = System.nanoTime();
            postOnAnimation(sweepFrameRunnable);
        }

        void stopSweepLoop() {
            sweepRunning = false;
            removeCallbacks(sweepFrameRunnable);
        }

        @Override
        protected void onAttachedToWindow() {
            super.onAttachedToWindow();
            if (getVisibility() == View.VISIBLE) {
                startSweepLoop();
            }
        }

        @Override
        protected void onDetachedFromWindow() {
            stopSweepLoop();
            super.onDetachedFromWindow();
        }

        void setCountState(int c, int target) {
            setCountState(c, target, false);
        }

        void setCountState(int c, int target, boolean isChallenge) {
            this.countVal = c;
            this.challengeMode = isChallenge;
            this.targetVal = isChallenge ? Math.max(1, target) : (target >= 100 ? 100 : 33);
            invalidate();
        }

        void triggerBeat(int c, int target) {
            triggerBeat(c, target, false);
        }

        void triggerBeat(int c, int target, boolean isChallenge) {
            this.countVal = c;
            this.challengeMode = isChallenge;
            this.targetVal = isChallenge ? Math.max(1, target) : (target >= 100 ? 100 : 33);
            beatGlow = 1f;
            if (qSize > 48) {
                qSize = 12;
            }
            for (int i = 0; i < pqrsComplex.length && qSize < beatQueue.length; i++) {
                int writePos = (qHead + qSize) % beatQueue.length;
                beatQueue[writePos] = pqrsComplex[i];
                qSize++;
            }
            if (!sweepRunning && getVisibility() == View.VISIBLE) {
                startSweepLoop();
            }
            invalidate();
        }

        @Override
        protected void onDraw(Canvas canvas) {
            float w = getWidth();
            float h = getHeight();
            RectF box = new RectF(dp(1), dp(1), w - dp(1), h - dp(1));
            canvas.drawRoundRect(box, dp(16), dp(16), bgPaint);
            canvas.drawRoundRect(box, dp(16), dp(16), borderPaint);

            // Clinical ECG emerald grid
            float step = dp(14);
            for (float gx = step; gx < w; gx += step) {
                canvas.drawLine(gx, dp(4), gx, h - dp(4), gridPaint);
            }
            for (float gy = step; gy < h; gy += step) {
                canvas.drawLine(dp(4), gy, w - dp(4), gy, gridPaint);
            }

            float x0 = dp(10);
            float usableW = Math.max(1f, w - dp(20));
            float midY = h * 0.40f;
            float ampPx = h * 0.27f;

            // Subtle baseline
            canvas.drawLine(x0, midY, x0 + usableW, midY, baselinePaint);

            int baseRgb = countVal >= targetVal
                ? 0x00FDE68A
                : (beatGlow > 0.25f ? 0x00FB7185 : 0x0034D399);

            int visibleCount = TOTAL_POINTS - ERASE_GAP;
            float stepX = usableW / (TOTAL_POINTS - 1);
            int bands = 8;

            for (int b = 0; b < bands; b++) {
                int ageStart = (b * visibleCount) / bands;
                int ageEnd = ((b + 1) * visibleCount) / bands;
                float freshness = 1f - (b / (float) bands);
                int alpha = Math.round((0.18f + freshness * 0.82f) * 255f);
                tracePaint.setColor((alpha << 24) | baseRgb);
                tracePaint.setStrokeWidth(dp(1.4f + freshness * 1.0f));

                bandPath.reset();
                boolean started = false;
                int prevIdx = -1;
                for (int age = ageStart; age <= ageEnd; age++) {
                    int idx = (headIdx - age + TOTAL_POINTS) % TOTAL_POINTS;
                    float x = x0 + idx * stepX;
                    float y = midY - samples[idx] * ampPx;
                    if (!started || (prevIdx != -1 && Math.abs(idx - prevIdx) > 1)) {
                        bandPath.moveTo(x, y);
                        started = true;
                    } else {
                        bandPath.lineTo(x, y);
                    }
                    prevIdx = idx;
                }
                canvas.drawPath(bandPath, tracePaint);
            }

            // Glowing leading phosphor head dot
            float headX = x0 + headIdx * stepX;
            float headY = midY - samples[headIdx] * ampPx;
            float glowR = dp(5f + beatGlow * 3.5f);
            haloPaint.setColor((0x66 << 24) | baseRgb);
            canvas.drawCircle(headX, headY, glowR, haloPaint);
            canvas.drawCircle(headX, headY, dp(2.3f), dotPaint);

            // Live Count + Prompt + Progress Bar
            if (challengeMode) {
                int starRemainder = 1000 - (countVal % 1000);
                canvas.drawText("♥  " + countVal, w * 0.5f, h * 0.77f, textPaint);
                canvas.drawText("باقي " + starRemainder + " للنجمة", w * 0.5f, h * 0.89f, subPaint);
            } else {
                canvas.drawText("♥  " + countVal + " / " + targetVal, w * 0.5f, h * 0.77f, textPaint);
                canvas.drawText(countVal >= targetVal ? "تمّت ✓" : "اضغط للتسبيح", w * 0.5f, h * 0.89f, subPaint);
            }

            float barMargin = dp(20);
            float barY = h - dp(8);
            float barW = w - barMargin * 2f;
            float fillRatio = challengeMode
                ? (countVal >= targetVal ? 1f : ((countVal % 1000) / 1000f))
                : Math.min(1f, countVal / (float) Math.max(1, targetVal));
            canvas.drawRoundRect(new RectF(barMargin, barY, barMargin + barW, barY + dp(4)), dp(2), dp(2), barBgPaint);
            canvas.drawRoundRect(new RectF(barMargin, barY, barMargin + barW * fillRatio, barY + dp(4)), dp(2), dp(2), barFillPaint);
        }
    }

    /** Circular 33-Bead Fixed-Position Misbaha Ring View (1:1 Parity with Web Floating Jewel Beads Mode — 6 unified materials) */
    private class NativeBeadsArcView extends View {
        private final Paint bgPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint borderPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint cordPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint innerDiscPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint innerBorderPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint beadPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint beadStrokePaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint haloPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint specPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint textPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private final Paint subPaint = new Paint(Paint.ANTI_ALIAS_FLAG);
        private int countVal = 0;
        private int targetVal = 33;
        private int styleIdx = 0;
        private boolean challengeMode = false;

        NativeBeadsArcView(Context ctx) {
            super(ctx);
            bgPaint.setColor(Color.parseColor("#061E19"));
            borderPaint.setStyle(Paint.Style.STROKE);
            borderPaint.setStrokeWidth(dp(1.5f));
            borderPaint.setColor(Color.parseColor("#88D4AF37"));
            cordPaint.setStyle(Paint.Style.STROKE);
            cordPaint.setStrokeWidth(dp(2.0f));
            cordPaint.setColor(Color.parseColor("#96D4AF37"));
            innerDiscPaint.setColor(Color.parseColor("#8C041611"));
            innerBorderPaint.setStyle(Paint.Style.STROKE);
            innerBorderPaint.setStrokeWidth(dp(1.0f));
            innerBorderPaint.setColor(Color.parseColor("#47D4AF37"));
            beadStrokePaint.setStyle(Paint.Style.STROKE);
            haloPaint.setStyle(Paint.Style.STROKE);
            haloPaint.setStrokeWidth(dp(1.4f));
            haloPaint.setColor(Color.parseColor("#D9FDE68A"));
            specPaint.setColor(Color.parseColor("#A8FFFFFF"));
            textPaint.setColor(Color.parseColor("#FAF6EE"));
            textPaint.setTextSize(dp(20));
            textPaint.setTypeface(Typeface.create(Typeface.MONOSPACE, Typeface.BOLD));
            textPaint.setTextAlign(Paint.Align.CENTER);
            subPaint.setColor(Color.parseColor("#FDE68A"));
            subPaint.setTextSize(dp(10.5f));
            subPaint.setTypeface(Typeface.create(Typeface.DEFAULT, Typeface.BOLD));
            subPaint.setTextAlign(Paint.Align.CENTER);
        }

        void setBeadState(int c, int target, int sIdx) {
            setBeadState(c, target, sIdx, false);
        }

        void setBeadState(int c, int target, int sIdx, boolean isChallenge) {
            this.countVal = c;
            this.challengeMode = isChallenge;
            this.targetVal = isChallenge ? Math.max(1, target) : (target >= 100 ? 100 : 33);
            this.styleIdx = Math.abs(sIdx) % 6;
            invalidate();
        }

        void advanceBead(int c, int target, int sIdx) {
            advanceBead(c, target, sIdx, false);
        }

        void advanceBead(int c, int target, int sIdx, boolean isChallenge) {
            this.countVal = c;
            this.challengeMode = isChallenge;
            this.targetVal = isChallenge ? Math.max(1, target) : (target >= 100 ? 100 : 33);
            this.styleIdx = Math.abs(sIdx) % 6;
            invalidate();
        }

        @Override
        protected void onDraw(Canvas canvas) {
            float w = getWidth();
            float h = getHeight();
            RectF box = new RectF(dp(1), dp(1), w - dp(1), h - dp(1));
            canvas.drawRoundRect(box, dp(16), dp(16), bgPaint);
            canvas.drawRoundRect(box, dp(16), dp(16), borderPaint);

            float cx = w * 0.5f;
            float cy = h * 0.5f;
            float ringR = Math.min(w, h) * 0.395f;

            // Circular golden silk thread
            canvas.drawCircle(cx, cy, ringR, cordPaint);

            // Subtle golden Imam clasp accent at 12 o'clock
            beadPaint.setShader(null);
            beadPaint.setColor(Color.parseColor("#FACC15"));
            canvas.drawCircle(cx, cy - ringR - dp(6.5f), dp(2.8f), beadPaint);

            // 6 Canonical Bead Materials (0=Emerald, 1=Amber, 2=Ruby, 3=Sapphire, 4=Oud, 5=Amethyst)
            String[] lightCols = new String[]{ "#6EE7B7", "#FDE68A", "#FDA4AF", "#93C5FD", "#D6B28C", "#D8B4FE" };
            String[] midCols   = new String[]{ "#059669", "#D97706", "#BE123C", "#1D4ED8", "#7C4A22", "#7E22CE" };
            String[] darkCols  = new String[]{ "#022C22", "#78350F", "#4C0519", "#172554", "#2E180A", "#3B0764" };
            int safeIdx = Math.abs(styleIdx) % 6;
            int activeLight = Color.parseColor(lightCols[safeIdx]);
            int activeMid   = Color.parseColor(midCols[safeIdx]);
            int activeDark  = Color.parseColor(darkCols[safeIdx]);

            // Off-white / ivory pearl gradient for uncounted beads
            int offLight = Color.parseColor("#FFFDF7");
            int offMid   = Color.parseColor("#E6DEC9");
            int offDark  = Color.parseColor("#A9A08B");

            int totalBeads = 33;
            int filledBeads = countVal <= 0
                ? 0
                : (challengeMode
                    ? (((countVal - 1) % totalBeads) + 1)
                    : (countVal >= targetVal ? totalBeads : (((countVal - 1) % totalBeads) + 1)));
            float baseBeadR = Math.max(dp(4.6f), (float) ((2.0 * Math.PI * ringR) / totalBeads) * 0.37f);

            for (int i = 0; i < totalBeads; i++) {
                double angle = -Math.PI / 2.0 + ((i + 0.5) / (double) totalBeads) * (Math.PI * 2.0);
                float bx = cx + (float) (ringR * Math.cos(angle));
                float by = cy + (float) (ringR * Math.sin(angle));

                boolean isCounted = i < filledBeads;
                boolean isLatest = filledBeads > 0 && i == filledBeads - 1;
                float r = isLatest ? baseBeadR * 1.2f : baseBeadR;

                if (isLatest) {
                    canvas.drawCircle(bx, by, r + dp(2.2f), haloPaint);
                }

                RadialGradient grad = new RadialGradient(
                    bx - r * 0.30f,
                    by - r * 0.30f,
                    r * 1.30f,
                    isCounted
                        ? new int[]{ activeLight, activeMid, activeDark }
                        : new int[]{ offLight, offMid, offDark },
                    new float[]{ 0f, 0.52f, 1f },
                    Shader.TileMode.CLAMP
                );
                beadPaint.setShader(grad);
                canvas.drawCircle(bx, by, r, beadPaint);

                beadStrokePaint.setStrokeWidth(dp(isLatest ? 1.4f : 0.8f));
                beadStrokePaint.setColor(Color.parseColor(
                    isLatest ? "#FDE68A" : (isCounted ? "#A6D4AF37" : "#73FFFDF5")
                ));
                canvas.drawCircle(bx, by, r, beadStrokePaint);
                canvas.drawCircle(bx - r * 0.28f, by - r * 0.28f, r * 0.24f, specPaint);
            }

            // Inner medallion + live counter (Wird or Challenge)
            float innerR = ringR * 0.65f;
            canvas.drawCircle(cx, cy, innerR, innerDiscPaint);
            canvas.drawCircle(cx, cy, innerR, innerBorderPaint);
            if (challengeMode) {
                int starRemainder = 1000 - (countVal % 1000);
                textPaint.setTextSize(dp(countVal >= 100000 ? 15 : (countVal >= 10000 ? 17 : 20)));
                subPaint.setTextSize(dp(9.5f));
                canvas.drawText(String.valueOf(countVal), cx, cy + dp(2), textPaint);
                canvas.drawText("باقي " + starRemainder + " للنجمة", cx, cy + dp(20), subPaint);
            } else {
                textPaint.setTextSize(dp(targetVal >= 100 ? 17 : 20));
                subPaint.setTextSize(dp(10.5f));
                canvas.drawText(countVal + " / " + targetVal, cx, cy + dp(2), textPaint);
                canvas.drawText(
                    countVal >= targetVal ? "تمّت ✓" : "اضغط للتسبيح",
                    cx,
                    cy + dp(20),
                    subPaint
                );
            }
        }
    }

    private void createChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm == null) return;
            NotificationChannel ch = new NotificationChannel(
                CHANNEL_ID,
                "خدمة الزاهد بالخلفية والصوتيات",
                NotificationManager.IMPORTANCE_DEFAULT
            );
            ch.setDescription("إشعار صامت يضمن استمرار القرآن والأذان وجوهرة الزاهد على شاشة القفل وفي الخلفية");
            ch.setShowBadge(false);
            ch.setSound(null, null);
            ch.enableVibration(false);
            ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            nm.createNotificationChannel(ch);
        }
    }
}
`;

  // 2. ZahedBootReceiver.java — Restores the single unified service cleanly after reboot, Doze watchdog, or task removal!
  const bootReceiverJava = `package com.alzahid.encyclopedia;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;

public class ZahedBootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        if (intent == null || intent.getAction() == null) return;
        String action = intent.getAction();
        if (ZahedBackgroundAudioService.ACTION_GENTLE_DHIKR_TICK.equals(action)) {
            Intent svc = new Intent(context, ZahedBackgroundAudioService.class);
            svc.setAction(ZahedBackgroundAudioService.ACTION_GENTLE_DHIKR_TICK);
            try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    context.startForegroundService(svc);
                } else {
                    context.startService(svc);
                }
            } catch (Exception ignored) {
            }
            return;
        }
        if (!ZahedBackgroundAudioService.isRunning) {
            ZahedBackgroundAudioService.appInForeground = false;
        }
        ZahedBackgroundAudioService.ensureStarted(context);
        ZahedBackgroundAudioService.scheduleKeepAliveWatchdog(context, 5 * 60_000L);
        try {
            ZahedWorshipAlarmScheduler.reschedulePersisted(context);
        } catch (Exception ignored) {
        }
    }
}
`;

  // 3. ZahedNativePlugin.java — Capacitor 9 native bridge using verified public @Permission APIs
  //    so "Enable All" genuinely awaits Android permission dialogs sequentially!
  const nativePluginJava = `package com.alzahid.encyclopedia;

import android.Manifest;
import android.app.Activity;
import android.app.AlarmManager;
import android.app.ActivityManager;
import android.app.KeyguardManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.hardware.biometrics.BiometricManager;
import android.hardware.biometrics.BiometricPrompt;
import android.location.Address;
import android.location.Geocoder;
import android.net.Uri;
import android.os.Build;
import android.os.CancellationSignal;
import android.os.PowerManager;
import android.provider.Settings;
import androidx.browser.customtabs.CustomTabColorSchemeParams;
import androidx.browser.customtabs.CustomTabsClient;
import androidx.browser.customtabs.CustomTabsIntent;
import androidx.core.app.NotificationManagerCompat;
import androidx.core.content.ContextCompat;
import androidx.core.content.FileProvider;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import java.io.BufferedInputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.ArrayList;
import org.json.JSONArray;
import java.util.Arrays;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.Executor;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicReference;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;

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
    private static volatile ZahedNativePlugin activeInstance = null;

    @Override
    public void load() {
        super.load();
        activeInstance = this;
    }

    private void emitAuthCallback(String url) {
        try {
            JSObject payload = new JSObject();
            payload.put("url", url);
            notifyListeners("nativeAuthCallback", payload, true);
        } catch (Exception ignored) {
        }
    }

    public static void notifyAuthCallbackReceived(String url) {
        if (url == null || url.isEmpty()) return;
        ZahedNativePlugin inst = activeInstance;
        if (inst != null) {
            inst.emitAuthCallback(url);
        }
    }

    private void emitMediaCommand(String command) {
        try {
            JSObject payload = new JSObject();
            payload.put("command", command);
            notifyListeners("nativeMediaCommand", payload, true);
        } catch (Exception ignored) {
        }
    }

    public static void notifyMediaCommand(String command) {
        if (command == null || command.isEmpty()) return;
        ZahedNativePlugin inst = activeInstance;
        if (inst != null) {
            inst.emitMediaCommand(command);
        }
    }

    private SharedPreferences getPrefs() {
        return getContext().getSharedPreferences("zahed_native_prefs", Context.MODE_PRIVATE);
    }

    @PluginMethod
    public void scheduleWorshipAlarms(PluginCall call) {
        try {
            String json = call.getString("itemsJson", "[]");
            int count = ZahedWorshipAlarmScheduler.schedule(getContext(), new JSONArray(json));
            call.resolve(new JSObject().put("ok", true).put("count", count));
        } catch (Exception e) {
            call.resolve(new JSObject().put("ok", false).put("count", 0));
        }
    }

    @PluginMethod
    public void cancelWorshipAlarms(PluginCall call) {
        ZahedWorshipAlarmScheduler.cancelAll(getContext());
        call.resolve(new JSObject().put("ok", true));
    }

    @PluginMethod
    public void getHealthStatus(PluginCall call) {
        Context ctx = getContext();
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

        boolean backgroundRestricted = false;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            ActivityManager amBg = (ActivityManager) ctx.getSystemService(Context.ACTIVITY_SERVICE);
            backgroundRestricted = amBg != null && amBg.isBackgroundRestricted();
        }

        // نبضة الحياة تُسجّل كل 5 دقائق من onStartCommand؛ نبلّغ عنها فقط لو الخدمة المفروض شغالة
        long lastAlive = getPrefs().getLong("service_last_alive", 0L);
        boolean serviceExpected = getPrefs().getBoolean("bg_service_enabled", false)
            || getPrefs().getBoolean("floating_jewel_enabled", false);
        long gapMin = (serviceExpected && lastAlive > 0L)
            ? (System.currentTimeMillis() - lastAlive) / 60000L
            : -1L;

        JSObject ret = new JSObject();
        ret.put("notifications", notifications);
        ret.put("exactAlarms", exactAlarms);
        ret.put("batteryOptimizationIgnored", batteryIgnored);
        ret.put("backgroundRestricted", backgroundRestricted);
        ret.put("minutesSinceServiceAlive", gapMin);
        call.resolve(ret);
    }

    @PluginMethod
    public void openHealthFix(PluginCall call) {
        String target = call.getString("target", "");
        Context ctx = getContext();
        boolean opened = false;
        try {
            if ("notifications".equals(target)) {
                Intent i = new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS);
                i.putExtra(Settings.EXTRA_APP_PACKAGE, ctx.getPackageName());
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                ctx.startActivity(i);
                opened = true;
            } else if ("alarms".equals(target) && Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                Intent i = new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM);
                i.setData(Uri.parse("package:" + ctx.getPackageName()));
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                ctx.startActivity(i);
                opened = true;
            } else if ("battery".equals(target) && Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                Intent i = new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS);
                i.setData(Uri.parse("package:" + ctx.getPackageName()));
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                ctx.startActivity(i);
                opened = true;
            } else {
                opened = openOemPowerSavingSettingsInternal(ctx);
            }
        } catch (Exception e) {
            opened = false;
        }
        call.resolve(new JSObject().put("ok", opened));
    }

    @PluginMethod
    public void requestBatteryExemption(PluginCall call) {
        Context ctx = getContext();
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) {
            call.resolve(new JSObject().put("ok", true).put("alreadyGranted", true));
            return;
        }
        try {
            PowerManager pm = (PowerManager) ctx.getSystemService(Context.POWER_SERVICE);
            if (pm != null && pm.isIgnoringBatteryOptimizations(ctx.getPackageName())) {
                getPrefs().edit().putBoolean("battery_exemption_asked_v3", true).apply();
                call.resolve(new JSObject().put("ok", true).put("alreadyGranted", true));
                return;
            }
            getPrefs().edit().putLong("battery_exemption_last_asked_ms", System.currentTimeMillis()).apply();
            Intent intent = new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS);
            intent.setData(Uri.parse("package:" + ctx.getPackageName()));
            if (getActivity() != null && !getActivity().isFinishing()) {
                getActivity().startActivity(intent);
            } else {
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                ctx.startActivity(intent);
            }
            call.resolve(new JSObject().put("ok", true).put("alreadyGranted", false));
        } catch (Exception e) {
            boolean fallbackOpened = openOemPowerSavingSettingsInternal(ctx);
            call.resolve(new JSObject().put("ok", fallbackOpened).put("alreadyGranted", false));
        }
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

        boolean userDisabledJewel = prefs.getBoolean("floating_jewel_user_disabled", false);
        boolean externalAllowedByVisibility = !"in_app_only".equals(prefs.getString("native_orb_visibility_mode", "background_only"));
        boolean bgSaved = prefs.getBoolean("bg_service_enabled", false);
        boolean jewelSaved = prefs.getBoolean("floating_jewel_enabled", false);

        // Auto-heal service on status check if permissions are already granted!
        if (overlay && !userDisabledJewel && externalAllowedByVisibility && (jewelSaved || !prefs.contains("floating_jewel_enabled"))) {
            prefs.edit()
                .putBoolean("bg_service_enabled", true)
                .putBoolean("floating_jewel_enabled", true)
                .commit();
            bgSaved = true;
            jewelSaved = true;
            ZahedBackgroundAudioService.ensureStarted(ctx);
        } else if (bgSaved && !ZahedBackgroundAudioService.isRunning) {
            ZahedBackgroundAudioService.ensureStarted(ctx);
        }

        boolean bgActive = ZahedBackgroundAudioService.isBackgroundAudioActive || bgSaved;
        boolean jewelActive = overlay && !userDisabledJewel && externalAllowedByVisibility && (ZahedBackgroundAudioService.isJewelOverlayActive || jewelSaved);

        String nativeVersionName = "";
        try {
            nativeVersionName = ctx.getPackageManager().getPackageInfo(ctx.getPackageName(), 0).versionName;
            if (nativeVersionName == null) nativeVersionName = "";
        } catch (Exception ignored) {
        }

        boolean powerSaveModeActive = false;
        try {
            PowerManager pmCheck = (PowerManager) ctx.getSystemService(Context.POWER_SERVICE);
            powerSaveModeActive = pmCheck != null && pmCheck.isPowerSaveMode();
        } catch (Exception ignored) {
        }

        JSObject ret = new JSObject();
        ret.put("notifications", notifications);
        ret.put("exactAlarms", exactAlarms);
        ret.put("batteryOptimizationIgnored", batteryIgnored);
        ret.put("powerSaveModeActive", powerSaveModeActive);
        ret.put("overlayPermission", overlay);
        ret.put("location", location);
        ret.put("microphone", microphone);
        ret.put("backgroundServiceRunning", bgActive);
        ret.put("floatingJewelRunning", jewelActive);
        ret.put("gentleDhikrEnabled", prefs.getBoolean("gentle_dhikr_enabled", true));
        ret.put("gentleDhikrIntervalMin", prefs.getInt("gentle_dhikr_interval_min", 30));
        ret.put("nativeVersionName", nativeVersionName);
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
            .commit();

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
            .commit();

        ZahedBackgroundAudioService.setAppInForeground(true);
        ZahedBackgroundAudioService.syncExternalPosition(onLeft, yRatio);
        call.resolve(new JSObject().put("ok", true));
    }

    @PluginMethod
    public void syncFavoriteReciters(PluginCall call) {
        String recitersJson = call.getString("recitersJson", "[]");
        if (recitersJson == null) recitersJson = "[]";
        getPrefs().edit()
            .putString("native_mushaf_fav_reciters_json", recitersJson)
            .commit();
        call.resolve(new JSObject().put("ok", true));
    }

    @PluginMethod
    public void syncFavoriteRadioStations(PluginCall call) {
        String stationsJson = call.getString("stationsJson", "[]");
        if (stationsJson == null) stationsJson = "[]";
        getPrefs().edit()
            .putString("native_radio_fav_stations_json", stationsJson)
            .commit();
        call.resolve(new JSObject().put("ok", true));
    }

    private static boolean hasCallKey(PluginCall call, String key) {
        JSObject data = call != null ? call.getData() : null;
        return data != null && data.has(key) && !data.isNull(key);
    }

    /** Unified Web → Android preferences sync (shared key map: Mushaf, Tasbih, 6 Bead Materials, Jewel, Theme). */
    @PluginMethod
    public void syncAllNativePrefs(PluginCall call) {
        SharedPreferences.Editor ed = getPrefs().edit();
        if (hasCallKey(call, "mushafSurah")) {
            Integer sObj = call.getInt("mushafSurah", 1);
            int s = sObj != null ? sObj : 1;
            if (s >= 1 && s <= 114) ed.putInt("native_mushaf_surah", s);
        }
        if (hasCallKey(call, "mushafReciterId")) {
            String rec = call.getString("mushafReciterId", "");
            if (rec != null && !rec.trim().isEmpty()) ed.putString("native_mushaf_reciter_id", rec.trim());
        }
        if (hasCallKey(call, "mushafFontSp")) {
            Integer fObj = call.getInt("mushafFontSp", 20);
            int f = fObj != null ? fObj : 20;
            ed.putInt("native_mushaf_font_sp", Math.max(16, Math.min(32, f)));
        }
        if (hasCallKey(call, "mushafNightMode")) {
            ed.putBoolean("native_mushaf_night", Boolean.TRUE.equals(call.getBoolean("mushafNightMode", false)));
        }
        if (hasCallKey(call, "radioStationId")) {
            String st = call.getString("radioStationId", "");
            if (st != null && !st.trim().isEmpty()) ed.putString("native_radio_station_id", st.trim());
        }
        if (hasCallKey(call, "tasbihCount")) {
            Integer v = call.getInt("tasbihCount", 0);
            ed.putInt("native_tasbih_count", Math.max(0, v != null ? v : 0));
        }
        if (hasCallKey(call, "tasbihTotal")) {
            Integer v = call.getInt("tasbihTotal", 0);
            ed.putInt("native_tasbih_total", Math.max(0, v != null ? v : 0));
        }
        if (hasCallKey(call, "tasbihDhikrIdx")) {
            Integer v = call.getInt("tasbihDhikrIdx", 0);
            ed.putInt("native_tasbih_dhikr_idx", Math.max(0, Math.min(25, v != null ? v : 0)));
        }
        if (hasCallKey(call, "tasbihHeartMode")) {
            ed.putBoolean("native_tasbih_heart_mode", Boolean.TRUE.equals(call.getBoolean("tasbihHeartMode", true)));
        }
        if (hasCallKey(call, "tasbihBeadStyleIdx")) {
            Integer v = call.getInt("tasbihBeadStyleIdx", 0);
            ed.putInt("native_tasbih_bead_style", Math.abs(v != null ? v : 0) % 6);
        }
        if (hasCallKey(call, "tasbihEnabledMask")) {
            Integer v = call.getInt("tasbihEnabledMask", 63);
            int m = (v != null ? v : 63) & 63;
            ed.putInt("native_tasbih_enabled_mask", m == 0 ? 63 : m);
        }
        if (hasCallKey(call, "tasbihTargetsMask")) {
            Integer v = call.getInt("tasbihTargetsMask", 0);
            ed.putInt("native_tasbih_targets_mask", (v != null ? v : 0) & 63);
        }
        if (hasCallKey(call, "tasbihSalawatIdx")) {
            Integer v = call.getInt("tasbihSalawatIdx", 0);
            ed.putInt("native_tasbih_salawat_idx", Math.abs(v != null ? v : 0) % 7);
        }
        if (hasCallKey(call, "tasbihIstighfarIdx")) {
            Integer v = call.getInt("tasbihIstighfarIdx", 0);
            ed.putInt("native_tasbih_istighfar_idx", Math.abs(v != null ? v : 0) % 3);
        }
        if (hasCallKey(call, "tasbihCustomJson")) {
            String cj = call.getString("tasbihCustomJson", "");
            if (cj != null) ed.putString("native_tasbih_custom_json", cj);
        }
        if (hasCallKey(call, "salawatChallengeCount")) {
            Integer v = call.getInt("salawatChallengeCount", 0);
            int curNative = getPrefs().getInt("native_salawat_challenge_count", 0);
            ed.putInt("native_salawat_challenge_count", Math.max(curNative, Math.max(0, v != null ? v : 0)));
        }
        if (hasCallKey(call, "salawatChallengeTarget")) {
            Integer v = call.getInt("salawatChallengeTarget", 1000000);
            ed.putInt("native_salawat_challenge_target", Math.max(100, v != null ? v : 1000000));
        }
        if (hasCallKey(call, "istighfarChallengeCount")) {
            Integer v = call.getInt("istighfarChallengeCount", 0);
            int curNative = getPrefs().getInt("native_istighfar_challenge_count", 0);
            ed.putInt("native_istighfar_challenge_count", Math.max(curNative, Math.max(0, v != null ? v : 0)));
        }
        if (hasCallKey(call, "istighfarChallengeTarget")) {
            Integer v = call.getInt("istighfarChallengeTarget", 1000000);
            ed.putInt("native_istighfar_challenge_target", Math.max(100, v != null ? v : 1000000));
        }
        if (hasCallKey(call, "jewelOnLeft")) {
            ed.putBoolean("jewel_on_left", Boolean.TRUE.equals(call.getBoolean("jewelOnLeft", false)));
        }
        if (hasCallKey(call, "jewelYRatio")) {
            Float yrObj = call.getFloat("jewelYRatio", 0.72f);
            float yr = yrObj != null ? yrObj : 0.72f;
            ed.putFloat("jewel_y_ratio", Math.max(0.08f, Math.min(0.88f, yr)));
        }
        if (hasCallKey(call, "orbVisibilityMode")) {
            String vm = call.getString("orbVisibilityMode", "background_only");
            if ("always".equals(vm) || "in_app_only".equals(vm) || "background_only".equals(vm)) {
                ed.putString("native_orb_visibility_mode", vm);
            }
        }
        if (hasCallKey(call, "darkMode")) {
            ed.putBoolean("native_theme_dark", Boolean.TRUE.equals(call.getBoolean("darkMode", false)));
        }
        ed.commit();
        ZahedBackgroundAudioService.reloadConfigFromPrefs();
        call.resolve(new JSObject().put("ok", true));
    }

    /** Unified Android → Web preferences read (bidirectional hydration on WebView mount / resume). */
    @PluginMethod
    public void readAllNativePrefs(PluginCall call) {
        SharedPreferences p = getPrefs();
        JSObject ret = new JSObject();
        ret.put("ok", true);
        if (p.contains("native_mushaf_surah")) ret.put("mushafSurah", p.getInt("native_mushaf_surah", 1));
        if (p.contains("native_mushaf_reciter_id")) ret.put("mushafReciterId", p.getString("native_mushaf_reciter_id", ""));
        if (p.contains("native_mushaf_font_sp")) ret.put("mushafFontSp", p.getInt("native_mushaf_font_sp", 20));
        if (p.contains("native_mushaf_night")) ret.put("mushafNightMode", p.getBoolean("native_mushaf_night", false));
        if (p.contains("native_radio_station_id")) ret.put("radioStationId", p.getString("native_radio_station_id", ""));
        if (p.contains("native_tasbih_count")) ret.put("tasbihCount", p.getInt("native_tasbih_count", 0));
        if (p.contains("native_tasbih_total")) ret.put("tasbihTotal", p.getInt("native_tasbih_total", 0));
        if (p.contains("native_tasbih_dhikr_idx")) ret.put("tasbihDhikrIdx", p.getInt("native_tasbih_dhikr_idx", 0));
        if (p.contains("native_tasbih_heart_mode")) ret.put("tasbihHeartMode", p.getBoolean("native_tasbih_heart_mode", true));
        if (p.contains("native_tasbih_bead_style")) ret.put("tasbihBeadStyleIdx", Math.abs(p.getInt("native_tasbih_bead_style", 0)) % 6);
        if (p.contains("native_tasbih_enabled_mask")) ret.put("tasbihEnabledMask", p.getInt("native_tasbih_enabled_mask", 63));
        if (p.contains("native_tasbih_targets_mask")) ret.put("tasbihTargetsMask", p.getInt("native_tasbih_targets_mask", 0));
        if (p.contains("native_tasbih_salawat_idx")) ret.put("tasbihSalawatIdx", p.getInt("native_tasbih_salawat_idx", 0));
        if (p.contains("native_tasbih_istighfar_idx")) ret.put("tasbihIstighfarIdx", p.getInt("native_tasbih_istighfar_idx", 0));
        if (p.contains("native_tasbih_custom_json")) ret.put("tasbihCustomJson", p.getString("native_tasbih_custom_json", ""));
        if (p.contains("native_salawat_challenge_count")) ret.put("salawatChallengeCount", p.getInt("native_salawat_challenge_count", 0));
        if (p.contains("native_salawat_challenge_target")) ret.put("salawatChallengeTarget", p.getInt("native_salawat_challenge_target", 1000000));
        if (p.contains("native_istighfar_challenge_count")) ret.put("istighfarChallengeCount", p.getInt("native_istighfar_challenge_count", 0));
        if (p.contains("native_istighfar_challenge_target")) ret.put("istighfarChallengeTarget", p.getInt("native_istighfar_challenge_target", 1000000));
        if (p.contains("jewel_on_left")) ret.put("jewelOnLeft", p.getBoolean("jewel_on_left", false));
        if (p.contains("jewel_y_ratio")) ret.put("jewelYRatio", p.getFloat("jewel_y_ratio", 0.72f));
        if (p.contains("native_orb_visibility_mode")) ret.put("orbVisibilityMode", p.getString("native_orb_visibility_mode", "background_only"));
        if (p.contains("native_theme_dark")) ret.put("darkMode", p.getBoolean("native_theme_dark", false));
        call.resolve(ret);
    }

    /** Downloads a signed APK update in-app and launches Android's native in-place package installer dialog. */
    @PluginMethod
    public void downloadAndInstallApk(PluginCall call) {
        final String apkUrl = call.getString("apkUrl", "");
        if (apkUrl == null || !apkUrl.startsWith("https://")) {
            call.resolve(new JSObject().put("ok", false).put("error", "invalid_url"));
            return;
        }
        final Context ctx = getContext();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            try {
                if (!ctx.getPackageManager().canRequestPackageInstalls()) {
                    Intent permIntent = new Intent(
                        Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                        Uri.parse("package:" + ctx.getPackageName())
                    );
                    permIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    ctx.startActivity(permIntent);
                    call.resolve(new JSObject().put("ok", false).put("needsInstallPermission", true));
                    return;
                }
            } catch (Exception ignored) {
            }
        }
        new Thread(() -> {
            HttpURLConnection conn = null;
            try {
                File updatesDir = new File(ctx.getCacheDir(), "updates");
                if (!updatesDir.exists()) updatesDir.mkdirs();
                File apkFile = new File(updatesDir, "Al-Zahid-Android.apk");
                if (apkFile.exists()) apkFile.delete();

                String currentUrl = apkUrl;
                for (int hop = 0; hop < 6; hop++) {
                    conn = (HttpURLConnection) new URL(currentUrl).openConnection();
                    conn.setConnectTimeout(15000);
                    conn.setReadTimeout(45000);
                    conn.setInstanceFollowRedirects(true);
                    int status = conn.getResponseCode();
                    if (status == HttpURLConnection.HTTP_MOVED_TEMP
                        || status == HttpURLConnection.HTTP_MOVED_PERM
                        || status == HttpURLConnection.HTTP_SEE_OTHER
                        || status == 307 || status == 308) {
                        String nextLoc = conn.getHeaderField("Location");
                        conn.disconnect();
                        if (nextLoc == null || nextLoc.isEmpty()) break;
                        currentUrl = nextLoc;
                        continue;
                    }
                    break;
                }

                if (conn == null || conn.getResponseCode() != 200) {
                    call.resolve(new JSObject().put("ok", false).put("error", "download_failed"));
                    return;
                }

                try (InputStream in = new BufferedInputStream(conn.getInputStream());
                     FileOutputStream out = new FileOutputStream(apkFile)) {
                    byte[] buf = new byte[16384];
                    int n;
                    while ((n = in.read(buf)) != -1) {
                        out.write(buf, 0, n);
                    }
                    out.flush();
                }

                if (apkFile.length() < 200_000) {
                    call.resolve(new JSObject().put("ok", false).put("error", "corrupt_apk"));
                    return;
                }

                Uri apkUri = FileProvider.getUriForFile(
                    ctx,
                    ctx.getPackageName() + ".fileprovider",
                    apkFile
                );
                Intent installIntent = new Intent(Intent.ACTION_VIEW);
                installIntent.setDataAndType(apkUri, "application/vnd.android.package-archive");
                installIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
                ctx.startActivity(installIntent);
                call.resolve(new JSObject().put("ok", true));
            } catch (Exception e) {
                call.resolve(new JSObject().put("ok", false).put("error", e.getMessage() != null ? e.getMessage() : "install_error"));
            } finally {
                if (conn != null) conn.disconnect();
            }
        }).start();
    }

    private boolean openOemPowerSavingSettingsInternal(Context ctx) {
        // Try OEM-specific AutoStart / Power Saving Unrestricted screens (Samsung, Xiaomi, Oppo, Vivo, Huawei, OnePlus)
        Intent[] oemIntents = new Intent[]{
            new Intent().setComponent(new ComponentName("com.vivo.permissionmanager", "com.vivo.permissionmanager.activity.BgStartUpManagerActivity")),
            new Intent().setComponent(new ComponentName("com.vivo.permissionmanager", "com.vivo.permissionmanager.activity.PurviewTabActivity")),
            new Intent().setComponent(new ComponentName("com.iqoo.secure", "com.iqoo.secure.ui.phoneoptimize.BgStartUpManager")),
            new Intent().setComponent(new ComponentName("com.iqoo.secure", "com.iqoo.secure.ui.phoneoptimize.AddWhiteListActivity")),
            new Intent().setComponent(new ComponentName("com.samsung.android.lool", "com.samsung.android.lool.activity.ManageBatteryActivity")),
            new Intent().setComponent(new ComponentName("com.samsung.android.lool", "com.samsung.android.sm.battery.ui.BatteryActivity")),
            new Intent().setComponent(new ComponentName("com.samsung.android.sm", "com.samsung.android.sm.battery.ui.BatteryActivity")),
            new Intent().setComponent(new ComponentName("com.miui.securitycenter", "com.miui.permcenter.autostart.AutoStartManagementActivity")),
            new Intent().setComponent(new ComponentName("com.huawei.systemmanager", "com.huawei.systemmanager.startupmgr.ui.StartupNormalAppListActivity")),
            new Intent().setComponent(new ComponentName("com.huawei.systemmanager", "com.huawei.systemmanager.optimize.process.ProtectActivity")),
            new Intent().setComponent(new ComponentName("com.coloros.safecenter", "com.coloros.safecenter.permission.startup.StartupAppListActivity")),
            new Intent().setComponent(new ComponentName("com.oppo.safe", "com.oppo.safe.permission.startup.StartupAppListActivity")),
            new Intent().setComponent(new ComponentName("com.oneplus.security", "com.oneplus.security.chainlaunch.view.ChainLaunchAppListActivity")),
        };
        PackageManager pm = ctx.getPackageManager();
        for (Intent candidate : oemIntents) {
            try {
                if (pm.resolveActivity(candidate, PackageManager.MATCH_DEFAULT_ONLY) != null) {
                    candidate.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    ctx.startActivity(candidate);
                    return true;
                }
            } catch (Exception ignored) {
            }
        }
        // Universal fallback on Samsung / Pixel / all Android versions: App Info -> Battery -> Unrestricted
        try {
            Intent appDetails = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
            appDetails.setData(Uri.parse("package:" + ctx.getPackageName()));
            appDetails.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            ctx.startActivity(appDetails);
            return true;
        } catch (Exception ignored) {
        }
        return false;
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
                    call.resolve(new JSObject().put("ok", true).put("openedDialog", true));
                    return;
                }
            }
            // Already exempt at AOSP level -> open OEM Power Saving / App Battery Unrestricted settings directly
            boolean opened = openOemPowerSavingSettingsInternal(ctx);
            call.resolve(new JSObject().put("ok", opened).put("openedOemSettings", opened));
        } catch (Exception e) {
            boolean opened = openOemPowerSavingSettingsInternal(ctx);
            call.resolve(new JSObject().put("ok", opened));
        }
    }

    @PluginMethod
    public void openOemBatterySettings(PluginCall call) {
        boolean opened = openOemPowerSavingSettingsInternal(getContext());
        call.resolve(new JSObject().put("ok", opened));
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
        String title = call.getString("title", "");
        String body = call.getString("body", "");
        SharedPreferences.Editor ed = getPrefs().edit().putBoolean("bg_service_enabled", true);
        if (title != null && !title.trim().isEmpty()) {
            ed.putString("bg_media_title", title.trim());
        }
        if (body != null && !body.trim().isEmpty()) {
            ed.putString("bg_media_body", body.trim());
        }
        ed.commit();
        ZahedBackgroundAudioService.isBackgroundAudioActive = true;
        ZahedBackgroundAudioService.ensureStarted(ctx);
        ZahedBackgroundAudioService.reloadConfigFromPrefs();
        call.resolve(new JSObject().put("ok", true));
    }

    @PluginMethod
    public void stopBackgroundService(PluginCall call) {
        Context ctx = getContext();
        getPrefs().edit().putBoolean("bg_service_enabled", false).commit();
        ZahedBackgroundAudioService.isBackgroundAudioActive = false;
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
        ZahedBackgroundAudioService.temporarilyHiddenUntilNextOpen = false;
        ZahedBackgroundAudioService.isBackgroundAudioActive = true;
        ZahedBackgroundAudioService.isJewelOverlayActive = true;
        getPrefs().edit()
            .putBoolean("bg_service_enabled", true)
            .putBoolean("floating_jewel_enabled", true)
            .putBoolean("floating_jewel_user_disabled", false)
            .commit();
        ZahedBackgroundAudioService.ensureStarted(ctx);
        ZahedBackgroundAudioService.reloadConfigFromPrefs();
        call.resolve(new JSObject().put("ok", true).put("needsPermission", false));
    }

    @PluginMethod
    public void hideFloatingJewel(PluginCall call) {
        // Keep bg_service_enabled = true so background Adhan & audio stay protected even if jewel is disabled!
        getPrefs().edit()
            .putBoolean("bg_service_enabled", true)
            .putBoolean("floating_jewel_enabled", false)
            .putBoolean("floating_jewel_user_disabled", true)
            .commit();
        ZahedBackgroundAudioService.isJewelOverlayActive = false;
        ZahedBackgroundAudioService.reloadConfigFromPrefs();
        call.resolve(new JSObject().put("ok", true));
    }

    @PluginMethod
    public void consumePendingRoute(PluginCall call) {
        SharedPreferences prefs = getPrefs();
        String route = prefs.getString("pending_route", "");
        if (route != null && !route.isEmpty()) {
            prefs.edit().remove("pending_route").commit();
        }
        call.resolve(new JSObject().put("route", route != null ? route : ""));
    }

    @PluginMethod
    public void openExternalAuthUrl(PluginCall call) {
        String url = call.getString("url", "");
        if (url == null || !url.startsWith("https://")) {
            call.resolve(new JSObject().put("ok", false));
            return;
        }
        final Uri uri = Uri.parse(url);
        final Activity activity = getActivity();
        final Context ctx = activity != null ? activity : getContext();
        // 1. PREFERRED: Android Chrome Custom Tabs inside our own task stack!
        //    - NEVER triggers Android's "Open with Chrome vs other wrapper app" chooser!
        //    - AUTOMATICALLY CLOSES the Chrome Custom Tab the instant alzahid://auth-callback
        //      brings MainActivity (singleTask) back to the foreground!
        if (activity != null) {
            try {
                List<String> preferredBrowsers = Arrays.asList(
                    "com.android.chrome",
                    "com.sec.android.app.sbrowser",
                    "com.chrome.beta",
                    "com.microsoft.emmx",
                    "org.mozilla.firefox"
                );
                String customTabsPkg = CustomTabsClient.getPackageName(ctx, preferredBrowsers, true);
                if (customTabsPkg == null || customTabsPkg.isEmpty()) {
                    customTabsPkg = CustomTabsClient.getPackageName(ctx, null);
                }
                if (customTabsPkg != null && !customTabsPkg.isEmpty()) {
                    CustomTabColorSchemeParams colors = new CustomTabColorSchemeParams.Builder()
                        .setToolbarColor(0xFF071E22)
                        .build();
                    CustomTabsIntent customTabsIntent = new CustomTabsIntent.Builder()
                        .setDefaultColorSchemeParams(colors)
                        .setShowTitle(true)
                        .setShareState(CustomTabsIntent.SHARE_STATE_OFF)
                        .build();
                    customTabsIntent.intent.setPackage(customTabsPkg);
                    activity.runOnUiThread(() -> {
                        try {
                            customTabsIntent.launchUrl(activity, uri);
                        } catch (Exception ignored) {
                        }
                    });
                    call.resolve(new JSObject().put("ok", true));
                    return;
                }
            } catch (Exception ignored) {
                // Fall back to explicit browser package below
            }
        }
        // 2. FALLBACK: Explicitly target Chrome or Samsung Internet (never an external wrapper app!)
        String[] explicitBrowsers = new String[] { "com.android.chrome", "com.sec.android.app.sbrowser" };
        for (String pkg : explicitBrowsers) {
            try {
                Intent browserIntent = new Intent(Intent.ACTION_VIEW, uri);
                browserIntent.addCategory(Intent.CATEGORY_BROWSABLE);
                browserIntent.setPackage(pkg);
                browserIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                ctx.startActivity(browserIntent);
                call.resolve(new JSObject().put("ok", true));
                return;
            } catch (Exception ignored) {
            }
        }
        // 3. LAST RESORT: System default browser
        try {
            Intent defaultBrowserIntent = new Intent(Intent.ACTION_VIEW, uri);
            defaultBrowserIntent.addCategory(Intent.CATEGORY_BROWSABLE);
            defaultBrowserIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            ctx.startActivity(defaultBrowserIntent);
            call.resolve(new JSObject().put("ok", true));
        } catch (Exception e) {
            call.resolve(new JSObject().put("ok", false));
        }
    }

    @PluginMethod
    public void consumePendingAuthCallback(PluginCall call) {
        SharedPreferences prefs = getPrefs();
        String url = prefs.getString("pending_auth_callback", "");
        if (url != null && !url.isEmpty()) {
            prefs.edit().remove("pending_auth_callback").commit();
        }
        call.resolve(new JSObject().put("url", url != null ? url : ""));
    }

    @PluginMethod
    public void checkBiometricAvailable(PluginCall call) {
        Context ctx = getActivity() != null ? getActivity() : getContext();
        boolean available = false;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            try {
                BiometricManager bm = ctx.getSystemService(BiometricManager.class);
                if (bm != null) {
                    int s1 = bm.canAuthenticate(
                        BiometricManager.Authenticators.BIOMETRIC_STRONG |
                        BiometricManager.Authenticators.BIOMETRIC_WEAK |
                        BiometricManager.Authenticators.DEVICE_CREDENTIAL
                    );
                    if (s1 == BiometricManager.BIOMETRIC_SUCCESS) {
                        available = true;
                    } else if (bm.canAuthenticate(BiometricManager.Authenticators.BIOMETRIC_WEAK) == BiometricManager.BIOMETRIC_SUCCESS) {
                        available = true;
                    } else if (bm.canAuthenticate(BiometricManager.Authenticators.BIOMETRIC_STRONG) == BiometricManager.BIOMETRIC_SUCCESS) {
                        available = true;
                    }
                }
            } catch (Exception ignored) {
            }
        } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            try {
                BiometricManager bm = ctx.getSystemService(BiometricManager.class);
                if (bm != null && bm.canAuthenticate() == BiometricManager.BIOMETRIC_SUCCESS) {
                    available = true;
                }
            } catch (Exception ignored) {
            }
        }
        if (!available && Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            try {
                KeyguardManager km = (KeyguardManager) ctx.getSystemService(Context.KEYGUARD_SERVICE);
                boolean hasFp = ctx.getPackageManager().hasSystemFeature(PackageManager.FEATURE_FINGERPRINT);
                boolean hasFace = Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q &&
                    ctx.getPackageManager().hasSystemFeature(PackageManager.FEATURE_FACE);
                available = hasFp || hasFace || (km != null && km.isDeviceSecure());
            } catch (Exception ignored) {
            }
        }
        call.resolve(new JSObject().put("available", available));
    }

    @PluginMethod
    public void authenticateBiometric(PluginCall call) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.P || getActivity() == null) {
            call.resolve(new JSObject().put("ok", false).put("cancelled", false));
            return;
        }
        final String title = call.getString("title", "الدخول بالبصمة — موسوعة الزاهد");
        final String subtitle = call.getString("subtitle", "استخدم بصمة الإصبع أو الوجه للمتابعة بأمان");
        final String negativeText = call.getString("negativeText", "إلغاء");
        final AtomicBoolean settled = new AtomicBoolean(false);

        getActivity().runOnUiThread(() -> {
            try {
                Context ctx = getActivity();
                Executor executor = ContextCompat.getMainExecutor(ctx);
                BiometricPrompt.Builder builder = new BiometricPrompt.Builder(ctx)
                    .setTitle(title != null && !title.isEmpty() ? title : "الدخول بالبصمة — الزاهد")
                    .setSubtitle(subtitle != null ? subtitle : "");

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                    builder.setAllowedAuthenticators(
                        BiometricManager.Authenticators.BIOMETRIC_WEAK |
                        BiometricManager.Authenticators.DEVICE_CREDENTIAL
                    );
                } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    builder.setDeviceCredentialAllowed(true);
                } else {
                    builder.setNegativeButton(
                        negativeText != null && !negativeText.isEmpty() ? negativeText : "إلغاء",
                        executor,
                        (dialog, which) -> {
                            if (settled.compareAndSet(false, true)) {
                                call.resolve(new JSObject().put("ok", false).put("cancelled", true));
                            }
                        }
                    );
                }

                BiometricPrompt prompt = builder.build();
                CancellationSignal cancelSignal = new CancellationSignal();
                prompt.authenticate(cancelSignal, executor, new BiometricPrompt.AuthenticationCallback() {
                    @Override
                    public void onAuthenticationSucceeded(BiometricPrompt.AuthenticationResult result) {
                        if (settled.compareAndSet(false, true)) {
                            call.resolve(new JSObject().put("ok", true).put("cancelled", false));
                        }
                    }

                    @Override
                    public void onAuthenticationError(int errorCode, CharSequence errString) {
                        if (settled.compareAndSet(false, true)) {
                            boolean cancelled =
                                errorCode == BiometricPrompt.BIOMETRIC_ERROR_USER_CANCELED ||
                                errorCode == BiometricPrompt.BIOMETRIC_ERROR_CANCELED;
                            call.resolve(new JSObject()
                                .put("ok", false)
                                .put("cancelled", cancelled)
                                .put("error", errString != null ? errString.toString() : ""));
                        }
                    }
                });
            } catch (Exception e) {
                if (settled.compareAndSet(false, true)) {
                    call.resolve(new JSObject().put("ok", false).put("cancelled", false).put("error", e.getMessage() != null ? e.getMessage() : ""));
                }
            }
        });
    }

    @PluginMethod
    public void getActiveOtaBuildId(PluginCall call) {
        SharedPreferences prefs = getPrefs();
        String buildId = prefs.getString("active_ota_build_id", "");
        String vName = "";
        long vCode = 0L;
        try {
            android.content.pm.PackageInfo pInfo = getContext().getPackageManager().getPackageInfo(getContext().getPackageName(), 0);
            if (pInfo != null) {
                vName = pInfo.versionName != null ? pInfo.versionName : "";
                vCode = Build.VERSION.SDK_INT >= Build.VERSION_CODES.P ? pInfo.getLongVersionCode() : pInfo.versionCode;
            }
        } catch (Exception ignored) {
        }
        call.resolve(new JSObject()
            .put("buildId", buildId != null ? buildId : "")
            .put("nativeVersionName", vName)
            .put("nativeVersionCode", vCode));
    }

    @PluginMethod
    public void restartApp(PluginCall call) {
        call.resolve(new JSObject().put("ok", true));
        relaunchMainActivity();
    }

    private String cleanNativeGeoPart(String raw) {
        if (raw == null) return "";
        return raw.replace('\\u00A0', ' ').replaceAll("\\\\s+", " ").trim();
    }

    private JSObject extractNativeGeoFields(List<Address> addresses, boolean isArabic) {
        JSObject out = new JSObject();
        if (addresses == null || addresses.isEmpty()) return out;
        String street = "";
        String district = "";
        String city = "";
        for (Address addr : addresses) {
            if (addr == null) continue;
            if (street.isEmpty()) {
                String tf = cleanNativeGeoPart(addr.getThoroughfare());
                if (!tf.isEmpty() && !tf.matches("^\\\\d+$")) {
                    street = tf;
                }
            }
            if (district.isEmpty()) {
                String sub = cleanNativeGeoPart(addr.getSubLocality());
                if (!sub.isEmpty()) {
                    district = sub;
                }
            }
            if (city.isEmpty()) {
                String loc = cleanNativeGeoPart(addr.getLocality());
                if (loc.isEmpty()) loc = cleanNativeGeoPart(addr.getSubAdminArea());
                if (loc.isEmpty()) loc = cleanNativeGeoPart(addr.getAdminArea());
                if (!loc.isEmpty()) {
                    city = loc;
                }
            }
            if (!street.isEmpty() && !district.isEmpty() && !city.isEmpty()) break;
        }

        List<String> parts = new ArrayList<>();
        String[] ordered = new String[] { street, district, city };
        for (String p : ordered) {
            if (p == null || p.isEmpty()) continue;
            boolean dup = false;
            for (String existing : parts) {
                if (existing.equals(p) || existing.contains(p) || p.contains(existing)) {
                    dup = true;
                    break;
                }
            }
            if (!dup && parts.size() < 3) {
                parts.add(p);
            }
        }

        String sep = isArabic ? "، " : ", ";
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < parts.size(); i++) {
            if (i > 0) sb.append(sep);
            sb.append(parts.get(i));
        }

        if (sb.length() > 0) out.put("label", sb.toString());
        if (!street.isEmpty()) out.put("street", street);
        if (!district.isEmpty()) out.put("district", district);
        if (!city.isEmpty()) out.put("city", city);
        return out;
    }

    private List<Address> queryGeocoderForLocale(Context ctx, Locale locale, double lat, double lng) {
        try {
            Geocoder geocoder = new Geocoder(ctx, locale);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                final CountDownLatch latch = new CountDownLatch(1);
                final AtomicReference<List<Address>> ref = new AtomicReference<>(null);
                geocoder.getFromLocation(lat, lng, 3, new Geocoder.GeocodeListener() {
                    @Override
                    public void onGeocode(List<Address> addresses) {
                        ref.set(addresses);
                        latch.countDown();
                    }
                    @Override
                    public void onError(String errorMessage) {
                        latch.countDown();
                    }
                });
                latch.await(3800, TimeUnit.MILLISECONDS);
                return ref.get();
            } else {
                @SuppressWarnings("deprecation")
                List<Address> list = geocoder.getFromLocation(lat, lng, 3);
                return list;
            }
        } catch (Exception ignored) {
            return null;
        }
    }

    @PluginMethod
    public void reverseGeocode(PluginCall call) {
        Double latObj = call.getDouble("lat");
        Double lngObj = call.getDouble("lng");
        if (latObj == null || lngObj == null || Double.isNaN(latObj) || Double.isNaN(lngObj)
            || latObj < -90.0 || latObj > 90.0 || lngObj < -180.0 || lngObj > 180.0) {
            call.resolve(new JSObject().put("ok", false).put("source", "android_geocoder"));
            return;
        }
        final double lat = latObj;
        final double lng = lngObj;
        final Context ctx = getContext();
        if (!Geocoder.isPresent()) {
            call.resolve(new JSObject().put("ok", false).put("source", "android_geocoder"));
            return;
        }
        new Thread(() -> {
            try {
                List<Address> arList = queryGeocoderForLocale(ctx, new Locale("ar"), lat, lng);
                List<Address> enList = queryGeocoderForLocale(ctx, Locale.ENGLISH, lat, lng);
                JSObject ar = extractNativeGeoFields(arList, true);
                JSObject en = extractNativeGeoFields(enList, false);

                String labelAr = ar.getString("label", "");
                String labelEn = en.getString("label", "");
                boolean hasAny = (labelAr != null && !labelAr.isEmpty()) || (labelEn != null && !labelEn.isEmpty());

                JSObject res = new JSObject();
                res.put("ok", hasAny);
                res.put("source", "android_geocoder");
                if (labelAr != null && !labelAr.isEmpty()) res.put("labelAr", labelAr);
                if (labelEn != null && !labelEn.isEmpty()) res.put("labelEn", labelEn);
                if (ar.has("street")) res.put("streetAr", ar.getString("street"));
                if (en.has("street")) res.put("streetEn", en.getString("street"));
                if (ar.has("district")) res.put("districtAr", ar.getString("district"));
                if (en.has("district")) res.put("districtEn", en.getString("district"));
                if (ar.has("city")) res.put("cityAr", ar.getString("city"));
                if (en.has("city")) res.put("cityEn", en.getString("city"));
                call.resolve(res);
            } catch (Exception ignored) {
                call.resolve(new JSObject().put("ok", false).put("source", "android_geocoder"));
            }
        }).start();
    }

    @PluginMethod
    public void applyLiveWebUpdate(PluginCall call) {
        final String bundleUrl = call.getString("bundleUrl", "");
        final String buildId = call.getString("buildId", "");
        if (bundleUrl == null || !bundleUrl.startsWith("https://") || buildId == null || buildId.isEmpty()) {
            call.resolve(new JSObject().put("ok", false).put("error", "invalid_params"));
            return;
        }
        final Context ctx = getContext();
        new Thread(() -> {
            HttpURLConnection conn = null;
            File stagingDir = new File(ctx.getFilesDir(), "live_ota_staging");
            File currentDir = new File(ctx.getFilesDir(), "live_ota_current");
            File backupDir = new File(ctx.getFilesDir(), "live_ota_backup");
            try {
                deleteDirRecursive(stagingDir);
                if (!stagingDir.mkdirs()) {
                    throw new Exception("staging_mkdir_failed");
                }
                URL u = new URL(bundleUrl);
                conn = (HttpURLConnection) u.openConnection();
                conn.setConnectTimeout(12000);
                conn.setReadTimeout(35000);
                conn.setInstanceFollowRedirects(true);
                if (conn.getResponseCode() != 200) {
                    throw new Exception("http_" + conn.getResponseCode());
                }
                String stagingCanonical = stagingDir.getCanonicalPath() + File.separator;
                try (InputStream is = new BufferedInputStream(conn.getInputStream());
                     ZipInputStream zis = new ZipInputStream(is)) {
                    ZipEntry entry;
                    byte[] buffer = new byte[16384];
                    while ((entry = zis.getNextEntry()) != null) {
                        String name = entry.getName();
                        if (name == null || name.isEmpty()) continue;
                        File outFile = new File(stagingDir, name);
                        String outCanonical = outFile.getCanonicalPath();
                        if (!outCanonical.startsWith(stagingCanonical)) {
                            throw new SecurityException("zip_slip_blocked");
                        }
                        if (entry.isDirectory()) {
                            outFile.mkdirs();
                        } else {
                            File parent = outFile.getParentFile();
                            if (parent != null && !parent.exists()) parent.mkdirs();
                            try (FileOutputStream fos = new FileOutputStream(outFile)) {
                                int len;
                                while ((len = zis.read(buffer)) > 0) {
                                    fos.write(buffer, 0, len);
                                }
                            }
                        }
                        zis.closeEntry();
                    }
                }
                File indexFile = new File(stagingDir, "index.html");
                if (!indexFile.exists() || indexFile.length() < 200) {
                    throw new Exception("missing_index_html");
                }
                deleteDirRecursive(backupDir);
                if (currentDir.exists()) {
                    currentDir.renameTo(backupDir);
                }
                if (!stagingDir.renameTo(currentDir)) {
                    if (backupDir.exists()) backupDir.renameTo(currentDir);
                    throw new Exception("swap_failed");
                }
                deleteDirRecursive(backupDir);

                long vCode = 0L;
                try {
                    android.content.pm.PackageInfo pInfo = ctx.getPackageManager().getPackageInfo(ctx.getPackageName(), 0);
                    if (pInfo != null) {
                        vCode = Build.VERSION.SDK_INT >= Build.VERSION_CODES.P ? pInfo.getLongVersionCode() : pInfo.versionCode;
                    }
                } catch (Exception ignored) {
                }
                getPrefs().edit()
                    .putString("active_ota_build_id", buildId)
                    .putLong("active_ota_apk_vc", vCode)
                    .commit();

                call.resolve(new JSObject().put("ok", true).put("buildId", buildId));
                relaunchMainActivity();
            } catch (Exception e) {
                deleteDirRecursive(stagingDir);
                call.resolve(new JSObject().put("ok", false).put("error", e.getMessage() != null ? e.getMessage() : "ota_failed"));
            } finally {
                if (conn != null) conn.disconnect();
            }
        }).start();
    }

    private void relaunchMainActivity() {
        Activity act = getActivity();
        Context ctx = act != null ? act : getContext();
        if (ctx == null) return;
        Runnable doRestart = () -> {
            try {
                if (getBridge() != null) {
                    File currentDir = new File(ctx.getFilesDir(), "live_ota_current");
                    File indexFile = new File(currentDir, "index.html");
                    if (indexFile.exists() && indexFile.length() > 200) {
                        getBridge().setServerBasePath(currentDir.getAbsolutePath());
                    }
                }
                Intent intent = new Intent(ctx, MainActivity.class);
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
                ctx.startActivity(intent);
                if (act != null) {
                    act.finish();
                }
            } catch (Exception ignored) {
            }
        };
        if (act != null) {
            act.runOnUiThread(doRestart);
        } else {
            doRestart.run();
        }
    }

    private static void deleteDirRecursive(File dir) {
        if (dir == null || !dir.exists()) return;
        File[] files = dir.listFiles();
        if (files != null) {
            for (File f : files) {
                if (f.isDirectory()) deleteDirRecursive(f);
                else f.delete();
            }
        }
        dir.delete();
    }
}
`;

  // 4. MainActivity.java — Uses ONLY verified public Capacitor 9 APIs!
  //    - Remembers WebView Geolocation & Microphone grants permanently (ZERO repeat prompts!)
  //    - Auto-arms the unified background/floating jewel service when overlay permission is granted
  //    - Strictly enforces ONE jewel at a time (hides overlay in onResume, reveals in onStop)
  //    - Automatically boots verified live OTA web updates seamlessly without reinstalling the APK!
  const mainActivityJava = `package com.alzahid.encyclopedia;

import android.Manifest;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.PowerManager;
import android.provider.Settings;
import android.webkit.GeolocationPermissions;
import android.webkit.PermissionRequest;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import androidx.core.content.ContextCompat;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebChromeClient;
import com.getcapacitor.BridgeWebViewClient;
import java.io.File;
import java.util.Arrays;
import java.util.List;

public class MainActivity extends BridgeActivity {
    private boolean fellBackToOfflineBundle = false;
    private boolean activityInForeground = false;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(ZahedNativePlugin.class);
        super.onCreate(savedInstanceState);
        applySavedLiveWebBundleIfValid();
        enableMixedContentAudioInWebView();
        installOfflineFallbackWebViewClient();
        installPersistentPermissionWebChromeClient();
        captureShortcutRoute(getIntent());
    }

    private void applySavedLiveWebBundleIfValid() {
        try {
            SharedPreferences prefs = getSharedPreferences("zahed_native_prefs", MODE_PRIVATE);
            long savedApkVc = prefs.getLong("active_ota_apk_vc", 0L);
            long currentApkVc = 0L;
            try {
                PackageInfo pInfo = getPackageManager().getPackageInfo(getPackageName(), 0);
                if (pInfo != null) {
                    currentApkVc = Build.VERSION.SDK_INT >= Build.VERSION_CODES.P ? pInfo.getLongVersionCode() : pInfo.versionCode;
                }
            } catch (Exception ignored) {
            }
            File liveDir = new File(getFilesDir(), "live_ota_current");
            File indexFile = new File(liveDir, "index.html");
            if (currentApkVc > 0L && savedApkVc > 0L && currentApkVc > savedApkVc) {
                // Newer native APK installed — clear older OTA folder so new APK built-in bundle runs!
                prefs.edit().remove("active_ota_build_id").remove("active_ota_apk_vc").commit();
                return;
            }
            if (savedApkVc > 0L && indexFile.exists() && indexFile.length() > 200 && getBridge() != null) {
                getBridge().setServerBasePath(liveDir.getAbsolutePath());
            }
        } catch (Exception ignored) {
        }
    }

    private void enableMixedContentAudioInWebView() {
        try {
            if (getBridge() != null && getBridge().getWebView() != null) {
                WebSettings ws = getBridge().getWebView().getSettings();
                ws.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
                ws.setMediaPlaybackRequiresUserGesture(false);
            }
        } catch (Exception ignored) {
        }
    }

    private void installOfflineFallbackWebViewClient() {
        try {
            if (getBridge() == null) return;
            getBridge().setWebViewClient(new BridgeWebViewClient(getBridge()) {
                @Override
                public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                    if (request != null && request.isForMainFrame() && !fellBackToOfflineBundle) {
                        Uri failingUri = request.getUrl();
                        String host = failingUri != null ? failingUri.getHost() : "";
                        if (host != null && !"localhost".equalsIgnoreCase(host) && !"127.0.0.1".equals(host)) {
                            fellBackToOfflineBundle = true;
                            String localUrl = getBridge().getLocalUrl();
                            if (localUrl != null && !localUrl.isEmpty()) {
                                view.loadUrl(localUrl);
                                return;
                            }
                        }
                    }
                    super.onReceivedError(view, request, error);
                }
            });
        } catch (Exception ignored) {
        }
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
            return "localhost".equalsIgnoreCase(host)
                || "127.0.0.1".equals(host)
                || "toptube.github.io".equalsIgnoreCase(host);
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
        activityInForeground = true;
        ZahedBackgroundAudioService.setAppInForeground(true);
        if (getWindow() != null && getWindow().getDecorView() != null) {
            getWindow().getDecorView().post(this::askBatteryExemptionOnce);
        } else {
            askBatteryExemptionOnce();
        }
        autoArmUnifiedServicesIfAllowed();
    }

    @Override
    public void onPause() {
        activityInForeground = false;
        super.onPause();
    }

    private void askBatteryExemptionOnce() {
        try {
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) return;
            if (!activityInForeground || isFinishing() || isDestroyed()) return;
            SharedPreferences prefs = getSharedPreferences("zahed_native_prefs", MODE_PRIVATE);
            PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
            if (pm == null) return;
            if (pm.isIgnoringBatteryOptimizations(getPackageName())) {
                if (!prefs.getBoolean("battery_exemption_asked_v3", false)) {
                    prefs.edit().putBoolean("battery_exemption_asked_v3", true).apply();
                }
                return;
            }
            long now = System.currentTimeMillis();
            long lastAskedMs = prefs.getLong("battery_exemption_last_asked_ms", 0L);
            long threeDaysMs = 3L * 24L * 60L * 60L * 1000L;
            if (lastAskedMs > 0L && (now - lastAskedMs) < threeDaysMs) return;
            prefs.edit().putLong("battery_exemption_last_asked_ms", now).apply();
            Intent intent = new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS);
            intent.setData(Uri.parse("package:" + getPackageName()));
            startActivity(intent);
        } catch (Exception ignored) {
        }
    }

    private void autoArmUnifiedServicesIfAllowed() {
        try {
            SharedPreferences prefs = getSharedPreferences("zahed_native_prefs", MODE_PRIVATE);
            boolean canOverlay = Settings.canDrawOverlays(this);
            boolean userDisabledJewel = prefs.getBoolean("floating_jewel_user_disabled", false);
            boolean wantBg = prefs.getBoolean("bg_service_enabled", false);

            if (canOverlay && !userDisabledJewel) {
                prefs.edit()
                    .putBoolean("bg_service_enabled", true)
                    .putBoolean("floating_jewel_enabled", true)
                    .commit();
                ZahedBackgroundAudioService.isBackgroundAudioActive = true;
                ZahedBackgroundAudioService.isJewelOverlayActive = true;
                ZahedBackgroundAudioService.ensureStarted(this);
                ZahedBackgroundAudioService.reloadConfigFromPrefs();
            } else if (wantBg) {
                ZahedBackgroundAudioService.isBackgroundAudioActive = true;
                ZahedBackgroundAudioService.ensureStarted(this);
            }
        } catch (Exception ignored) {
        }
    }

    @Override
    public void onStop() {
        // Ensure Foreground Service is started BEFORE super.onStop() while Activity is still foreground!
        if (ZahedBackgroundAudioService.isAnyAudioPlaying(this)) {
            ZahedBackgroundAudioService.ensureStarted(this);
        }
        autoArmUnifiedServicesIfAllowed();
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
        // Capture deep-link callback BEFORE super.onNewIntent so SharedPreferences & direct event
        // are already ready the exact millisecond Capacitor resumes the WebView!
        captureShortcutRoute(intent);
        super.onNewIntent(intent);
        setIntent(intent);
    }

    private void captureShortcutRoute(Intent intent) {
        if (intent == null) return;
        SharedPreferences prefs = getSharedPreferences("zahed_native_prefs", MODE_PRIVATE);
        String route = intent.getStringExtra("zahed_route");
        if (route != null && !route.isEmpty()) {
            prefs.edit().putString("pending_route", route).commit();
        }
        Uri data = intent.getData();
        if (data != null && "alzahid".equalsIgnoreCase(data.getScheme()) && "auth-callback".equalsIgnoreCase(data.getHost())) {
            String callbackUrl = data.toString();
            prefs.edit().putString("pending_auth_callback", callbackUrl).commit();
            ZahedNativePlugin.notifyAuthCallbackReceived(callbackUrl);
        }
    }
}
`;

  // ZahedAlarmReceiver.java — يطلق تنبيهات العبادات من غير أي عملية أو WebView
  const alarmReceiverJava = `package com.alzahid.encyclopedia;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.media.AudioAttributes;
import android.net.Uri;
import android.os.Build;
import org.json.JSONObject;

public class ZahedAlarmReceiver extends BroadcastReceiver {
    public static final String ACTION_WORSHIP_ALERT = "com.alzahid.encyclopedia.ACTION_WORSHIP_ALERT";

    @Override
    public void onReceive(Context ctx, Intent intent) {
        if (intent == null) return;
        String raw = intent.getStringExtra("payload");
        if (raw == null) return;
        try {
            JSONObject o = new JSONObject(raw);
            String channelId = o.optString("channelId", "alzahid_adhkar_v1");
            int notifId = o.optInt("id", 41000);
            ensureChannel(ctx, channelId);

            Intent open = new Intent(ctx, MainActivity.class);
            open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP);
            String route = o.optString("route", "");
            if (!route.isEmpty()) open.putExtra("zahed_route", route);

            int piFlags = PendingIntent.FLAG_UPDATE_CURRENT
                | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0);
            PendingIntent openPi = PendingIntent.getActivity(ctx, notifId, open, piFlags);

            Notification.Builder b = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                ? new Notification.Builder(ctx, channelId)
                : new Notification.Builder(ctx);
            b.setContentTitle(o.optString("title", "موسوعة الزاهد"))
                .setContentText(o.optString("body", ""))
                .setSmallIcon(R.drawable.ic_stat_zahed)
                .setAutoCancel(true)
                .setContentIntent(openPi)
                .setCategory(Notification.CATEGORY_REMINDER)
                .setVisibility(Notification.VISIBILITY_PUBLIC)
                .setStyle(new Notification.BigTextStyle().bigText(o.optString("body", "")));

            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
                b.setPriority(Notification.PRIORITY_HIGH).setDefaults(Notification.DEFAULT_ALL);
            }

            NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm != null) nm.notify(notifId, b.build());
        } catch (Exception ignored) {
        }
    }

    private void ensureChannel(Context ctx, String channelId) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return;
        try {
            NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm == null || nm.getNotificationChannel(channelId) != null) return;
            NotificationChannel ch = new NotificationChannel(
                channelId,
                "تنبيهات العبادات — موسوعة الزاهد",
                NotificationManager.IMPORTANCE_HIGH
            );
            ch.setDescription("الأذان والإقامة وأذكار الصباح والمساء");
            ch.setShowBadge(true);
            ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            if ("alzahid_adhan_v1".equals(channelId)) {
                ch.setSound(rawSound(ctx, "adhan"), audioAttrs());
            } else if ("alzahid_adhan_fajr_v1".equals(channelId)) {
                ch.setSound(rawSound(ctx, "adhan_fajr"), audioAttrs());
            }
            ch.enableVibration(true);
            nm.createNotificationChannel(ch);
        } catch (Exception ignored) {
        }
    }

    private AudioAttributes audioAttrs() {
        return new AudioAttributes.Builder()
            .setUsage(AudioAttributes.USAGE_NOTIFICATION)
            .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
            .build();
    }

    private Uri rawSound(Context ctx, String name) {
        return Uri.parse("android.resource://" + ctx.getPackageName() + "/raw/" + name);
    }
}
`;

  // ZahedWorshipAlarmScheduler.java — setAlarmClock للأذان/الإقامة/الصيام، setExactAndAllowWhileIdle للأذكار
  const worshipAlarmSchedulerJava = `package com.alzahid.encyclopedia;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import org.json.JSONArray;
import org.json.JSONObject;

public final class ZahedWorshipAlarmScheduler {
    public static final String PREFS = "zahed_native_prefs";
    private static final String KEY_ITEMS = "scheduled_worship_alarms_json";

    private ZahedWorshipAlarmScheduler() {
    }

    private static PendingIntent existingPi(Context ctx, int id) {
        Intent i = new Intent(ctx, ZahedAlarmReceiver.class);
        i.setAction(ZahedAlarmReceiver.ACTION_WORSHIP_ALERT);
        int flags = PendingIntent.FLAG_NO_CREATE
            | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0);
        return PendingIntent.getBroadcast(ctx, id, i, flags);
    }

    public static void cancelAll(Context ctx) {
        try {
            AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
            JSONArray arr = new JSONArray(
                ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString(KEY_ITEMS, "[]")
            );
            if (am != null) {
                for (int i = 0; i < arr.length(); i++) {
                    JSONObject o = arr.optJSONObject(i);
                    if (o == null) continue;
                    PendingIntent pi = existingPi(ctx, o.optInt("id", 0));
                    if (pi != null) am.cancel(pi);
                }
            }
        } catch (Exception ignored) {
        }
        try {
            ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().remove(KEY_ITEMS).apply();
        } catch (Exception ignored) {
        }
    }

    public static int schedule(Context ctx, JSONArray items) {
        cancelAll(ctx);
        if (items == null) return 0;
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return 0;
        long now = System.currentTimeMillis();
        int count = 0;
        JSONArray kept = new JSONArray();
        int piFlags = PendingIntent.FLAG_UPDATE_CURRENT
            | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0);

        for (int i = 0; i < items.length(); i++) {
            JSONObject o = items.optJSONObject(i);
            if (o == null) continue;
            long fireAt = o.optLong("fireAtMs", 0L);
            if (fireAt <= now + 3000L) continue;
            int id = o.optInt("id", 41000 + i);
            boolean critical = o.optBoolean("critical", true);
            try {
                Intent intent = new Intent(ctx, ZahedAlarmReceiver.class);
                intent.setAction(ZahedAlarmReceiver.ACTION_WORSHIP_ALERT);
                intent.putExtra("payload", o.toString());
                PendingIntent pi = PendingIntent.getBroadcast(ctx, id, intent, piFlags);
                if (critical) {
                    Intent show = new Intent(ctx, MainActivity.class);
                    show.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
                    PendingIntent showPi = PendingIntent.getActivity(ctx, id, show, piFlags);
                    am.setAlarmClock(new AlarmManager.AlarmClockInfo(fireAt, showPi), pi);
                } else {
                    am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, fireAt, pi);
                }
                kept.put(o);
                count++;
            } catch (Exception e) {
                try {
                    Intent intent = new Intent(ctx, ZahedAlarmReceiver.class);
                    intent.setAction(ZahedAlarmReceiver.ACTION_WORSHIP_ALERT);
                    intent.putExtra("payload", o.toString());
                    PendingIntent pi = PendingIntent.getBroadcast(ctx, id, intent, piFlags);
                    am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, fireAt, pi);
                    kept.put(o);
                    count++;
                } catch (Exception ignored) {
                }
            }
        }
        try {
            ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
                .putString(KEY_ITEMS, kept.toString()).apply();
        } catch (Exception ignored) {
        }
        return count;
    }

    /** بعد إعادة تشغيل الموبايل: الإنذارات بتتمسح من النظام، فبنعيد تسليحها من القائمة المحفوظة بدون فتح التطبيق */
    public static void reschedulePersisted(Context ctx) {
        try {
            String raw = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString(KEY_ITEMS, "[]");
            JSONArray arr = new JSONArray(raw);
            if (arr.length() > 0) schedule(ctx, arr);
        } catch (Exception ignored) {
        }
    }
}
`;

  const keepAliveJobJava = `package com.alzahid.encyclopedia;

import android.app.job.JobInfo;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.app.job.JobService;
import android.content.ComponentName;
import android.content.Context;

public class ZahedKeepAliveJobService extends JobService {
    public static final int JOB_ID = 4319;
    private static final long PERIOD_MS = 15 * 60_000L;

    @Override
    public boolean onStartJob(JobParameters params) {
        try {
            ZahedBackgroundAudioService.ensureStarted(this);
            ZahedBackgroundAudioService.scheduleKeepAliveWatchdog(this, 60_000L);
        } catch (Exception ignored) {
        }
        schedule(this);
        jobFinished(params, false);
        return false;
    }

    @Override
    public boolean onStopJob(JobParameters params) {
        schedule(this);
        return true;
    }

    public static void schedule(Context ctx) {
        try {
            JobScheduler js = (JobScheduler) ctx.getSystemService(Context.JOB_SCHEDULER_SERVICE);
            if (js == null) return;
            ComponentName cn = new ComponentName(ctx.getPackageName(), ZahedKeepAliveJobService.class.getName());
            JobInfo.Builder builder = new JobInfo.Builder(JOB_ID, cn)
                .setPeriodic(PERIOD_MS)
                .setPersisted(true)
                .setRequiredNetworkType(JobInfo.NETWORK_TYPE_NONE);
            js.schedule(builder.build());
        } catch (Exception ignored) {
        }
    }
}
`;

  fs.writeFileSync(path.join(JAVA_PKG_DIR, 'ZahedBackgroundAudioService.java'), unifiedServiceJava, 'utf8');
  fs.writeFileSync(path.join(JAVA_PKG_DIR, 'ZahedBootReceiver.java'), bootReceiverJava, 'utf8');
  fs.writeFileSync(path.join(JAVA_PKG_DIR, 'ZahedNativePlugin.java'), nativePluginJava, 'utf8');
  fs.writeFileSync(path.join(JAVA_PKG_DIR, 'MainActivity.java'), mainActivityJava, 'utf8');
  fs.writeFileSync(path.join(JAVA_PKG_DIR, 'ZahedAlarmReceiver.java'), alarmReceiverJava, 'utf8');
  fs.writeFileSync(path.join(JAVA_PKG_DIR, 'ZahedWorshipAlarmScheduler.java'), worshipAlarmSchedulerJava, 'utf8');
  fs.writeFileSync(path.join(JAVA_PKG_DIR, 'ZahedKeepAliveJobService.java'), keepAliveJobJava, 'utf8');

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

async function applyLiveAppUrlIfConfigured() {
  // Always use the instant, 100% reliable built-in local bundle unless a verified production HTTPS LIVE_APP_URL is explicitly provided!
  const rawUrl = (process.env.LIVE_APP_URL || '').trim();
  if (!rawUrl || rawUrl.toLowerCase() === 'offline') {
    console.log('[Al-Zahid APK] Using instant built-in local offline/online web bundle (zero remote boot hang).');
    return;
  }
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') {
      console.warn('[Al-Zahid APK] Skipping non-HTTPS LIVE_APP_URL:', rawUrl);
      return;
    }
    // Safety verification: ensure remote URL actually serves a compiled production build (NOT raw /src/main.tsx!)
    const probe = await fetch(parsed.href, { signal: AbortSignal.timeout(12_000) });
    const html = probe.ok ? await probe.text() : '';
    if (!probe.ok || html.includes('/src/main.tsx') || html.includes('%BASE_URL%')) {
      console.warn('[Al-Zahid APK] Remote LIVE_APP_URL is not serving a compiled build — keeping built-in local bundle.');
      return;
    }
    const capAssetsConfig = path.join(APP_MAIN, 'assets', 'capacitor.config.json');
    if (!fs.existsSync(capAssetsConfig)) return;
    const cfg = JSON.parse(fs.readFileSync(capAssetsConfig, 'utf8'));
    cfg.server = {
      ...(cfg.server || {}),
      url: parsed.href,
      cleartext: false,
      allowNavigation: [parsed.hostname, `*.${parsed.hostname}`],
    };
    fs.writeFileSync(capAssetsConfig, JSON.stringify(cfg, null, 2), 'utf8');
    console.log(`[Al-Zahid APK] Enabled verified live updates from: ${cfg.server.url}`);
  } catch {
    console.warn('[Al-Zahid APK] Could not verify LIVE_APP_URL — keeping built-in local bundle.');
  }
}

async function main() {
  patchAndroidManifest();
  patchFilePathsXml();
  patchAppVersionGradle();
  patchArabicStrings();
  copyLauncherAndNotificationIcons();
  writeNativeAndroidSources();
  await applyLiveAppUrlIfConfigured();
  await bundleOfflineAdhanAudio();
  console.log('[Al-Zahid APK] Full Native Android project is ready for Gradle APK build.');
}

main().catch((err) => {
  console.error('[Al-Zahid APK] Setup failed:', err);
  process.exit(1);
});
