import React from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Coins, Scale } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { AppLocale } from '../i18n/languages';
import { FiqhCalculatorsWorkspace } from '../components/fiqh/FiqhCalculatorsWorkspace';
import { ShareDirectLinkButton } from '../components/common/ShareDirectLinkButton';
import { PageBriefTipCard } from '../components/common/PageBriefTipCard';

const COPY_9: Record<
  AppLocale,
  {
    inheritanceTitle: string;
    inheritanceDesc: string;
    zakahTitle: string;
    zakahDesc: string;
    switchToZakah: string;
    switchToInheritance: string;
    openFiqh: string;
  }
> = {
  ar: {
    inheritanceTitle: 'حاسبة المواريث الشرعية',
    inheritanceDesc: 'احسب أنصبة الورثة بدقة وفق القرآن الكريم والسنة مع بيان الحجب والعول والرد.',
    zakahTitle: 'حاسبة الزكاة الشرعية',
    zakahDesc: 'احسب زكاة المال والذهب والمدخرات حسب نصاب بلدك والجهة الإفتائية المعتمدة.',
    switchToZakah: 'حاسبة الزكاة',
    switchToInheritance: 'حاسبة المواريث',
    openFiqh: 'موسوعة الفقه',
  },
  en: {
    inheritanceTitle: 'Islamic Inheritance Calculator',
    inheritanceDesc: 'Calculate Quranic heir shares accurately with Hijab, Awl, and Radd rulings.',
    zakahTitle: 'Islamic Zakah Calculator',
    zakahDesc: 'Calculate cash, gold, and business Zakah synced to your country’s Nisab standard.',
    switchToZakah: 'Zakah Calculator',
    switchToInheritance: 'Inheritance Calculator',
    openFiqh: 'Fiqh Encyclopedia',
  },
  es: {
    inheritanceTitle: 'Calculadora de Herencia Islámica',
    inheritanceDesc: 'Calcula las partes hereditarias según el Corán y la Sunnah con precisión.',
    zakahTitle: 'Calculadora de Zakah',
    zakahDesc: 'Calcula el Zakah de efectivo, oro y ahorros según el Nisab de tu país.',
    switchToZakah: 'Calculadora de Zakah',
    switchToInheritance: 'Calculadora de Herencia',
    openFiqh: 'Enciclopedia de Fiqh',
  },
  fr: {
    inheritanceTitle: 'Calculateur d’Héritage Islamique',
    inheritanceDesc: 'Calculez précisément les parts successorales selon le Coran et la Sunna.',
    zakahTitle: 'Calculateur de Zakat',
    zakahDesc: 'Calculez votre Zakat sur l’épargne et l’or selon le Nisab de votre pays.',
    switchToZakah: 'Calculateur de Zakat',
    switchToInheritance: 'Calculateur d’Héritage',
    openFiqh: 'Encyclopédie du Fiqh',
  },
  nl: {
    inheritanceTitle: 'Islamitische Erfenis Calculator',
    inheritanceDesc: 'Bereken erfdelen nauwkeurig volgens de Koran en Soennah.',
    zakahTitle: 'Zakaat Calculator',
    zakahDesc: 'Bereken Zakaat over spaargeld en goud volgens de Nisab van jouw land.',
    switchToZakah: 'Zakaat Calculator',
    switchToInheritance: 'Erfenis Calculator',
    openFiqh: 'Fiqh Encyclopedie',
  },
  de: {
    inheritanceTitle: 'Islamischer Erbrechtsrechner',
    inheritanceDesc: 'Berechnen Sie Erbanteile präzise nach Koran und Sunna.',
    zakahTitle: 'Zakah-Rechner',
    zakahDesc: 'Berechnen Sie Zakah für Ersparnisse und Gold nach lokalem Nisab.',
    switchToZakah: 'Zakah-Rechner',
    switchToInheritance: 'Erbrechtsrechner',
    openFiqh: 'Fiqh-Enzyklopädie',
  },
  tr: {
    inheritanceTitle: 'İslami Miras Hesaplayıcı',
    inheritanceDesc: 'Kur’an ve Sünnet’e göre miras paylarını hassas şekilde hesaplayın.',
    zakahTitle: 'Zekat Hesaplayıcı',
    zakahDesc: 'Ülkenizin nisap ölçüsüne göre nakit ve altın zekatını anında hesaplayın.',
    switchToZakah: 'Zekat Hesaplayıcı',
    switchToInheritance: 'Miras Hesaplayıcı',
    openFiqh: 'Fıkıh Ansiklopedisi',
  },
  id: {
    inheritanceTitle: 'Kalkulator Waris Islami',
    inheritanceDesc: 'Hitung bagian ahli waris secara akurat sesuai Al-Qur’an dan Sunnah.',
    zakahTitle: 'Kalkulator Zakat',
    zakahDesc: 'Hitung zakat harta, emas, dan tabungan sesuai standar nisab negara Anda.',
    switchToZakah: 'Kalkulator Zakat',
    switchToInheritance: 'Kalkulator Waris',
    openFiqh: 'Ensiklopedia Fikih',
  },
  it: {
    inheritanceTitle: 'Calcolatore Eredità Islamica',
    inheritanceDesc: 'Calcola con precisione le quote ereditarie secondo Corano e Sunnah.',
    zakahTitle: 'Calcolatore Zakah',
    zakahDesc: 'Calcola la Zakah su risparmi e oro in base al Nisab del tuo paese.',
    switchToZakah: 'Calcolatore Zakah',
    switchToInheritance: 'Calcolatore Eredità',
    openFiqh: 'Enciclopedia di Fiqh',
  },
};

