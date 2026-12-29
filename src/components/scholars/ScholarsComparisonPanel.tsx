import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ImageDown,
  Minus,
  Plus,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { SpeakArabicButton } from '../common/SpeakArabicButton';
import { useApp } from '../../context/AppContext';
import { pickLoc8 } from '../../data/scholarsHelpers';
import {
  getScholarAllChapters,
  SCHOLARS_ENCYCLOPEDIAS,
} from '../../data/scholarsRegistry';
import { SCHOLARS_UI_I18N } from '../../data/scholarsUiI18n';
import type { AppLocale } from '../../i18n/languages';
import type { ScholarCategoryId, ScholarEncyclopedia } from '../../types/scholars';
import {
  ScholarQuoteCardModal,
  type ScholarQuoteCardPayload,
} from './ScholarQuoteCardModal';

interface ComparisonTheme {
  id: string;
  categories: ScholarCategoryId[];
  defaultScholars: [string, string, string];
  label: Record<AppLocale, string>;
  focus: Record<AppLocale, string>;
}

const COMPARISON_THEMES: ComparisonTheme[] = [
  {
    id: 'creed-reason',
    categories: ['aqidah', 'science-miracles'],
    defaultScholars: ['ahmed-el-tayeb', 'mustafa-mahmoud', 'shaltout'],
    label: {
      ar: 'العقيدة والوسطية وحوار العقل',
      en: 'Creed, Moderation & Reason',
      es: 'Credo, Moderación y Razón',
      fr: 'Croyance, Juste Milieu & Raison',
      nl: 'Geloofsleer, Gematigdheid & Rede',
      de: 'Glaubenslehre, Mitte & Vernunft',
      tr: 'İtikat, İtidal ve Akıl',
      id: 'Akidah, Moderasi & Nalar',
      it: 'Credo, Moderazione e Ragione',
    },
    focus: {
      ar: 'مقارنة منهج كبار العلماء في الجمع بين العقيدة الراسخة، والوسطية الأزهرية، والحوار العقلي الهادئ.',
      en: 'Compare how Grand Scholars unite authentic creed, Al-Azhar moderation, and calm rational dialogue.',
      es: 'Compara cómo los Grandes Sabios unen el credo auténtico, la moderación de Al-Azhar y el diálogo racional.',
      fr: 'Comparez comment les Grands Savants unissent croyance authentique, juste milieu et dialogue rationnel.',
      nl: 'Vergelijk hoe Grote Geleerden geloofsleer, gematigdheid en kalme rede verbinden.',
      de: 'Vergleiche, wie Große Gelehrte Glaubenslehre, Maßhalten und ruhigen Dialog verbinden.',
      tr: 'Büyük Âlimlerin itikat, itidal ve aklî diyaloğu nasıl birleştirdiğini karşılaştırın.',
      id: 'Bandingkan cara Ulama Besar memadukan akidah kokoh, moderasi Al-Azhar, dan dialog rasional.',
      it: 'Confronta come i Grandi Studiosi uniscono credo autentico, moderazione e dialogo razionale.',
    },
  },
  {
    id: 'fiqh-maqasid',
    categories: ['fiqh'],
    defaultScholars: ['sayyid-sabiq', 'shaltout', 'abu-zahra'],
    label: {
      ar: 'الفقه المقارن ومقاصد الشريعة',
      en: 'Comparative Fiqh & Maqasid',
      es: 'Fiqh Comparado y Maqasid',
      fr: 'Fiqh Comparé & Finalités',
      nl: 'Vergelijkende Fiqh & Maqasid',
      de: 'Vergleichender Fiqh & Maqasid',
      tr: 'Mukayeseli Fıkıh ve Makâsıd',
      id: 'Fikih Perbandingan & Maqashid',
      it: 'Fiqh Comparato e Maqasid',
    },
    focus: {
      ar: 'كيف يتناول أئمة الفقه المقارن التيسير، ومقاصد الشريعة، والفتوى المنضبطة بالدليل الصحيح.',
      en: 'See how leading jurists approach facilitation, higher objectives of Sharia, and evidence-based fatwa.',
      es: 'Descubre cómo los juristas abordan la facilidad, los objetivos de la Sharia y el dictamen con pruebas.',
      fr: 'Découvrez comment les juristes abordent la facilitation, les finalités et la fatwa documentée.',
      nl: 'Zie hoe grote juristen verlichting, doelen van de Sharia en bewijsvoering benaderen.',
      de: 'Erfahre, wie führende Rechtsgelehrte Erleichterung, Maqasid und belegte Fatwas darlegen.',
      tr: 'Fıkıh âlimlerinin kolaylaştırma, makâsıd ve delilli fetva yaklaşımını inceleyin.',
      id: 'Lihat bagaimana ulama fikih membahas kemudahan, maqashid syariah, dan fatwa berdalil.',
      it: 'Scopri come i giuristi affrontano facilitazione, finalità della Sharia e prove autentiche.',
    },
  },
  {
    id: 'tazkiyah-ethics',
    categories: ['tazkiyah'],
    defaultScholars: ['abu-hamid-ghazali', 'abdelhalim-mahmoud', 'muhammad-ghazali'],
    label: {
      ar: 'التزكية وبناء الأخلاق والقلب',
      en: 'Heart Purification & Ethics',
      es: 'Purificación del Corazón y Ética',
      fr: 'Purification du Cœur & Éthique',
      nl: 'Hartzuivering & Ethiek',
      de: 'Herzensreinigung & Ethik',
      tr: 'Tezkiye, Ahlak ve Kalp Eğitimi',
      id: 'Tazkiyah & Pembinaan Akhlak',
      it: 'Purificazione del Cuore ed Etica',
    },
    focus: {
      ar: 'قارن بين مدرسة الإحياء التربوية، والتصوف السني المنضبط، وبناء الخُلق المسلم في واقع الناس.',
      en: 'Compare classical heart purification, balanced Sunni spirituality, and practical Islamic character building.',
      es: 'Compara la purificación clásica del corazón, la espiritualidad equilibrada y la ética práctica.',
      fr: 'Comparez la purification du cœur, la spiritualité sunnite équilibrée et l’éthique pratique.',
      nl: 'Vergelijk klassieke hartzuivering, evenwichtige spiritualiteit en praktische ethiek.',
      de: 'Vergleiche Herzensreinigung, ausgewogene Spiritualität und praktische Charakterbildung.',
      tr: 'Klasik tezkiye, dengeli Sünni tasavvuf ve pratik ahlak eğitimini karşılaştırın.',
      id: 'Bandingkan tazkiyah klasik, tasawuf sunni moderat, dan pembinaan akhlak keseharian.',
      it: 'Confronta purificazione del cuore, spiritualità sunnita equilibrata ed etica pratica.',
    },
  },
  {
    id: 'tafsir-science',
    categories: ['tafsir', 'science-miracles'],
    defaultScholars: ['shaarawi', 'tantawi', 'zaghloul-naggar'],
    label: {
      ar: 'التفسير وبيان القرآن والإعجاز',
      en: 'Tafsir, Quran & Cosmic Signs',
      es: 'Tafsir, Corán y Signos Cósmicos',
      fr: 'Tafsir, Coran & Signes Cosmiques',
      nl: 'Tafsir, Koran & Kosmische Tekenen',
      de: 'Tafsir, Koran & Kosmische Zeichen',
      tr: 'Tefsir, Kur’an ve Kâinat Ayetleri',
      id: 'Tafsir, Al-Qur’an & Ayat Kauniyah',
      it: 'Tafsir, Corano e Segni Cosmici',
    },
    focus: {
      ar: 'مقارنة بين الخواطر الإيمانية البديعة، والتفسير الوسيط المنهجي، وبيان الآيات الكونية والعلمية في القرآن.',
      en: 'Compare illuminating spiritual reflections, systematic Al-Azhar exegesis, and cosmic signs in the Quran.',
      es: 'Compara las reflexiones espirituales, la exégesis sistemática de Al-Azhar y los signos cósmicos del Corán.',
      fr: 'Comparez les réflexions spirituelles, l’exégèse méthodique d’Al-Azhar et les signes cosmiques.',
      nl: 'Vergelijk spirituele reflecties, systematische Al-Azhar-exegese en kosmische tekenen.',
      de: 'Vergleiche spirituelle Reflexionen, systematische Exegese und kosmische Zeichen im Koran.',
      tr: 'İmanı besleyen tefsir hatıraları, sistematik tefsir ve kâinat ayetlerini karşılaştırın.',
      id: 'Bandingkan renungan Al-Sya’rawi, Tafsir Al-Wasith, dan ayat-ayat kauniyah dalam Al-Qur’an.',
      it: 'Confronta riflessioni spirituali, esegesi sistematica di Al-Azhar e segni cosmici del Corano.',
    },
  },
  {
    id: 'sunnah-seerah',
    categories: ['hadith-seerah', 'tazkiyah'],
    defaultScholars: ['nawawi', 'muhammad-ghazali', 'ahmed-el-tayeb'],
    label: {
      ar: 'السنّة النبوية والسيرة والرحمة',
      en: 'Prophetic Sunnah, Seerah & Mercy',
      es: 'Sunnah Profética, Sirah y Misericordia',
      fr: 'Sunna Prophétique, Sîrah & Miséricorde',
      nl: 'Profetische Soenna, Sierah & Barmhartigheid',
      de: 'Sunna, Sira & Barmherzigkeit',
      tr: 'Sünnet, Siyer ve Rahmet',
      id: 'Sunnah Nabi, Sirah & Rahmat',
      it: 'Sunnah Profetica, Sira e Misericordia',
    },
    focus: {
      ar: 'كيف تتكامل شروح الحديث النووية مع فقه السيرة المعاصر والتأصيل الأزهري للرحمة والإخاء الإنساني.',
      en: 'Discover how classical Hadith commentary complements modern Seerah insight and Al-Azhar’s ethic of mercy.',
      es: 'Descubre cómo el comentario clásico del Hadiz complementa la Sirah contemporánea y la ética de la misericordia.',
      fr: 'Découvrez comment le commentaire du Hadith complète la Sîrah et l’éthique de la miséricorde.',
      nl: 'Ontdek hoe klassieke Hadith-uitleg aansluit op moderne Sierah en barmhartigheid.',
      de: 'Sieh, wie klassische Hadith-Erläuterung moderne Sira-Einsicht und Barmherzigkeit ergänzt.',
      tr: 'Klasik hadis şerhleri, siyer fıkhı ve rahmet ahlakının bütünlüğünü görün.',
      id: 'Lihat perpaduan syarah hadis klasik, fikih sirah, dan etika rahmat Al-Azhar.',
      it: 'Scopri come il commento classico degli Hadith integra la Sira moderna e l’etica della misericordia.',
    },
  },
  {
    id: 'family-ethics',
    categories: ['fiqh', 'tafsir'],
    defaultScholars: ['ahmed-el-tayeb', 'draz', 'sayyid-sabiq'],
    label: {
      ar: 'الأخلاق القرآنية والأسرة والمجتمع',
      en: 'Quranic Ethics, Family & Society',
      es: 'Ética Coránica, Familia y Sociedad',
      fr: 'Éthique Coranique, Famille & Société',
      nl: 'Koranische Ethiek, Gezin & Maatschappij',
      de: 'Koranische Ethik, Familie & Gesellschaft',
      tr: 'Kur’an Ahlakı, Aile ve Toplum',
      id: 'Etika Al-Qur’an, Keluarga & Masyarakat',
      it: 'Etica Coranica, Famiglia e Società',
    },
    focus: {
      ar: 'تكامل الدستور الأخلاقي في القرآن مع فقه الأسرة المتوازن وحقوق الإنسان والمرأة في الإسلام.',
      en: 'How the Quran’s moral constitution aligns with balanced family jurisprudence and human dignity.',
      es: 'Cómo la constitución moral del Corán armoniza con la jurisprudencia familiar equilibrada y la dignidad humana.',
      fr: 'Comment la constitution morale du Coran s’unit au fiqh familial équilibré et à la dignité humaine.',
      nl: 'Hoe de morele wet van de Koran aansluit bij evenwichtig familierecht en menselijke waardigheid.',
      de: 'Wie die moralische Verfassung des Korans mit ausgewogenem Familienrecht harmoniert.',
      tr: 'Kur’an ahlakı ile dengeli aile fıkhı ve insan onurunun uyumunu karşılaştırın.',
      id: 'Keselarasan konstitusi akhlak Al-Qur’an dengan fikih keluarga dan martabat manusia.',
      it: 'Come la costituzione morale del Corano si unisce al diritto familiare equilibrato.',
    },
  },
];

