import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Download, Share2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { buildAbsoluteShareUrl, buildCleanPath } from '../lib/cleanRoutes';
import { openQuickShareSheet } from '../components/common/QuickShareControls';
import type { AppRoute } from '../types/zahed';

type CardFormat = 'square' | 'portrait';
type CardThemeId = 'petrol' | 'parchment' | 'midnight';

interface PromoSectionPreset {
  id: string;
  labelAr: string;
  labelEn: string;
  kickerAr: string;
  kickerEn: string;
  headlineAr: string;
  headlineEn: string;
  bodyAr: string;
  bodyEn: string;
  ctaAr: string;
  ctaEn: string;
  route: AppRoute;
}

const PROMO_PRESETS: PromoSectionPreset[] = [
  {
    id: 'quran',
    labelAr: 'المصحف الشريف',
    labelEn: 'Noble Mushaf',
    kickerAr: 'موسوعة القرآن الكريم · الزاهد',
    kickerEn: 'Al-Zahid · Noble Quran',
    headlineAr: 'اقرأ واستمع وتدبّر كتاب الله بصفاء',
    headlineEn: 'Read, Listen & Reflect Upon the Noble Quran',
    bodyAr: 'المصحف بالرسم العثماني مع التفسير الميسّر، خواطر الشعراوي، خطة الختمة، والتحميل أوفلاين.',
    bodyEn: 'Uthmani Mushaf script with verified Tafsir, Khatmah planner, and offline listening.',
    ctaAr: 'افتح المصحف مباشرة',
    ctaEn: 'Open the Mushaf Directly',
    route: { view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' },
  },
  {
    id: 'inheritance',
    labelAr: 'حاسبة المواريث',
    labelEn: 'Inheritance Calculator',
    kickerAr: 'الفقه والشريعة · أداة شرعية دقيقة',
    kickerEn: 'Al-Zahid · Islamic Inheritance',
    headlineAr: 'احسب المواريث الشرعية بدقة وشرح واضح',
    headlineEn: 'Calculate Islamic Inheritance with Clarity',
    bodyAr: 'حساب فوري للأنصبة والتركة وفق الضوابط الشرعية المعتمدة مع بيان دليل كل وارث وحالات الحجب والعول.',
    bodyEn: 'Accurate Shariah inheritance calculation with clear heir shares and scholarly explanation.',
    ctaAr: 'جرّب حاسبة المواريث مجاناً',
    ctaEn: 'Try the Calculator Free',
    route: { view: 'inheritance' },
  },
  {
    id: 'zakah',
    labelAr: 'حاسبة الزكاة',
    labelEn: 'Zakah Calculator',
    kickerAr: 'الفقه والشريعة · حساب النصاب',
    kickerEn: 'Al-Zahid · Zakah Calculator',
    headlineAr: 'احسب زكاة مالك والذهب والمدخرات في ثوانٍ',
    headlineEn: 'Calculate Your Zakah Accurately in Seconds',
    bodyAr: 'حاسبة ميسّرة لنصاب الذهب والفضة والأموال والأسهم والزروع مع إرشاد فقهي مبسّط.',
    bodyEn: 'Simple Nisab & Zakah calculator for savings, gold, stocks, and business assets.',
    ctaAr: 'احسب زكاتك الآن',
    ctaEn: 'Calculate Your Zakah Now',
    route: { view: 'zakah' },
  },
  {
    id: 'radio',
    labelAr: 'الراديو الإسلامي المباشر',
    labelEn: 'Live Islamic Radio',
    kickerAr: 'بث مباشر متواصل · +١٥٣ محطة موثّقة',
    kickerEn: 'Al-Zahid · 153+ Verified Live Stations',
    headlineAr: 'إذاعة القرآن الكريم وأجمل الإذاعات الإسلامية',
    headlineEn: 'Live Quran & Islamic Radio Worldwide',
    bodyAr: 'استمع لأكثر من ١٥٣ إذاعة موثّقة من مصر ومكة والمدينة مع إمكانية تسجيل المقاطع والتفريغ النصي المباشر.',
    bodyEn: '153+ verified live Quran stations with instant audio recording and live transcription.',
    ctaAr: 'استمع للبث المباشر الآن',
    ctaEn: 'Listen Live Now',
    route: { view: 'radio' },
  },
  {
    id: 'memorization',
    labelAr: 'مدرّب الحفظ والتسميع',
    labelEn: 'Quran Memorization Trainer',
    kickerAr: 'موسوعة القرآن الكريم · تسميع ذكي ومجاني',
    kickerEn: 'Al-Zahid · Hifz & Recitation Trainer',
    headlineAr: 'احفظ القرآن وسمّع بصوتك مجاناً وبدقة فورية',
    headlineEn: 'Memorize & Test Your Recitation Free',
    bodyAr: 'تكرار الآيات، إخفاء الكلمات التدريجي، التسميع الصوتي المباشر، وجدول المراجعة المتباعدة.',
    bodyEn: 'Verse repeat loops, progressive word-hide, live voice check, and spaced repetition.',
    ctaAr: 'ابدأ التسميع الآن',
    ctaEn: 'Start Practicing Now',
    route: { view: 'memorization' },
  },
  {
    id: 'yalla',
    labelAr: 'براعم الزاهد — يلا نلعب',
    labelEn: 'Al-Zahid Buds — Let’s Play',
    kickerAr: 'عالم آمن وهادف لأطفالنا',
    kickerEn: 'Al-Zahid Buds · Safe Islamic Games',
    headlineAr: '١٢ لعبة إسلامية تفاعلية تعلّم طفلك بحب',
    headlineEn: '12 Joyful Islamic Learning Games for Kids',
    bodyAr: 'مراحل متدرّجة، ١٠ مستويات وأوسمة إنجاز، ربط بسور الحفظ، وقصص الأنبياء مع شهادة بطل للأطفال.',
    bodyEn: 'Progressive stages, 10 XP levels, badges, Prophet stories, and a printable Kid Hero Certificate.',
    ctaAr: 'افتح عالم براعم الزاهد',
    ctaEn: 'Open Al-Zahid Buds',
    route: { view: 'encyclopedia', slug: 'buds', branchId: 'yalla-nalab' },
  },
  {
    id: 'scholars',
    labelAr: 'مكتبة كبار العلماء',
    labelEn: 'Grand Scholars Library',
    kickerAr: '١٣ موسوعة علمية · منهج الأزهر الوسطي',
    kickerEn: 'Al-Zahid · 13 Grand Scholars Encyclopedias',
    headlineAr: 'كنوز كبار علماء الأزهر والأمة في مكان واحد',
    headlineEn: 'Treasures of 13 Grand Islamic Scholars',
    bodyAr: 'الشعراوي، مصطفى محمود، الإمام الطيب، النووي، الغزالي، شلتوت، وسيد سابق مع أداة المقارنة العلمية.',
    bodyEn: 'Explore Al-Shaarawi, Mustafa Mahmoud, Al-Tayeb, An-Nawawi, Al-Ghazali, and side-by-side comparison.',
    ctaAr: 'تصفّح مكتبة كبار العلماء',
    ctaEn: 'Explore the Scholars Library',
    route: { view: 'encyclopedia', slug: 'library' },
  },
  {
    id: 'companion',
    labelAr: 'رفيق الصباح والنوم',
    labelEn: 'Morning & Sleep Companion',
    kickerAr: 'أذكار وسكينة بضغطة واحدة',
    kickerEn: 'Al-Zahid · Daily Serenity',
    headlineAr: 'أذكار الصباح والنوم مع سورة الملك ويس',
    headlineEn: 'Morning & Sleep Adhkar with Smart Sleep Timer',
    bodyAr: 'تجميعة هادئة للأذكار المأثورة مع تلاوة خاشعة ومؤقّت نوم ذكي يغلق الصوت تلقائياً برفق.',
    bodyEn: 'Essential authentic Adhkar paired with soothing Quran recitation and a gentle fade-out timer.',
    ctaAr: 'افتح رفيق الصباح والنوم',
    ctaEn: 'Open Companion Mode',
    route: { view: 'companion' },
  },
  {
    id: 'family',
    labelAr: 'تحدّي الأسرة الأسبوعي',
    labelEn: 'Weekly Family Challenge',
    kickerAr: 'حلقة الأسرة والقرآن',
    kickerEn: 'Al-Zahid · Family Circle',
    headlineAr: 'اجمع أسرتك كل أسبوع على مسابقة وورد قرآني',
    headlineEn: 'Bring Your Family Together Every Week',
    bodyAr: 'مسابقة عائلية موثّقة، ورد أسبوعي مشترك، وشهادة تقدير أنيقة باسم الأسرة جاهزة للمشاركة.',
    bodyEn: 'Verified weekly family quiz, shared worship goals, and a downloadable Family Certificate.',
    ctaAr: 'ابدأ تحدّي أسرتك اليوم',
    ctaEn: 'Start Your Family Challenge',
    route: { view: 'family_challenge' },
  },
  {
    id: 'home',
    labelAr: 'منصة الزاهد الشاملة',
    labelEn: 'Al-Zahid Complete Platform',
    kickerAr: '٣٥ موسوعة إسلامية بـ ٩ لغات · مجانية بالكامل',
    kickerEn: '35 Islamic Encyclopedias · 9 Languages · Free',
    headlineAr: 'الزاهد — موسوعة المعرفة الإسلامية المتكاملة',
    headlineEn: 'Al-Zahid — The Complete Islamic Knowledge Platform',
    bodyAr: 'القرآن الكريم، السنة، الفقه والمواريث والزكاة، الراديو الإسلامي، براعم الزاهد، ومكتبة كبار العلماء.',
    bodyEn: 'Quran, Hadith, Fiqh, Inheritance & Zakah calculators, Live Radio, Buds, and Grand Scholars.',
    ctaAr: 'اكتشف منصة الزاهد الآن',
    ctaEn: 'Explore Al-Zahid Now',
    route: { view: 'home' },
  },
];

const CARD_THEMES: Record<
  CardThemeId,
  {
    labelAr: string;
    labelEn: string;
    bgTop: string;
    bgBottom: string;
    border: string;
    accent: string;
    title: string;
    body: string;
    muted: string;
    ctaBg: string;
    ctaText: string;
  }
> = {
  petrol: {
    labelAr: 'بترولي وذهبي',
    labelEn: 'Petrol & Gold',
    bgTop: '#0d2f3b',
    bgBottom: '#082029',
    border: '#c7a45c',
    accent: '#dfc180',
    title: '#fbf8f1',
    body: '#d8e3e6',
    muted: '#9ab4bc',
    ctaBg: '#c7a45c',
    ctaText: '#091f28',
  },
  parchment: {
    labelAr: 'ورقي دافئ',
    labelEn: 'Archival Cream',
    bgTop: '#f8f4ec',
    bgBottom: '#efe8da',
    border: '#b58f47',
    accent: '#8f6c28',
    title: '#0d2f3b',
    body: '#37474d',
    muted: '#64747a',
    ctaBg: '#0d2f3b',
    ctaText: '#fbf8f1',
  },
  midnight: {
    labelAr: 'ليلي هادئ',
    labelEn: 'Midnight Slate',
    bgTop: '#141d24',
    bgBottom: '#0b1116',
    border: '#b89650',
    accent: '#d8b770',
    title: '#f5f4ef',
    body: '#cbd5dc',
    muted: '#8b9ba6',
    ctaBg: '#d8b770',
    ctaText: '#0d151b',
  },
};

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let line = words[0];
  for (let i = 1; i < words.length; i += 1) {
    const candidate = `${line} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      line = candidate;
    } else {
      lines.push(line);
      line = words[i];
    }
  }
  lines.push(line);
  return lines;
}

function drawPromoCanvas(
  canvas: HTMLCanvasElement,
  opts: {
    format: CardFormat;
    themeId: CardThemeId;
    isAr: boolean;
    kicker: string;
    headline: string;
    body: string;
    cta: string;
    cleanPath: string;
  }
) {
  const W = 1080;
  const H = opts.format === 'square' ? 1080 : 1350;
  canvas.width = W;
  canvas.height = H;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const th = CARD_THEMES[opts.themeId];

  // Calm architectural vertical gradient
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, th.bgTop);
  grad.addColorStop(1, th.bgBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Subtle double architectural frame
  ctx.strokeStyle = th.border;
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 42, W - 84, H - 84);
  ctx.globalAlpha = 0.35;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(58, 58, W - 116, H - 116);
  ctx.globalAlpha = 1;

  // Brand top mark
  ctx.textAlign = 'center';
  ctx.fillStyle = th.accent;
  ctx.font = '700 34px "Amiri", "IBM Plex Sans Arabic", serif';
  ctx.fillText(opts.isAr ? 'الزاهد · Al-Zahid' : 'Al-Zahid · الزاهد', W / 2, 134);

  // Thin center divider
  ctx.strokeStyle = th.border;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 110, 162);
  ctx.lineTo(W / 2 + 110, 162);
  ctx.stroke();

  // Kicker
  ctx.fillStyle = th.muted;
  ctx.font = '600 28px "IBM Plex Sans Arabic", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(opts.kicker, W / 2, opts.format === 'square' ? 245 : 295);

  // Headline
  ctx.fillStyle = th.title;
  ctx.font = '700 66px "Amiri", "IBM Plex Sans Arabic", serif';
  const headlineLines = wrapCanvasText(ctx, opts.headline, W - 180);
  let y = opts.format === 'square' ? 355 : 430;
  for (const line of headlineLines.slice(0, 3)) {
    ctx.fillText(line, W / 2, y);
    y += 88;
  }

  // Body
  ctx.fillStyle = th.body;
  ctx.font = '500 34px "IBM Plex Sans Arabic", "Plus Jakarta Sans", sans-serif';
  const bodyLines = wrapCanvasText(ctx, opts.body, W - 200);
  y += 28;
  for (const line of bodyLines.slice(0, 4)) {
    ctx.fillText(line, W / 2, y);
    y += 54;
  }

  // CTA Button Block
  const btnW = 540;
  const btnH = 84;
  const btnX = (W - btnW) / 2;
  const btnY = H - (opts.format === 'square' ? 255 : 295);
  ctx.fillStyle = th.ctaBg;
  ctx.beginPath();
  ctx.roundRect(btnX, btnY, btnW, btnH, 16);
  ctx.fill();

  ctx.fillStyle = th.ctaText;
  ctx.font = '700 32px "IBM Plex Sans Arabic", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(opts.cta, W / 2, btnY + 53);

  // Clean direct path footer
  ctx.fillStyle = th.muted;
  ctx.font = '600 26px "Plus Jakarta Sans", monospace';
  ctx.fillText(
    opts.cleanPath === '/' ? 'al-zahid' : `al-zahid${opts.cleanPath}`,
    W / 2,
    H - 110
  );
}

export const PromoCardsPage: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  const [presetId, setPresetId] = useState<string>(PROMO_PRESETS[0].id);
  const [format, setFormat] = useState<CardFormat>('square');
  const [themeId, setThemeId] = useState<CardThemeId>('petrol');
  const [customHeadline, setCustomHeadline] = useState<string>('');
  const [customBody, setCustomBody] = useState<string>('');
  const [copiedPost, setCopiedPost] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const preset = useMemo(
    () => PROMO_PRESETS.find((p) => p.id === presetId) || PROMO_PRESETS[0],
    [presetId]
  );

  const effectiveHeadline = customHeadline.trim() || (isAr ? preset.headlineAr : preset.headlineEn);
  const effectiveBody = customBody.trim() || (isAr ? preset.bodyAr : preset.bodyEn);
  const effectiveKicker = isAr ? preset.kickerAr : preset.kickerEn;
  const effectiveCta = isAr ? preset.ctaAr : preset.ctaEn;
  const cleanPath = buildCleanPath(preset.route);
  const fullUrl = buildAbsoluteShareUrl(preset.route);

  useEffect(() => {
    if (!canvasRef.current) return;
    drawPromoCanvas(canvasRef.current, {
      format,
      themeId,
      isAr,
      kicker: effectiveKicker,
      headline: effectiveHeadline,
      body: effectiveBody,
      cta: effectiveCta,
      cleanPath,
    });
  }, [format, themeId, isAr, effectiveKicker, effectiveHeadline, effectiveBody, effectiveCta, cleanPath]);

  const handleSelectPreset = (id: string) => {
    setPresetId(id);
    setCustomHeadline('');
    setCustomBody('');
  };

  const handleDownloadPng = () => {
    if (!canvasRef.current) return;
    const link = document.createElement('a');
    link.download = `al-zahid-${preset.id}-${format}.png`;
    link.href = canvasRef.current.toDataURL('image/png');
    link.click();
  };

  const handleCopyPostText = async () => {
    const postText = [
      effectiveHeadline,
      '',
      effectiveBody,
      '',
      `${effectiveCta}:`,
      fullUrl,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(postText);
      setCopiedPost(true);
      window.setTimeout(() => setCopiedPost(false), 2000);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = postText;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        setCopiedPost(true);
        window.setTimeout(() => setCopiedPost(false), 2000);
      } finally {
        document.body.removeChild(ta);
      }
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-10">
      {/* Editorial Header */}
      <header className="border-b border-[var(--border-hairline)] pb-6 space-y-2 max-w-2xl">
        <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <span>{isAr ? 'النشر والتعريف بالمنصة' : 'Social Promotion Studio'}</span>
          <span aria-hidden="true">·</span>
          <span>{isAr ? 'جاهز لفيسبوك وواتساب' : 'Facebook & WhatsApp Ready'}</span>
        </div>
        <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
          {isAr ? 'بطاقات الدعاية الجاهزة للنشر' : 'Promo Social Cards Generator'}
        </h1>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          {isAr
            ? 'اختر أي قسم من أقسام الزاهد لتوليد بطاقة دعائية عالية الدقة مع نص منشور جاهز ورابط مباشر يعمل فوراً على فيسبوك وواتساب.'
            : 'Select any section of Al-Zahid to generate a crisp promotional graphic paired with ready-to-paste copy and its clean direct URL.'}
        </p>
      </header>

      {/* Balanced 2-Column Editorial Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6">
          {/* 1. Choose Section */}
          <div className="space-y-2">
            <label
              htmlFor="promo-section-select"
              className="block text-xs font-semibold text-[var(--text-muted)]"
            >
              {isAr ? '١. اختر القسم المراد الترويج له' : '1. Choose Section'}
            </label>
            <select
              id="promo-section-select"
              value={presetId}
              onChange={(e) => handleSelectPreset(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm font-semibold text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-gold)]"
            >
              {PROMO_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {isAr ? p.labelAr : p.labelEn}
                </option>
              ))}
            </select>
          </div>

          {/* 2. Format & Palette */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="block text-xs font-semibold text-[var(--text-muted)]">
                {isAr ? '٢. مقاس البطاقة' : '2. Card Size'}
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setFormat('square')}
                  className={`min-h-[40px] px-2.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                    format === 'square'
                      ? 'border-[var(--accent-gold)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                      : 'border-[var(--border-hairline)] text-[var(--text-secondary)]'
                  }`}
                >
                  {isAr ? 'منشور مربع' : 'Square 1:1'}
                </button>
                <button
                  type="button"
                  onClick={() => setFormat('portrait')}
                  className={`min-h-[40px] px-2.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                    format === 'portrait'
                      ? 'border-[var(--accent-gold)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                      : 'border-[var(--border-hairline)] text-[var(--text-secondary)]'
                  }`}
                >
                  {isAr ? 'حالة / عمودي' : 'Portrait 4:5'}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-semibold text-[var(--text-muted)]">
                {isAr ? '٣. الألوان' : '3. Palette'}
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {(Object.keys(CARD_THEMES) as CardThemeId[]).map((tid) => (
                  <button
                    key={tid}
                    type="button"
                    onClick={() => setThemeId(tid)}
                    className={`min-h-[40px] px-2 rounded-lg border text-[11px] font-semibold cursor-pointer transition-colors truncate ${
                      themeId === tid
                        ? 'border-[var(--accent-gold)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                        : 'border-[var(--border-hairline)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {isAr ? CARD_THEMES[tid].labelAr : CARD_THEMES[tid].labelEn}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 4. Optional Custom Copy */}
          <div className="space-y-3 pt-2 border-t border-[var(--border-hairline)]">
            <div className="space-y-1.5">
              <label
                htmlFor="promo-headline-input"
                className="block text-xs font-semibold text-[var(--text-muted)]"
              >
                {isAr ? 'العنوان الرئيسي (يمكنك تعديله)' : 'Headline (editable)'}
              </label>
              <input
                id="promo-headline-input"
                type="text"
                value={customHeadline}
                onChange={(e) => setCustomHeadline(e.target.value)}
                placeholder={isAr ? preset.headlineAr : preset.headlineEn}
                className="w-full min-h-[42px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-gold)]"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="promo-body-input"
                className="block text-xs font-semibold text-[var(--text-muted)]"
              >
                {isAr ? 'الوصف المختصر (يمكنك تعديله)' : 'Short description (editable)'}
              </label>
              <textarea
                id="promo-body-input"
                rows={3}
                value={customBody}
                onChange={(e) => setCustomBody(e.target.value)}
                placeholder={isAr ? preset.bodyAr : preset.bodyEn}
                className="w-full p-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-gold)] resize-none"
              />
            </div>
          </div>

          {/* Direct Clean Link Preview */}
          <div className="rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] px-3.5 py-2.5 text-xs">
            <span className="text-[var(--text-muted)] block mb-0.5">
              {isAr ? 'الرابط المباشر المرفق مع البوست:' : 'Direct link attached:'}
            </span>
            <span dir="ltr" className="font-mono text-[var(--accent-primary)] break-all">
              {fullUrl}
            </span>
          </div>

          {/* Primary Actions */}
          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={handleDownloadPng}
              className="w-full min-h-[44px] px-5 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:opacity-95 transition-opacity cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{isAr ? 'تحميل الصورة بجودة عالية (PNG)' : 'Download HD Image (PNG)'}</span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleCopyPostText}
                className="min-h-[42px] px-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copiedPost ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                <span>
                  {copiedPost
                    ? isAr
                      ? 'تم نسخ البوست!'
                      : 'Post Copied!'
                    : isAr
                      ? 'نسخ نص البوست والرابط'
                      : 'Copy Post & Link'}
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  openQuickShareSheet({
                    route: preset.route,
                    title: effectiveHeadline,
                    description: effectiveBody,
                  })
                }
                className="min-h-[42px] px-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>{isAr ? 'مشاركة واتساب / فيسبوك' : 'Share WhatsApp / FB'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Live Preview Column */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8">
          <div className="w-full max-w-[480px] rounded-xl overflow-hidden shadow-md border border-[var(--border-hairline)]">
            <canvas
              ref={canvasRef}
              className="w-full h-auto block"
              aria-label={effectiveHeadline}
            />
          </div>
          <p className="mt-4 text-xs text-[var(--text-muted)] text-center">
            {isAr
              ? 'معاينة فورية بدقة ١٠٨٠ بكسل — جاهزة للتحميل والمشاركة المباشرة.'
              : 'Live 1080px preview — ready to download and publish immediately.'}
          </p>
        </div>
      </div>
    </div>
  );
};