interface StandaloneCalculatorPageProps {
  mode: 'inheritance' | 'zakah';
}

export const StandaloneCalculatorPage: React.FC<StandaloneCalculatorPageProps> = ({ mode }) => {
  const { locale, lang, navigate } = useApp();
  const isAr = lang === 'ar';
  const copy = COPY_9[locale] || COPY_9.en;
  const BackArrow = isAr ? ArrowRight : ArrowLeft;
  const isInheritance = mode === 'inheritance';

  const pageTitle = isInheritance ? copy.inheritanceTitle : copy.zakahTitle;
  const pageDesc = isInheritance ? copy.inheritanceDesc : copy.zakahDesc;

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      {/* Compact Emerald Header Strip with 1-Click Direct Clean Link Share */}
      <section className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] px-3 py-2 sm:px-4 sm:py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => navigate({ view: 'home' })}
            aria-label={isAr ? 'الرئيسية' : 'Home'}
            className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-[var(--zahed-ivory)] inline-flex items-center justify-center shrink-0 cursor-pointer"
          >
            <BackArrow className="w-3.5 h-3.5" />
          </button>
          <div className="w-7 h-7 rounded-lg bg-[var(--zahed-gold)]/15 border border-[var(--zahed-gold)]/30 text-[var(--zahed-gold)] inline-flex items-center justify-center shrink-0">
            {isInheritance ? <Scale className="w-3.5 h-3.5" /> : <Coins className="w-3.5 h-3.5" />}
          </div>
          <h1 className="font-editorial text-sm sm:text-base font-bold text-[var(--zahed-ivory)] leading-tight break-words leading-snug">
            {pageTitle}
          </h1>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => navigate({ view: isInheritance ? 'zakah' : 'inheritance' })}
            className="min-h-[30px] px-2.5 py-1 rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 text-[var(--zahed-ivory)] text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
          >
            {isInheritance ? <Coins className="w-3.5 h-3.5 text-[var(--zahed-gold)]" /> : <Scale className="w-3.5 h-3.5 text-[var(--zahed-gold)]" />}
            <span>{isInheritance ? copy.switchToZakah : copy.switchToInheritance}</span>
          </button>

          <button
            type="button"
            onClick={() => navigate({ view: 'encyclopedia', slug: 'fiqh' })}
            className="hidden sm:inline-flex min-h-[30px] px-2.5 py-1 rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 text-[var(--zahed-ivory)] text-[11px] font-bold items-center gap-1 whitespace-nowrap cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-[var(--zahed-gold)]" />
            <span>{copy.openFiqh}</span>
          </button>

          <ShareDirectLinkButton
            route={{ view: mode }}
            title={`${pageTitle} — الزاهد`}
            description={pageDesc}
            variant="onDark"
          />
        </div>
      </section>

      <PageBriefTipCard
        pageKey={isInheritance ? 'calc_inheritance' : 'calc_zakah'}
        titleAr={isInheritance ? 'كيف تستخدم حاسبة المواريث؟' : 'كيف تستخدم حاسبة الزكاة؟'}
        titleEn={isInheritance ? 'How to use the Inheritance Calculator' : 'How to use the Zakah Calculator'}
        bodyAr={
          isInheritance
            ? 'أدخل قيمة التركة ثم اختر الورثة الموجودين لتظهر لك الأنصبة الشرعية الدقيقة وبيان الحجب والعول والرد مع إمكانية مشاركة الرابط مباشرة.'
            : 'اختر بلدك لتحديث النصاب تلقائياً، ثم أدخل مدخراتك أو ذهبك لمعرفة مقدار الزكاة الواجبة بدقة وفق الجهة الإفتائية المعتمدة.'
        }
        bodyEn={
          isInheritance
            ? 'Enter the estate amount and select surviving heirs to calculate exact Quranic shares, Hijab, Awl, and Radd instantly.'
            : 'Pick your country to sync local Nisab, then enter cash or gold holdings for an accurate Zakah calculation.'
        }
      />

      {/* Direct Full Calculator Workspace */}
      <FiqhCalculatorsWorkspace initialTab={mode} standaloneMode={mode} />
    </div>
  );
};