const COMPARE_UI: Record<
  AppLocale,
  {
    heading: string;
    subtitle: string;
    pickTheme: string;
    addThird: string;
    showTwo: string;
    scholarSlot: (n: number) => string;
    matchedChapter: string;
    proofLabel: string;
    rulingsLabel: string;
    azharLabel: string;
    openChapterBtn: string;
    quoteCardBtn: string;
    signatureQuoteLabel: string;
  }
> = {
  ar: {
    heading: 'مقارنة الآراء والمنهج بين كبار العلماء',
    subtitle: 'اختر قضية علمية أو بدّل بين أي ٢ إلى ٣ من كبار العلماء الـ ١٣ لتقارن الأدلة والضوابط والمنهج الأزهري جنباً إلى جنب.',
    pickTheme: 'اختر المحور العلمي للمقارنة:',
    addThird: 'مقارنة ٣ علماء',
    showTwo: 'الاكتفاء بعالِمين',
    scholarSlot: (n) => `العالِم ${n}`,
    matchedChapter: 'الباب المقارَن من موسوعته',
    proofLabel: 'الدليل المعتمد',
    rulingsLabel: 'أبرز الضوابط والفوائد',
    azharLabel: 'الاعتماد والمنهج الأزهري',
    openChapterBtn: 'افتح الباب كاملاً',
    quoteCardBtn: 'بطاقة اقتباس',
    signatureQuoteLabel: 'كلمة مضيئة',
  },
  en: {
    heading: 'Compare Perspectives Across Grand Scholars',
    subtitle: 'Choose a scholarly theme or swap any 2 to 3 of the 13 Grand Scholars to compare proofs, key rulings, and Al-Azhar methodology side by side.',
    pickTheme: 'Select Comparison Theme:',
    addThird: 'Compare 3 Scholars',
    showTwo: 'Show 2 Columns',
    scholarSlot: (n) => `Scholar ${n}`,
    matchedChapter: 'Matched Encyclopedia Chapter',
    proofLabel: 'Authenticated Proof',
    rulingsLabel: 'Key Rulings & Takeaways',
    azharLabel: 'Al-Azhar Methodology Note',
    openChapterBtn: 'Open Full Chapter',
    quoteCardBtn: 'Quote Card',
    signatureQuoteLabel: 'Signature Quote',
  },
  es: {
    heading: 'Comparar Perspectivas de los Grandes Sabios',
    subtitle: 'Elige un tema académico o combina entre 2 y 3 de los 13 Grandes Sabios para comparar pruebas, principios y metodología de Al-Azhar lado a lado.',
    pickTheme: 'Elige el eje temático:',
    addThird: 'Comparar 3 Sabios',
    showTwo: 'Ver 2 columnas',
    scholarSlot: (n) => `Sabio ${n}`,
    matchedChapter: 'Capítulo comparado',
    proofLabel: 'Prueba verificada',
    rulingsLabel: 'Principios y enseñanzas clave',
    azharLabel: 'Nota metodológica de Al-Azhar',
    openChapterBtn: 'Abrir capítulo completo',
    quoteCardBtn: 'Tarjeta de cita',
    signatureQuoteLabel: 'Cita destacada',
  },
  fr: {
    heading: 'Comparer les Approches des Grands Savants',
    subtitle: 'Choisissez un thème ou comparez 2 à 3 des 13 Grands Savants côte à côte (preuves, repères et méthodologie Al-Azhar).',
    pickTheme: 'Thème de comparaison :',
    addThird: 'Comparer 3 Savants',
    showTwo: 'Afficher 2 colonnes',
    scholarSlot: (n) => `Savant ${n}`,
    matchedChapter: 'Chapitre comparé',
    proofLabel: 'Preuve authentifiée',
    rulingsLabel: 'Points clés et repères',
    azharLabel: 'Vérification Al-Azhar',
    openChapterBtn: 'Ouvrir le chapitre',
    quoteCardBtn: 'Carte citation',
    signatureQuoteLabel: 'Citation phare',
  },
  nl: {
    heading: 'Vergelijk Visies van Grote Geleerden',
    subtitle: 'Kies een thema of vergelijk 2 tot 3 van de 13 Grote Geleerden naast elkaar op bewijzen, principes en Al-Azhar-methodologie.',
    pickTheme: 'Kies een thema:',
    addThird: 'Vergelijk 3 Geleerden',
    showTwo: 'Toon 2 kolommen',
    scholarSlot: (n) => `Geleerde ${n}`,
    matchedChapter: 'Vergeleken hoofdstuk',
    proofLabel: 'Geverifieerd bewijs',
    rulingsLabel: 'Belangrijkste inzichten',
    azharLabel: 'Al-Azhar-verificatie',
    openChapterBtn: 'Open hoofdstuk',
    quoteCardBtn: 'Citaatkaart',
    signatureQuoteLabel: 'Kernwoord',
  },
  de: {
    heading: 'Perspektiven Großer Gelehrter Vergleichen',
    subtitle: 'Wähle ein Thema oder vergleiche 2 bis 3 der 13 Großen Gelehrten nebeneinander mit Belegen, Kernpunkten und Al-Azhar-Methodik.',
    pickTheme: 'Vergleichsthema wählen:',
    addThird: '3 Gelehrte vergleichen',
    showTwo: '2 Spalten zeigen',
    scholarSlot: (n) => `Gelehrter ${n}`,
    matchedChapter: 'Verglichenes Kapitel',
    proofLabel: 'Belegter Nachweis',
    rulingsLabel: 'Kernpunkte & Regeln',
    azharLabel: 'Al-Azhar-Hinweis',
    openChapterBtn: 'Kapitel öffnen',
    quoteCardBtn: 'Zitatkarte',
    signatureQuoteLabel: 'Leitsatz',
  },
  tr: {
    heading: 'Büyük Âlimlerin Görüşlerini Karşılaştır',
    subtitle: 'Bir konu seçin veya 13 Büyük Âlimden 2 ila 3’ünü delilleri ve El-Ezher metodolojisiyle yan yana karşılaştırın.',
    pickTheme: 'Karşılaştırma Konusu:',
    addThird: '3 Âlimi Karşılaştır',
    showTwo: '2 Sütun Göster',
    scholarSlot: (n) => `Âlim ${n}`,
    matchedChapter: 'Karşılaştırılan Bölüm',
    proofLabel: 'Güvenilir Delil',
    rulingsLabel: 'Temel İlkeler ve Kazanımlar',
    azharLabel: 'El-Ezher Onayı',
    openChapterBtn: 'Bölümü Aç',
    quoteCardBtn: 'Alıntı Kartı',
    signatureQuoteLabel: 'Öne Çıkan Söz',
  },
  id: {
    heading: 'Bandingkan Pandangan Ulama Besar',
    subtitle: 'Pilih tema ilmiah atau bandingkan 2 hingga 3 dari 13 Ulama Besar secara berdampingan beserta dalil dan metodologi Al-Azhar.',
    pickTheme: 'Pilih Tema Perbandingan:',
    addThird: 'Bandingkan 3 Ulama',
    showTwo: 'Tampilkan 2 Kolom',
    scholarSlot: (n) => `Ulama ${n}`,
    matchedChapter: 'Bab Terkait',
    proofLabel: 'Dalil Terverifikasi',
    rulingsLabel: 'Poin Utama & Hikmah',
    azharLabel: 'Verifikasi Al-Azhar',
    openChapterBtn: 'Buka Bab Lengkap',
    quoteCardBtn: 'Kartu Kutipan',
    signatureQuoteLabel: 'Kutipan Khas',
  },
  it: {
    heading: 'Confronta le Prospettive dei Grandi Studiosi',
    subtitle: 'Scegli un tema o confronta da 2 a 3 dei 13 Grandi Studiosi fianco a fianco con prove, principi e metodo Al-Azhar.',
    pickTheme: 'Scegli il tema:',
    addThird: 'Confronta 3 Studiosi',
    showTwo: 'Mostra 2 colonne',
    scholarSlot: (n) => `Studioso ${n}`,
    matchedChapter: 'Capitolo confrontato',
    proofLabel: 'Prova autenticata',
    rulingsLabel: 'Principi chiave',
    azharLabel: 'Verifica Al-Azhar',
    openChapterBtn: 'Apri capitolo',
    quoteCardBtn: 'Scheda citazione',
    signatureQuoteLabel: 'Citazione',
  },
};

