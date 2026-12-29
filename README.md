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

## حماية واسترجاع مفتاح توقيع الأندرويد (`ANDROID_KEYSTORE_BASE64`)
لضمان تحديث تطبيق الأندرويد فوق النسخة المثبّتة عند جميع المستخدمين دون مطالبتهم بحذف التطبيق وإعادة تثبيته، يجب توقيع كل APK بنفس الشهادة دائماً. الـworkflow `.github/workflows/build-android-apk.yml` مبرمج على **الإيقاف الفوري بخطأ واضح** إذا لم يجد `ANDROID_KEYSTORE_BASE64` ولا نسخة الكاش (ولن يولّد مفتاحاً جديداً بصمت أبداً).

### خطوات استرجاع المفتاح من الكاش وحفظه دائماً في GitHub Secrets (مرة واحدة)
1. افتح مستودع المشروع على GitHub → تبويب **Actions** → اختر workflow باسم **`Build Al-Zahid Android APK`**.
2. اضغط **Run workflow** → فعّل خيار **`export_keystore = true`** → اضغط **Run workflow**.
3. بعد اكتمال خطوة التصدير، افتح صفحة التشغيل ونزّل الـartifact باسم **`signing-keystore-export`**.
4. فك ضغط الملف وافتح **`ANDROID_KEYSTORE_BASE64.txt`** وانسخ محتواه كاملاً (سطر واحد بدون مسافات).
5. افتح في المستودع: **Settings → Secrets and variables → Actions → New repository secret**:
   - **Name:** `ANDROID_KEYSTORE_BASE64`
   - **Secret:** الصق نص الـbase64 الذي نسخته، ثم اضغط **Add secret**.
6. **خطوة أمنية إلزامية:** ارجع فوراً إلى صفحة تشغيل الـAction واحذف الـartifact المسمى **`signing-keystore-export`** (ولا تتركه مرفوعاً أبداً)، واحذف النسخة المحمّلة من جهازك بعد التأكد من نجاح أول بناء باستخدام الـSecret ومطابقة بصمة **`SHA256`** في ملخص التشغيل.
7. ملاحظة حول الإصدار: يعتمد البناء على `versionCode = 370 + github.run_number` و`versionName = 2.17.<run_number>` ومعرّف الحزمة `com.alzahid.encyclopedia`. عدّاد `github.run_number` تصاعدي ولا يتصفّر حتى لو تم حذف التشغيلات القديمة، فقط تجنّب حذف أو إعادة تسمية ملف الـworkflow `.github/workflows/build-android-apk.yml`.

