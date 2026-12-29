import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Check,
  Copy,
  FileText,
  Landmark,
  Link2,
  Lock,
  Printer,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { buildAbsoluteShareUrl } from '../lib/cleanRoutes';
import type { KnowledgeLayerId, MethodologyTab } from '../types/zahed';

type PublicPolicyTab = 'charter' | 'ethics' | 'rights' | 'terms' | 'privacy';

function normalizePolicyTab(tab?: MethodologyTab): PublicPolicyTab {
  if (tab === 'ethics' || tab === 'rights' || tab === 'terms' || tab === 'privacy') {
    return tab;
  }
  if (tab === 'review') return 'rights';
  return 'charter';
}

const LAYER_IDS: KnowledgeLayerId[] = [
  'scripture',
  'tafsir_commentary',
  'fiqh_opinion',
  'editorial_summary',
  'human_sciences',
];

interface MethodologyPageProps {
  initialTab?: MethodologyTab;
}

export const MethodologyPage: React.FC<MethodologyPageProps> = ({
  initialTab = 'charter',
}) => {
  const { lang, t, navigate } = useApp();
  const isAr = lang === 'ar';
  const [activeTab, setActiveTab] = useState<PublicPolicyTab>(() =>
    normalizePolicyTab(initialTab)
  );
  const [copiedTab, setCopiedTab] = useState<string | null>(null);
  const [printAll, setPrintAll] = useState(false);

  useEffect(() => {
    setActiveTab(normalizePolicyTab(initialTab));
  }, [initialTab]);

  useEffect(() => {
    const onBeforePrint = () => setPrintAll(true);
    const onAfterPrint = () => setPrintAll(false);
    window.addEventListener('beforeprint', onBeforePrint);
    window.addEventListener('afterprint', onAfterPrint);
    return () => {
      window.removeEventListener('beforeprint', onBeforePrint);
      window.removeEventListener('afterprint', onAfterPrint);
    };
  }, []);

  const handlePrintOfficialPdf = () => {
    setPrintAll(true);
    window.setTimeout(() => {
      window.print();
    }, 120);
  };

  const handleSwitchTab = (tab: PublicPolicyTab) => {
    setActiveTab(tab);
    navigate({ view: 'methodology', tab });
  };

  const getTabShareUrl = (tab: PublicPolicyTab): string => {
    return buildAbsoluteShareUrl({ view: 'methodology', tab });
  };

  const handleCopyPolicyUrl = async (tab: PublicPolicyTab) => {
    const url = getTabShareUrl(tab);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedTab(tab);
      window.setTimeout(() => {
        setCopiedTab((prev) => (prev === tab ? null : prev));
      }, 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      const el = document.createElement('textarea');
      el.value = url;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopiedTab(tab);
      window.setTimeout(() => {
        setCopiedTab((prev) => (prev === tab ? null : prev));
      }, 2200);
    }
  };

  const tabs: Array<{
    id: PublicPolicyTab;
    labelAr: string;
    labelEn: string;
    shortUrlPath: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'charter',
      labelAr: 'المنهج الأزهري وطبقات التوثيق',
      labelEn: 'Azhari Charter & 5 Layers',
      shortUrlPath: '/methodology',
      icon: <Landmark className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'ethics',
      labelAr: 'ضوابط الخطاب والأخلاقيات',
      labelEn: 'Discourse & Ethics',
      shortUrlPath: '/methodology/ethics',
      icon: <Scale className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'rights',
      labelAr: 'حقوق الملكية الفكرية',
      labelEn: 'Intellectual Property',
      shortUrlPath: '/methodology/rights',
      icon: <BookOpen className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'terms',
      labelAr: 'الشروط والأحكام',
      labelEn: 'Terms & Conditions',
      shortUrlPath: '/methodology/terms',
      icon: <FileText className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'privacy',
      labelAr: 'سياسة الخصوصية',
      labelEn: 'Privacy Policy',
      shortUrlPath: '/methodology/privacy',
      icon: <Lock className="w-4 h-4 shrink-0" />,
    },
  ];

  const activeTabMeta = tabs.find((item) => item.id === activeTab) || tabs[0];

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Institutional Editorial Header */}
      <header className="pb-6 border-b border-[var(--accent-gold-line)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent-secondary)]">
            <ShieldCheck className="w-4 h-4" />
            <span>
              {isAr
                ? 'المرجعية العلمية الأزهرية الوسطية والسياسات الرسمية'
                : 'Moderate Al-Azhar Scholarly Charter & Official Legal Policies'}
            </span>
          </div>

          {/* Action buttons: Print/Save Official PDF + Copy Direct URL */}
          <div className="flex flex-wrap items-center gap-2 print:hidden">
            <button
              type="button"
              onClick={handlePrintOfficialPdf}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{isAr ? 'طباعة / حفظ كملف PDF رسمي' : 'Print / Save Official PDF'}</span>
            </button>

            <button
              type="button"
              onClick={() => void handleCopyPolicyUrl(activeTab)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
            >
              {copiedTab === activeTab ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700 dark:text-emerald-400">
                    {isAr ? 'تم نسخ الرابط الرسمي' : 'Official Link Copied'}
                  </span>
                </>
              ) : (
                <>
                  <Link2 className="w-3.5 h-3.5" />
                  <span>
                    {isAr
                      ? `نسخ رابط «${activeTabMeta.labelAr}»`
                      : `Copy "${activeTabMeta.labelEn}" Link`}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>

        <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-tight">
          {isAr
            ? 'المنهجية العلمية والسياسات والشروط والأحكام'
            : 'Scholarly Methodology, Terms & Privacy Policies'}
        </h1>

        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl leading-relaxed">
          {isAr
            ? 'توضح هذه الصفحة المرجعية الشرعية التي تقوم عليها موسوعة الزاهد الإسلامية، وضوابط توثيق النصوص والأحاديث والفتاوى، وحقوق الملكية الفكرية، والشروط والأحكام وسياسة الخصوصية المعتمدة للمستخدمين والجهات الرسمية.'
            : 'This document defines the moderate Al-Azhar scholarly methodology governing Al-Zahid Islamic Encyclopedia, our five-layer source verification framework, intellectual property standards, Terms of Service, and Privacy Policy.'}
        </p>

        {/* Clean Tab Navigation (hidden in official PDF print) */}
        <div
          role="tablist"
          aria-label={isAr ? 'أقسام المنهج والسياسات' : 'Methodology & Policy Sections'}
          className="pt-2 flex flex-wrap items-center gap-1.5 print:hidden"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSwitchTab(tab.id)}
                className={`min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 cursor-pointer ${
                  active
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                    : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.icon}
                <span>{isAr ? tab.labelAr : tab.labelEn}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* ==================== TAB 1: AZHARI CHARTER & 5 VERIFICATION LAYERS ==================== */}
      {(activeTab === 'charter' || printAll) && (
        <div className="space-y-8">
          {/* Core Identity & Moderate Al-Azhar Reference */}
          <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[var(--accent-secondary)]">
                {isAr ? 'أولاً · المرجعية الشرعية وهوية الموسوعة' : '01 · Institutional Charter & Reference'}
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                {isAr
                  ? 'موسوعة علمية على المنهج الأزهري الوسطي المعتدل'
                  : 'An Authoritative Encyclopedia Grounded in Moderate Al-Azhar Scholarship'}
              </h2>
            </div>

            <div className="space-y-3.5 text-sm sm:text-base text-[var(--text-secondary)] leading-[1.9] max-w-4xl">
              {isAr ? (
                <>
                  <p>
                    تقوم <strong className="text-[var(--text-primary)]">موسوعة الزاهد</strong> في جميع أقسامها الشرعية والمعرفية على
                    <strong className="text-[var(--text-primary)]"> المنهج الأزهري الوسطي المعتدل</strong>؛ الذي يجمع بين رسوخ النقل الصحيح من القرآن الكريم والسنّة النبوية المطهّرة، وفهم السلف الصالح وأئمة المذاهب الأربعة المتبوعة، واستيعاب مقاصد الشريعة وقواعدها الكلية، بعيداً عن الغلو والتشدد أو التمييع والتفريط.
                  </p>
                  <p>
                    لا تُنشر في الموسوعة أي آية قرآنية إلا بالرسم العثماني المعتمد المضبوط، ولا يُستدل فيها إلا بالأحاديث الصحيحة والحسنة من دواوين السنّة المعتبرة (صحيح البخاري، صحيح مسلم، السنن الأربع، مسند أحمد، وموطأ مالك) مع بيان درجة الحديث وتخريجه، وتنبيه القارئ بوضوح تام عند التعرض لأي خبر ضعيف أو شائعة منتشرة.
                  </p>
                  <p>
                    كما تعتمد الموسوعة في شروحها وفتاواها وتراجمها على المصادر الأصلية المطبوعة والمعتمدة لعلماء الأزهر الشريف ودار الإفتاء المصرية ومجمع البحوث الإسلامية وكبار أئمة التفسير والفقه والتزكية.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <strong className="text-[var(--text-primary)]">Al-Zahid Encyclopedia</strong> operates across every religious and educational section on the{' '}
                    <strong className="text-[var(--text-primary)]">moderate Al-Azhar scholarly methodology</strong>—uniting authentic textual transmission from the Holy Quran and verified Prophetic Sunnah with the established jurisprudence of the four classical Sunni schools and the higher objectives of Shariah (Maqasid), firmly rejecting both extremism and distortion.
                  </p>
                  <p>
                    Every Quranic verse is rendered in verified Uthmani script; every Hadith citation is sourced from primary collections (Sahih al-Bukhari, Sahih Muslim, the Four Sunan, Musnad Ahmad, and Muwatta Malik) with explicit grading; and common misconceptions or fabricated narrations are clearly identified and refuted.
                  </p>
                  <p>
                    Expositions, legal rulings, and scholarly libraries draw strictly from authenticated published works of Al-Azhar Al-Sharif scholars, Dar al-Ifta, the Islamic Research Academy, and recognized classical and contemporary imams.
                  </p>
                </>
              )}
            </div>

            {/* 4 Pillars of Institutional Reliability */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-[var(--border-hairline)]">
              {(isAr
                ? [
                    {
                      title: 'الكتاب والسنّة الصحيحة أولاً',
                      body: 'القرآن الكريم بالرسم العثماني والسنّة الصحيحة المخرّجة هما المرجع الأعلى لكل مادة علمية في الموسوعة.',
                    },
                    {
                      title: 'الوسطية الأزهرية واحترام المذاهب',
                      body: 'عرض المسائل الفقهية بإنصاف وفق المذاهب الأربعة المعتبرة دون تعصّب مذهبي أو إثارة للخلاف والفرقة.',
                    },
                    {
                      title: 'التوثيق الكامل لكل مصدر',
                      body: 'نسبة كل قول وتفسير وفتوى ومقطع صوتي إلى صاحبه وكتابه الأصلي بأمانة علمية كاملة.',
                    },
                    {
                      title: 'مناسبة للأسرة والباحث والطالب',
                      body: 'لغة عربية رصينة ميسّرة توازن بين العمق العلمي للمتخصصين والوضوح التربوي لعموم القرّاء والناشئة.',
                    },
                  ]
                : [
                    {
                      title: 'Quran & Authentic Sunnah First',
                      body: 'Verified Uthmani Quranic text and graded Prophetic narrations form the primary authority for every entry.',
                    },
                    {
                      title: 'Al-Azhar Moderation & Fiqh Respect',
                      body: 'Balanced presentation of the four recognized Sunni legal schools without sectarianism or fanaticism.',
                    },
                    {
                      title: 'Complete Primary Attribution',
                      body: 'Every commentary, ruling, quotation, and audio recording is explicitly credited to its author and primary text.',
                    },
                    {
                      title: 'Built for Scholars, Students & Families',
                      body: 'Clear, dignified language combining academic rigor with accessible guidance for readers of all ages.',
                    },
                  ]
              ).map((pillar) => (
                <div
                  key={pillar.title}
                  className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-1.5"
                >
                  <h3 className="font-bold text-sm sm:text-base text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Five Verification Layers */}
          <section className="space-y-5">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[var(--accent-secondary)]">
                {isAr ? 'ثانياً · نظام التصنيف والتوثيق العلمي' : '02 · Five-Layer Verification Standard'}
              </p>
              <h2 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
                {t.methodology.layersHeading}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl leading-relaxed">
                {isAr
                  ? 'تفصل الموسوعة فصلاً واضحاً بين النص المعصوم (الوحي) وبين الشرح البشري والاجتهاد الفقهي والتحرير المعرفي، حتى يقرأ المستخدم كل نص وهو يعلم مرتبته العلمية ومصدره بدقة:'
                  : 'The encyclopedia clearly separates revealed scripture from human exegesis, juristic reasoning, and editorial explanation so every reader immediately recognizes the authority level of any text:'}
              </p>
            </div>

            <div className="space-y-3">
              {LAYER_IDS.map((layerId, idx) => (
                <div
                  key={layerId}
                  className="p-5 sm:p-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-start gap-4"
                >
                  <span className="w-8 h-8 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                    0{idx + 1}
                  </span>
                  <div className="space-y-1 min-w-0">
                    <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                      {t.layers[layerId].title}
                    </h3>
                    <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                      {t.layers[layerId].desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ==================== TAB 2: DISCOURSE & ETHICS ==================== */}
      {(activeTab === 'ethics' || printAll) && (
        <section className="space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[var(--accent-secondary)]">
              {isAr ? 'ميثاق الكلمة والأدب العلمي' : 'Charter of Scholarly Conduct'}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {t.methodology.ethicsHeading}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              {isAr
                ? 'نلتزم في تحرير جميع مواد الموسوعة بأدب الإسلام ووقار العلماء، وبخطاب هادئ يجمع القلوب على الحق والحكمة والموعظة الحسنة.'
                : 'Every article, dialogue, and explanation in the encyclopedia adheres to dignified Islamic scholarly ethics—promoting wisdom, mercy, and objective clarity.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {t.methodology.ethicsCards.map((card) => (
              <div
                key={card.title}
                className="p-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-2"
              >
                <h3 className="font-editorial text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  {card.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ==================== TAB 3: INTELLECTUAL PROPERTY & ATTRIBUTION ==================== */}
      {(activeTab === 'rights' || printAll) && (
        <section className="space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[var(--accent-secondary)]">
              {isAr ? 'حماية الأمانة العلمية ونسبة الأعمال لأصحابها' : 'Scholarly Attribution & Copyright Governance'}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {isAr ? 'سياسة حقوق الملكية الفكرية والأمانة العلمية' : 'Intellectual Property & Attribution Policy'}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              {isAr
                ? 'تحترم موسوعة الزاهد حقوق المؤلفين والعلماء ودور النشر والهيئات العلمية احتراماً كاملاً، وتلتزم بضوابط الاقتباس والنشر التعليمي غير الربحي.'
                : 'Al-Zahid Encyclopedia fully respects the copyrights and moral rights of authors, scholars, publishers, and academic institutions, operating strictly under documented educational attribution.'}
            </p>
          </div>

          <div className="space-y-4">
            {(isAr
              ? [
                  {
                    title: '١. حفظ حقوق العلماء والمؤلفين وورثتهم',
                    body: 'تُحفظ الحقوق الأدبية والعلمية الكاملة لجميع العلماء والمشايخ والمؤلفين الذين تُعرض مؤلفاتهم أو شروحهم أو تسجيلاتهم الصوتية في الموسوعة، مع ذكر اسم العالم وعنوان الكتاب أو السلسلة ومصدرها بوضوح في كل صفحة.',
                  },
                  {
                    title: '٢. المصادر المفتوحة والأرشيفات العامة المرخّصة',
                    body: 'تعتمد التسجيلات الصوتية والكتب التراثية والنصوص القرآنية المضمّنة على المصادر الوقفية والعامة الموثّقة والمسموح بإتاحتها للانتفاع التعليمي والدعوي المجاني، مع التزامنا الكامل بعدم تحريف أو اجتزاء أي نص منسوب لعالم أو كتاب.',
                  },
                  {
                    title: '٣. حقوق الاستفادة والنشر للمستخدمين',
                    body: 'يُسمح لجميع المستخدمين والباحثين وطلبة العلم بالاقتباس من مواد الموسوعة ونسخ بطاقاتها التعليمية ومشاركتها في أغراض التعليم والدعوة والنفع العام، شريطة الإشارة إلى المصدر الأصلي وعدم التغيير في النصوص الشرعية أو نسبتها لغير قائلها، ويُحظر الاستغلال التجاري غير المصرّح به.',
                  },
                  {
                    title: '٤. آلية طلبات التعديل أو إزالة المحتوى (Notice & Takedown)',
                    body: 'إذا كان لأي صاحب حق أو دار نشر أو جهة رسمية ملاحظة تتعلق بحق ملكية فكرية أو تصويب علمي أو نسبة مصدر، تلتزم إدارة الموسوعة بمراجعة الطلب فوراً واتخاذ الإجراء التصحيحي أو الإزالة اللازمة بكل شفافية وتقدير.',
                  },
                ]
              : [
                  {
                    title: '1. Preservation of Authors’ & Scholars’ Rights',
                    body: 'All moral and scholarly rights of featured scholars, authors, and their estates are strictly preserved. Every work, quotation, and audio lecture explicitly credits its author and primary source.',
                  },
                  {
                    title: '2. Verified Open & Public Archival Sources',
                    body: 'Classical texts, Quranic editions, and audio streams rely on verified public endowments and open educational archives, presented faithfully without distortion or unattributed alteration.',
                  },
                  {
                    title: '3. User Sharing & Non-Commercial Educational License',
                    body: 'Readers, students, and educators are welcome to cite, copy, and share educational cards and references for personal study and non-commercial dawah, provided original attributions remain intact and sacred texts are unaltered. Unauthorized commercial resale is prohibited.',
                  },
                  {
                    title: '4. Copyright Notice & Prompt Takedown Procedure',
                    body: 'If any rights holder, publisher, or institution identifies a copyright concern or attribution error, our editorial administration will promptly review and resolve or remove the contested material upon verified notice.',
                  },
                ]
            ).map((clause) => (
              <div
                key={clause.title}
                className="p-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-2"
              >
                <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  {clause.title}
                </h3>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {clause.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ==================== TAB 4: TERMS & CONDITIONS ==================== */}
      {(activeTab === 'terms' || printAll) && (
        <section className="space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[var(--accent-secondary)]">
              {isAr ? 'وثيقة قانونية رسمية · شروط الاستخدام' : 'Official Legal Document · Terms of Service'}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {isAr ? 'الشروط والأحكام (شروط استخدام المنصة)' : 'Terms & Conditions of Use'}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              {isAr
                ? 'يمثل استخدامك لموسوعة الزاهد الإسلامية موافقتك على الشروط والأحكام التالية المنظِّمة للانتفاع بالمنصة وأدواتها المعرفية.'
                : 'By accessing or using Al-Zahid Islamic Encyclopedia, you agree to the following Terms & Conditions governing educational use of the platform and its tools.'}
            </p>
          </div>

          <div className="space-y-4">
            {(isAr
              ? [
                  {
                    title: '١. طبيعة الخدمة والغرض التعليمي',
                    body: 'موسوعة الزاهد منصة معرفية وثقافية وإسلامية مجانية تهدف إلى تيسير الوصول إلى القرآن الكريم والسنّة النبوية والتفسير وعلوم الشريعة والتراث الأزهري المعتدل وأدوات التعلم الذاتي (التلاوة والحفظ والبحث وحساب الزكاة والمواريث).',
                  },
                  {
                    title: '٢. إخلاء المسؤولية الإفتائية والقانونية والصحية',
                    body: 'المواد الفقهية والفتاوى المنشورة والأدوات الحسابية (كحاسبة الزكاة وحاسبة المواريث) مخصّصة للإرشاد التعليمي العام والتثقيف الشرعي، ولا تغني في النوازل الفردية المركّبة أو النزاعات القضائية أو الحالات الطبية والنفسية الخاصة عن الرجوع المباشر إلى دار الإفتاء المعتمدة أو القضاء الشرعي أو المختص الطبي.',
                  },
                  {
                    title: '٣. الاستخدام المقبول والمحظورات',
                    body: 'يلتزم المستخدم بعدم إساءة استخدام المنصة أو محاولة اختراقها أو نسخ قواعد بياناتها آلياً بغرض الاستغلال التجاري، كما يُحظر استغلال أدوات تصميم البطاقات أو التصدير في نشر محتوى مسيء أو مخالف للآداب العامة أو منسوب زوراً للعلماء.',
                  },
                  {
                    title: '٤. الحسابات الشخصية وحفظ التقدم',
                    body: 'يتحمل المستخدم مسؤولية الحفاظ على سرية بيانات دخوله عند اختياره إنشاء حساب لحفظ تقدمه في القراءة أو الختمة أو المفضلة، ويحق لإدارة المنصة إيقاف أي حساب يثبت استخدامه في أنشطة ضارة أو مخالفة لهذه الشروط.',
                  },
                  {
                    title: '٥. التحديثات وتطوير الخدمة',
                    body: 'تعمل إدارة الموسوعة بصفة مستمرة على توسيع المحتوى الموثّق وتحسين الأداء وتصحيح أي خطأ مطبعي أو تقني، ويجوز تحديث هذه الشروط والأحكام عند الحاجة مع إظهار النسخة السارية في هذه الصفحة الرسمية.',
                  },
                ]
              : [
                  {
                    title: '1. Nature of Service & Educational Purpose',
                    body: 'Al-Zahid Encyclopedia is a free Islamic educational and research platform providing access to the Holy Quran, Prophetic Hadith, classical commentary, moderate Al-Azhar scholarship, and learning utilities (memorization, search, Zakah and inheritance calculators).',
                  },
                  {
                    title: '2. Scholarly, Legal & Professional Disclaimer',
                    body: 'Published rulings, fatwas, and calculators (including Zakah and Inheritance tools) are provided for general educational guidance. For complex personal legal disputes, binding judicial inheritance distribution, or medical/psychological care, users should consult qualified official institutions (such as Dar al-Ifta), licensed attorneys, or healthcare professionals.',
                  },
                  {
                    title: '3. Acceptable Use & Prohibited Conduct',
                    body: 'Users agree not to attempt unauthorized access, automated bulk scraping for commercial resale, or misuse of card/video export features to fabricate scholar quotes or distribute abusive content.',
                  },
                  {
                    title: '4. User Accounts & Cloud Progress',
                    body: 'Where optional sign-in is used to sync bookmarks, Khatmah progress, or family reading plans, users are responsible for safeguarding their credentials. Accounts engaged in abuse may be restricted.',
                  },
                  {
                    title: '5. Continuous Improvement & Policy Updates',
                    body: 'We continually expand verified content and refine platform tools. Updated versions of these Terms take effect upon publication on this official URL.',
                  },
                ]
            ).map((term) => (
              <div
                key={term.title}
                className="p-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-2"
              >
                <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  {term.title}
                </h3>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {term.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ==================== TAB 5: PRIVACY POLICY ==================== */}
      {(activeTab === 'privacy' || printAll) && (
        <section className="space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[var(--accent-secondary)]">
              {isAr ? 'وثيقة قانونية رسمية · حماية بيانات المستخدم' : 'Official Legal Document · Data Protection'}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {isAr ? 'سياسة الخصوصية وحماية البيانات' : 'Privacy Policy & Data Protection'}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              {isAr
                ? 'نضع خصوصية المستخدم وأسرته في مقدمة أولوياتنا؛ حيث تعمل معظم خصائص الموسوعة محلياً على جهازك دون جمع بيانات غير ضرورية، ولا نبيع أو نشارك بياناتك مع أي جهة إعلانية.'
                : 'Your privacy and your family’s safety are foundational. Most features operate locally on your device, we collect only minimal data required for optional sync, and we never sell user data to advertisers.'}
            </p>
          </div>

          <div className="space-y-4">
            {(isAr
              ? [
                  {
                    title: '١. البيانات التي نجمعها ونطاق استخدامها',
                    body: 'يمكن تصفح الموسوعة كاملة دون تسجيل حساب. وعند اختيارك تسجيل الدخول (عبر حساب جوجل أو البريد الإلكتروني)، نحفظ فقط الحد الأدنى اللازم لعمل حسابك: الاسم الظاهر، البريد الإلكتروني، المفضلة، وتقدمك في القراءة والختمة ومجموعات الأسرة.',
                  },
                  {
                    title: '٢. إذن الميكروفون (التسميع الصوتي والبحث الصوتي)',
                    body: 'يُطلب إذن الميكروفون حصرياً عند تفعيل ميزة التسميع القرآني الحي أو البحث الصوتي بمبادرة منك. تُعالج الإشارة الصوتية لحظياً بغرض مطابقة التلاوة أو تنفيذ البحث فقط، ولا تقوم الموسوعة بتسجيل صوتك أو تخزينه أو إرساله لأي طرف ثالث تسويقي.',
                  },
                  {
                    title: '٣. التخزين المحلي (Local Storage) والعمل دون إنترنت',
                    body: 'تُحفظ تفضيلاتك (اللغة، الوضع الليلي والنهاري، حجم الخط، موضع آخر قراءة، والمحفوظات المحلية) على متصفحك لتوفير تجربة سريعة وتعمل حتى عند انقطاع الاتصال بالإنترنت، ويمكنك مسحها أو تصدير نسخة احتياطية منها في أي وقت من صفحة حسابك.',
                  },
                  {
                    title: '٤. حماية الأطفال ووضع «براعم الزاهد»',
                    body: 'نوفر قفل الحماية الأبوية (PIN) لوضع الأطفال بحيث يبقى الطفل في بيئة تربوية آمنة خالية من الإعلانات والروابط الخارجية غير الملائمة، ولا نجمع أي بيانات تعريفية حساسة عن الأطفال.',
                  },
                  {
                    title: '٥. عدم بيع البيانات وحق الحذف الكامل',
                    body: 'لا نبيع بيانات المستخدمين ولا نؤجّرها ولا نشاركها مع شبكات إعلانية. ويحق لكل مستخدم في أي وقت طلب تصدير بياناته أو حذف حسابه وجميع سجلاته المرتبطة به نهائياً من إعدادات الحساب.',
                  },
                ]
              : [
                  {
                    title: '1. Data We Collect & Purpose',
                    body: 'You may browse the entire encyclopedia without creating an account. If you choose to sign in (via Google or email), we store only the minimal information needed to sync your profile name, email, bookmarks, Khatmah progress, and optional family circles.',
                  },
                  {
                    title: '2. Microphone Permission (Live Recitation & Voice Search)',
                    body: 'Microphone access is requested solely when you explicitly activate Quran Live Recitation or Voice Search. Audio is processed strictly in real time for verse matching or search input; we never record, archive, or sell your voice audio.',
                  },
                  {
                    title: '3. Local Storage & Offline Reading',
                    body: 'Display preferences (language, theme, font scale, reading position, and offline Quran caches) are stored locally in your browser for instant offline access. You may clear or export a backup anytime from your account settings.',
                  },
                  {
                    title: '4. Children’s Privacy & Al-Zahid Buds Mode',
                    body: 'Our Parent PIN Lock keeps younger learners safely inside the ad-free Al-Zahid Buds environment without collecting sensitive personal data from children.',
                  },
                  {
                    title: '5. Zero Data Selling & Right to Deletion',
                    body: 'We never sell, rent, or trade personal information to advertising networks. Users retain the full right to export or permanently delete their account and associated cloud records at any time.',
                  },
                ]
            ).map((clause) => (
              <div
                key={clause.title}
                className="p-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-2"
              >
                <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  {clause.title}
                </h3>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {clause.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Official Direct Shareable Policy Links Footer Strip (Ready for App Stores & Accreditation) */}
      <footer className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
        <div className="space-y-1">
          <h3 className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
            {isAr
              ? 'الروابط المباشرة للسياسات والاعتماد الرسمي'
              : 'Direct Official Policy URLs (For App Stores & Accreditation)'}
          </h3>
          <p className="text-xs text-[var(--text-muted)]">
            {isAr
              ? 'يمكنك نسخ الرابط المباشر لأي وثيقة لاستخدامها في نماذج الاعتماد الرسمية أو متاجر التطبيقات أو المشاركة المباشرة.'
              : 'Copy the dedicated permanent URL of any policy document for app store submissions, compliance forms, or direct reference.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {tabs.map((tab) => {
            const isCopied = copiedTab === tab.id;
            return (
              <div
                key={tab.id}
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
              >
                <button
                  type="button"
                  onClick={() => handleSwitchTab(tab.id)}
                  className="text-start min-w-0 flex-1 cursor-pointer group"
                >
                  <div className="text-xs font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] break-words leading-snug">
                    {isAr ? tab.labelAr : tab.labelEn}
                  </div>
                  <div className="text-[11px] font-mono text-[var(--text-muted)] break-words leading-snug" dir="ltr">
                    {tab.shortUrlPath}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => void handleCopyPolicyUrl(tab.id)}
                  title={isAr ? 'نسخ الرابط المباشر' : 'Copy direct URL'}
                  aria-label={isAr ? `نسخ رابط ${tab.labelAr}` : `Copy ${tab.labelEn} URL`}
                  className="p-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-gold)] transition-colors shrink-0 cursor-pointer print:hidden"
                >
                  {isCopied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </footer>
    </div>
  );
};
