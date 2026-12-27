# موسوعة الزاهد الإسلامية الشاملة | Al-Zahid Islamic Knowledge Encyclopedia

موسوعة إسلامية ومعرفية شاملة بـ **٩ لغات عالمية** (العربية، الإنجليزية، الإسبانية، الفرنسية، الهولندية، الألمانية، التركية، الإندونيسية، الإيطالية)، تعمل على **الويب (PWA)** و**الأندرويد (Capacitor APK)** و**سطح المكتب (Windows & Linux Electron)**.

## أبرز الأقسام والمميزات
- **المصحف الشريف** (القراءة والتلاوة والتفسير وتدقيق التلاوة والتتبع).
- **السنة النبوية، الأذكار اليومية، ومواقيت الصلاة والأذان** (مع دعم العمل أوفلاين وفي الخلفية).
- **الراديو الإسلامي المباشر** والمكتبة الصوتية للعلماء.
- **موسوعة اليقين والبراهين** ومكتبة كبار العلماء.
- **حاسبة المواريث الشرعية والزكاة** وموسوعة البراعم للأطفال.
- **تطبيق الأندرويد وسطح المكتب** مع جوهرة الزاهد العائمة فوق التطبيقات والأذان التلقائي.

## المتطلبات التقنية
- **Node.js `>= 22.18.0`** (يدعم تشغيل `server.ts` مباشرة بدون خطوة تجميع منفصلة للخادم).
- **اختياري:** تثبيت `ffmpeg` في بيئة الخادم لتفعيل التفريغ الصوتي للبث المباشر (في حال غيابه يعمل الخادم بشكل طبيعي مع ردّ بديل منظم).

## التشغيل والتطوير
```bash
# تثبيت الحزم
npm install --legacy-peer-deps

# تشغيل بيئة التطوير (واجهة + خادم Express على المنفذ 3000)
npm run dev

# فحص الأنواع (TypeScript)
npm run lint

# بناء الإنتاج للويب (خادم Node/Express)
npm run build
npm start
```

## أوامر البناء للمنصات المختلفة
| المنصة | الأمر | المسار الأساسي (`VITE_BASE_PATH`) |
| --- | --- | --- |
| خادم الويب (Cloud Run / Node) | `npm run build` | `/` |
| GitHub Pages (`toptube.github.io/Alzahid-`) | `npm run build:pages` | `/Alzahid-/` |
| تطبيق الأندرويد / سطح المكتب / حزمة OTA | `npm run build:relative` | `./` |
| تجهيز مشروع الأندرويد | `npm run android:prepare` | `./` |
| تجهيز حزمة سطح المكتب | `npm run desktop:prepare` | `./` |
| تنظيف مخرجات البناء | `npm run clean` | — |

## روابط التحميل المباشرة الثابتة
- **Android APK:** `https://github.com/Toptube/Alzahid-/releases/download/android-latest/Al-Zahid-Android.apk`
- **Windows Setup:** `https://github.com/Toptube/Alzahid-/releases/download/desktop-latest/Al-Zahid-Windows-Setup.exe`
- **Windows Portable:** `https://github.com/Toptube/Alzahid-/releases/download/desktop-latest/Al-Zahid-Windows-Portable.exe`
- **Linux AppImage:** `https://github.com/Toptube/Alzahid-/releases/download/desktop-latest/Al-Zahid-Linux.AppImage`
- **Linux DEB:** `https://github.com/Toptube/Alzahid-/releases/download/desktop-latest/Al-Zahid-Linux.deb`

## المتغيرات البيئية
راجع ملف `.env.example` لمعرفة المتغيرات الاختيارية والأساسية المطلوبة على الخادم (مثل `GEMINI_API_KEY` و `APP_URL` و `ALLOWED_ORIGINS`). لا تُضمَّن أي مفاتيح سرية داخل المستودع.