function findBestChapterForTheme(scholar: ScholarEncyclopedia, categories: ScholarCategoryId[]) {
  const all = getScholarAllChapters(scholar);
  for (const cat of categories) {
    const match = all.find((item) => item.chapter.category === cat);
    if (match) return match;
  }
  return all[0];
}

export const ScholarsComparisonPanel: React.FC = () => {
  const { locale, navigate } = useApp();
  const isRtl = locale === 'ar';
  const ui = COMPARE_UI[locale] || COMPARE_UI.en;
  const scholarsUi = SCHOLARS_UI_I18N[locale] || SCHOLARS_UI_I18N.ar;

  const [activeThemeId, setActiveThemeId] = useState<string>(COMPARISON_THEMES[0].id);
  const [selectedIds, setSelectedIds] = useState<[string, string, string]>(
    COMPARISON_THEMES[0].defaultScholars
  );
  const [columnCount, setColumnCount] = useState<2 | 3>(2);
  const [quoteModalPayload, setQuoteModalPayload] = useState<ScholarQuoteCardPayload | null>(null);

  const activeTheme = useMemo(
    () => COMPARISON_THEMES.find((t) => t.id === activeThemeId) || COMPARISON_THEMES[0],
    [activeThemeId]
  );

  const handleSelectTheme = (theme: ComparisonTheme) => {
    setActiveThemeId(theme.id);
    setSelectedIds(theme.defaultScholars);
  };

  const handleSwapScholar = (slotIdx: 0 | 1 | 2, newScholarId: string) => {
    setSelectedIds((prev) => {
      const next: [string, string, string] = [...prev] as [string, string, string];
      next[slotIdx] = newScholarId;
      return next;
    });
  };

  const visibleSlots = columnCount === 3 ? ([0, 1, 2] as const) : ([0, 1] as const);
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="space-y-4" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Theme Selector Bar */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-bold text-[var(--text-primary)] inline-flex items-center gap-2">
              <Scale className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
              <span>{ui.heading}</span>
            </h3>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
              {ui.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setColumnCount((prev) => (prev === 2 ? 3 : 2))}
            className="min-h-[36px] px-3 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
          >
            {columnCount === 2 ? (
              <>
                <Plus className="w-3.5 h-3.5 shrink-0" />
                <span>{ui.addThird}</span>
              </>
            ) : (
              <>
                <Minus className="w-3.5 h-3.5 shrink-0" />
                <span>{ui.showTwo}</span>
              </>
            )}
          </button>
        </div>

        {/* 6 Curated Themes */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-bold text-[var(--text-muted)]">{ui.pickTheme}</div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {COMPARISON_THEMES.map((theme) => {
              const active = theme.id === activeTheme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => handleSelectTheme(theme)}
                  className={`min-h-[36px] px-3 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors border ${
                    active
                      ? 'bg-[var(--zahed-petrol)] text-white border-[var(--zahed-petrol)]'
                      : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:border-[var(--zahed-gold)]'
                  }`}
                >
                  {theme.label[locale] || theme.label.en}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-[var(--text-secondary)] pt-0.5 leading-relaxed">
            {activeTheme.focus[locale] || activeTheme.focus.en}
          </p>
        </div>
      </section>

      {/* Side-by-Side Comparison Columns */}
      <div
        className={`grid grid-cols-1 gap-4 ${
          columnCount === 3 ? 'lg:grid-cols-3' : 'md:grid-cols-2'
        }`}
      >
        {visibleSlots.map((slotIdx) => {
          const scholarId = selectedIds[slotIdx];
          const scholar =
            SCHOLARS_ENCYCLOPEDIAS.find((s) => s.id === scholarId) || SCHOLARS_ENCYCLOPEDIAS[slotIdx];
          const matched = findBestChapterForTheme(scholar, activeTheme.categories);
          const displayName = pickLoc8(scholar.name, locale);
          const rulings = isRtl
            ? matched.chapter.keyRulingsAr.slice(0, 2)
            : matched.chapter.keyRulingsEn.slice(0, 2);

          return (
            <article
              key={`${slotIdx}-${scholar.id}`}
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex flex-col justify-between overflow-hidden shadow-xs"
            >
              {/* Scholar Slot Picker Header */}
              <div className="p-4 bg-[var(--zahed-petrol)] text-white space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[var(--zahed-gold-soft)]">
                    {ui.scholarSlot(slotIdx + 1)} · {scholarsUi.categories[scholar.primaryCategory]}
                  </span>
                  <span className="text-[11px] text-white/75">
                    {isRtl ? scholar.eraAr : scholar.eraEn}
                  </span>
                </div>

                <select
                  value={scholar.id}
                  onChange={(e) => handleSwapScholar(slotIdx, e.target.value)}
                  aria-label={ui.scholarSlot(slotIdx + 1)}
                  className="w-full min-h-[40px] rounded-xl bg-white/12 border border-white/25 px-3 text-xs sm:text-sm font-bold text-white focus:outline-none focus:border-[var(--zahed-gold)] cursor-pointer"
                >
                  {SCHOLARS_ENCYCLOPEDIAS.map((option) => (
                    <option
                      key={option.id}
                      value={option.id}
                      className="text-slate-900 bg-white"
                    >
                      {pickLoc8(option.name, locale)}
                    </option>
                  ))}
                </select>

                <p className="text-[11px] text-white/85 leading-relaxed break-words leading-snug">
                  {pickLoc8(scholar.epithet, locale)}
                </p>
              </div>

              {/* Comparison Body */}
              <div className="p-4 space-y-3.5 flex-1">
                {/* Matched Chapter */}
                <div className="space-y-1">
                  <div className="text-[11px] font-bold text-[var(--zahed-gold)]">
                    {ui.matchedChapter}
                  </div>
                  <h4 className="text-sm font-bold text-[var(--text-primary)] leading-snug">
                    {pickLoc8(matched.chapter.title, locale)}
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {pickLoc8(matched.chapter.summary, locale)}
                  </p>
                </div>

                {/* Proof Card */}
                <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-3 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                      {ui.proofLabel}
                    </span>
                    <SpeakArabicButton
                      id={`cmp-proof-${slotIdx}-${matched.chapter.id}`}
                      textAr={matched.chapter.proof.textAr}
                      compact
                    />
                  </div>
                  <p
                    dir="rtl"
                    className="text-sm font-bold text-[var(--text-primary)] leading-loose text-right font-arabic"
                  >
                    {matched.chapter.proof.textAr}
                  </p>
                  {!isRtl && (
                    <p className="text-[11px] text-[var(--text-secondary)] italic leading-relaxed">
                      {matched.chapter.proof.translationEn}
                    </p>
                  )}
                  <div className="text-[10px] font-semibold text-[var(--text-muted)]">
                    {isRtl ? matched.chapter.proof.sourceAr : matched.chapter.proof.sourceEn}
                  </div>
                </div>

                {/* Key Rulings */}
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold text-[var(--text-primary)]">
                    {ui.rulingsLabel}
                  </div>
                  <ul className="space-y-1.5">
                    {rulings.map((ruling, rIdx) => (
                      <li
                        key={rIdx}
                        className="text-xs text-[var(--text-secondary)] leading-relaxed flex items-start gap-2"
                      >
                        <span className="w-4 h-4 rounded bg-[var(--zahed-petrol)] text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {rIdx + 1}
                        </span>
                        <span>{ruling}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Al-Azhar Note */}
                <div className="rounded-xl bg-emerald-700/5 border border-emerald-700/20 p-2.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-400">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>{ui.azharLabel}</span>
                  </div>
                  <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                    {isRtl
                      ? matched.chapter.azharVerificationNoteAr
                      : matched.chapter.azharVerificationNoteEn}
                  </p>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="px-4 py-3 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/50 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setQuoteModalPayload({
                      scholarName: displayName,
                      scholarEpithet: pickLoc8(scholar.epithet, locale),
                      quoteText: isRtl ? scholar.signatureQuoteAr : scholar.signatureQuoteEn,
                      quoteTextAr: scholar.signatureQuoteAr,
                      sourceLine: isRtl
                        ? matched.chapter.sourceCitationAr
                        : matched.chapter.sourceCitationEn,
                    })
                  }
                  className="min-h-[36px] px-3 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <ImageDown className="w-3.5 h-3.5 shrink-0" />
                  <span>{ui.quoteCardBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    navigate({
                      view: 'scholar',
                      scholarId: scholar.id,
                      volumeId: matched.volume.id,
                      chapterId: matched.chapter.id,
                    })
                  }
                  className="min-h-[36px] px-3 rounded-xl bg-[var(--zahed-petrol)] text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer hover:opacity-95"
                >
                  <BookOpen className="w-3.5 h-3.5 shrink-0" />
                  <span>{ui.openChapterBtn}</span>
                  <ArrowIcon className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Quote Card Modal */}
      <ScholarQuoteCardModal
        payload={quoteModalPayload}
        onClose={() => setQuoteModalPayload(null)}
      />
    </div>
  );
};
