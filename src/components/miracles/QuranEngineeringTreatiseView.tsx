import React, { useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  Compass,
  Library,
  Palette,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import {
  QURAN_ENGINEERING_TREATISES,
  type QuranEngineeringTreatise,
  type RingSymmetryDiagram,
  type VerifiedQuranProof,
  type VerseComparisonBlock,
} from '../../data/quranEngineeringData';
import { useLiveTranslatedBatch } from '../../lib/liveTranslateClient';
import type { SpeechSegment } from '../../lib/offlineSpeechService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { ShareDirectLinkButton } from '../common/ShareDirectLinkButton';
import { SpeakArabicButton } from '../common/SpeakArabicButton';

interface QuranEngUiStrings {
  kicker: string;
  heading: string;
  subtitle: string;
  primaryBook: string;
  authorLabel: string;
  readMonograph: string;
  openInMushaf: string;
  cardBtn: string;
  distinctionLabel: string;
  provenanceHeading: string;
  bookField: string;
  authorField: string;
  eraField: string;
  editionField: string;
  methodologyLabel: string;
  tocAria: string;
  tocHeading: string;
  lawsHeading: string;
  guardrailHeading: string;
  bibliographyHeading: string;
  prevMonograph: string;
  nextMonograph: string;
}

const QURAN_ENG_UI: Record<AppLocale, QuranEngUiStrings> = {
  ar: {
    kicker: 'موسوعة الإعجاز العلمي والكوني · أمهات كتب النظم والبيان والمناسبات',
    heading: 'هندسة وإحكام القرآن الكريم',
    subtitle:
      'مجلدات مرجعية مفصّلة مستندة صراحةً إلى أمهات الكتب والمجلدات المعتمدة في علم الوحدة العضوية وعلم المناسبات ونظرية النظم والمتشابه اللفظي والفروق اللغوية والصوتيات والفواصل وضوابط الأزهر الشريف — كل مبحث موثّق بآياته المحكمة ومربوط مباشرة بالمصحف الشريف.',
    primaryBook: 'الكتاب المعتمد:',
    authorLabel: 'المؤلف:',
    readMonograph: 'اقرأ المجلد المرجعي ومباحثه كاملة',
    openInMushaf: 'افتح الآية في المصحف',
    cardBtn: 'بطاقة',
    distinctionLabel: 'القاعدة المستنبطة: ',
    provenanceHeading: 'بطاقة التوثيق المرجعي للكتاب والمجلد المعتمد',
    bookField: 'الكتاب / الموسوعة المعتمدة',
    authorField: 'المؤلف العالم / الإمام',
    eraField: 'العصر والمدرسة العلمية',
    editionField: 'الطبعة والتحقيق المعتمد',
    methodologyLabel: 'منهج الكتاب: ',
    tocAria: 'فهرس مباحث هذا المجلد',
    tocHeading: 'فهرس مباحث المجلد',
    lawsHeading: 'القواعد والأصول العلمية المستنبطة من الكتاب',
    guardrailHeading: 'الضابط العلمي الأزهري',
    bibliographyHeading: 'ثبت المصادر والمجلدات المرجعية',
    prevMonograph: 'المجلد السابق',
    nextMonograph: 'المجلد التالي',
  },
  en: {
    kicker: 'Scientific & Cosmic Signs · Classical & Al-Azhar Coherence Library',
    heading: 'Architecture & Precision of the Holy Quran',
    subtitle:
      'In-depth monographs explicitly anchored to foundational classical and Al-Azhar works on Surah unity, Ilm al-Munasabat, Al-Nazm, verbal parallels, lexical precision, phonetics, and Al-Azhar verification standards—every verse linked directly to the Mushaf.',
    primaryBook: 'Primary Reference Volume:',
    authorLabel: 'Author:',
    readMonograph: 'Read Complete Reference Monograph',
    openInMushaf: 'Open in Mushaf',
    cardBtn: 'Card',
    distinctionLabel: 'Established Distinction: ',
    provenanceHeading: 'Authoritative Book & Volume Provenance',
    bookField: 'Primary Book / Volume',
    authorField: 'Author / Scholar',
    eraField: 'Era & Scholarly Tradition',
    editionField: 'Verified Edition',
    methodologyLabel: 'Book Methodology: ',
    tocAria: 'Monograph Table of Contents',
    tocHeading: 'Sections in This Monograph',
    lawsHeading: 'Formal Principles Established by This Book',
    guardrailHeading: 'Al-Azhar Scholarly Standard',
    bibliographyHeading: 'Primary Bibliography',
    prevMonograph: 'Previous Monograph',
    nextMonograph: 'Next Monograph',
  },
  es: {
    kicker: 'Signos Científicos y Cósmicos · Biblioteca Clásica y de Al-Azhar',
    heading: 'Arquitectura y Precisión del Sagrado Corán',
    subtitle:
      'Monografías detalladas basadas en obras clásicas y de Al-Azhar sobre la unidad de las suras, Ilm al-Munasabat, Al-Nazm, paralelos verbales, precisión léxica y fonética—cada aleya enlazada directamente al Mushaf.',
    primaryBook: 'Obra de referencia principal:',
    authorLabel: 'Autor:',
    readMonograph: 'Leer la monografía completa',
    openInMushaf: 'Abrir en el Mushaf',
    cardBtn: 'Tarjeta',
    distinctionLabel: 'Regla establecida: ',
    provenanceHeading: 'Ficha de referencia del libro y volumen',
    bookField: 'Libro / Volumen principal',
    authorField: 'Autor / Erudito',
    eraField: 'Época y tradición académica',
    editionField: 'Edición verificada',
    methodologyLabel: 'Metodología del libro: ',
    tocAria: 'Índice de la monografía',
    tocHeading: 'Secciones de esta monografía',
    lawsHeading: 'Principios científicos establecidos por esta obra',
    guardrailHeading: 'Criterio académico de Al-Azhar',
    bibliographyHeading: 'Bibliografía principal',
    prevMonograph: 'Volumen anterior',
    nextMonograph: 'Siguiente volumen',
  },
  fr: {
    kicker: 'Signes Scientifiques & Cosmiques · Bibliothèque Classique & Al-Azhar',
    heading: 'Architecture et Précision du Saint Coran',
    subtitle:
      'Monographies approfondies fondées sur les ouvrages majeurs classiques et d’Al-Azhar traitant de l’unité des sourates, d’Ilm al-Munasabat, d’Al-Nazm, des parallèles verbaux et de la précision lexicale—chaque verset relié au Moushaf.',
    primaryBook: 'Ouvrage de référence principal :',
    authorLabel: 'Auteur :',
    readMonograph: 'Lire la monographie complète',
    openInMushaf: 'Ouvrir dans le Moushaf',
    cardBtn: 'Carte',
    distinctionLabel: 'Règle établie : ',
    provenanceHeading: 'Fiche de provenance de l’ouvrage de référence',
    bookField: 'Ouvrage / Volume principal',
    authorField: 'Auteur / Savant',
    eraField: 'Époque et tradition savante',
    editionField: 'Édition vérifiée',
    methodologyLabel: 'Méthodologie de l’ouvrage : ',
    tocAria: 'Sommaire de la monographie',
    tocHeading: 'Sections de cette monographie',
    lawsHeading: 'Principes scientifiques établis par cet ouvrage',
    guardrailHeading: 'Norme scientifique d’Al-Azhar',
    bibliographyHeading: 'Bibliographie principale',
    prevMonograph: 'Volume précédent',
    nextMonograph: 'Volume suivant',
  },
  de: {
    kicker: 'Wissenschaftliche & Kosmische Zeichen · Klassische & Al-Azhar-Bibliothek',
    heading: 'Architektur und Präzision des Heiligen Korans',
    subtitle:
      'Tiefgehende Monographien auf Grundlage klassischer und Al-Azhar-Referenzwerke über Sureneinheit, Ilm al-Munasabat, Al-Nazm, Wortparallelen und sprachliche Präzision—jeder Vers direkt mit dem Mushaf verknüpft.',
    primaryBook: 'Hauptreferenzwerk:',
    authorLabel: 'Autor:',
    readMonograph: 'Vollständige Monographie lesen',
    openInMushaf: 'Im Mushaf öffnen',
    cardBtn: 'Karte',
    distinctionLabel: 'Abgeleitete Regel: ',
    provenanceHeading: 'Nachweis des maßgeblichen Referenzwerks',
    bookField: 'Hauptwerk / Band',
    authorField: 'Autor / Gelehrter',
    eraField: 'Epoche & Gelehrtentradition',
    editionField: 'Geprüfte Ausgabe',
    methodologyLabel: 'Methodik des Werks: ',
    tocAria: 'Inhaltsverzeichnis der Monographie',
    tocHeading: 'Kapitel dieser Monographie',
    lawsHeading: 'Aus diesem Werk abgeleitete Grundprinzipien',
    guardrailHeading: 'Wissenschaftlicher Maßstab von Al-Azhar',
    bibliographyHeading: 'Primäre Bibliographie',
    prevMonograph: 'Vorheriger Band',
    nextMonograph: 'Nächster Band',
  },
  nl: {
    kicker: 'Wetenschappelijke & Kosmische Tekenen · Klassieke & Al-Azhar Bibliotheek',
    heading: 'Architectuur en Precisie van de Heilige Koran',
    subtitle:
      'Diepgaande monografieën verankerd in klassieke en Al-Azhar-standaardwerken over soera-eenheid, Ilm al-Munasabat, Al-Nazm, woordparallellen en fonetiek—elk vers direct gekoppeld aan de Mushaf.',
    primaryBook: 'Primair referentiewerk:',
    authorLabel: 'Auteur:',
    readMonograph: 'Lees de volledige monografie',
    openInMushaf: 'Open in Mushaf',
    cardBtn: 'Kaart',
    distinctionLabel: 'Vastgestelde regel: ',
    provenanceHeading: 'Bronvermelding van het referentiewerk',
    bookField: 'Hoofdwerk / Deel',
    authorField: 'Auteur / Geleerde',
    eraField: 'Tijdperk & geleerde traditie',
    editionField: 'Geverifieerde uitgave',
    methodologyLabel: 'Methodologie van het boek: ',
    tocAria: 'Inhoudsopgave van de monografie',
    tocHeading: 'Hoofdstukken in deze monografie',
    lawsHeading: 'Wetenschappelijke principes uit dit boek',
    guardrailHeading: 'Al-Azhar wetenschappelijke maatstaf',
    bibliographyHeading: 'Primaire bibliografie',
    prevMonograph: 'Vorig deel',
    nextMonograph: 'Volgend deel',
  },
  tr: {
    kicker: 'Bilimsel ve Kozmik İşaretler · Klasik ve Ezher Müktesebatı',
    heading: 'Kur’an-ı Kerim’in Mimarisi ve İhkâmı',
    subtitle:
      'Sure bütünlüğü, İlm-i Münâsebât, Nazım teorisi, müteşâbih lafızlar, lugavî farklar ve ses uyumu üzerine klasik ve Ezher kaynaklı derinlikli ciltler—her ayet doğrudan Mushaf’a bağlıdır.',
    primaryBook: 'Temel Kaynak Eser:',
    authorLabel: 'Müellif:',
    readMonograph: 'Tam Kaynak Cildini Oku',
    openInMushaf: 'Mushaf’ta Aç',
    cardBtn: 'Kart',
    distinctionLabel: 'Çıkarılan Kâide: ',
    provenanceHeading: 'Temel Kaynak ve Cilt Künyesi',
    bookField: 'Ana Eser / Cilt',
    authorField: 'Müellif / Âlim',
    eraField: 'Dönem ve İlmî Ekol',
    editionField: 'Tahkikli Baskı',
    methodologyLabel: 'Eserin Metodu: ',
    tocAria: 'Cilt İçindekiler',
    tocHeading: 'Bu Ciltteki Bölümler',
    lawsHeading: 'Eserden Çıkarılan İlmî İlkeler',
    guardrailHeading: 'Ezher İlmî Ölçütü',
    bibliographyHeading: 'Ana Kaynakça',
    prevMonograph: 'Önceki Cilt',
    nextMonograph: 'Sonraki Cilt',
  },
  id: {
    kicker: 'Tanda Ilmiah & Kosmik · Perpustakaan Klasik & Al-Azhar',
    heading: 'Arsitektur dan Presisi Al-Qur’an Al-Karim',
    subtitle:
      'Monograf mendalam yang merujuk langsung pada kitab induk klasik dan Al-Azhar tentang kesatuan surah, Ilmu Munasabat, teori Nazhm, mutasyabih lafzi, dan ketelitian bahasa—setiap ayat terhubung ke Mushaf.',
    primaryBook: 'Kitab Rujukan Utama:',
    authorLabel: 'Pengarang:',
    readMonograph: 'Baca Monograf Rujukan Lengkap',
    openInMushaf: 'Buka di Mushaf',
    cardBtn: 'Kartu',
    distinctionLabel: 'Kaidah yang Ditetapkan: ',
    provenanceHeading: 'Identitas Kitab dan Jilid Rujukan',
    bookField: 'Kitab / Jilid Utama',
    authorField: 'Pengarang / Ulama',
    eraField: 'Masa & Tradisi Keilmuan',
    editionField: 'Edisi Terverifikasi',
    methodologyLabel: 'Metodologi Kitab: ',
    tocAria: 'Daftar Isi Monograf',
    tocHeading: 'Bagian dalam Monograf Ini',
    lawsHeading: 'Prinsip Ilmiah yang Ditetapkan Kitab Ini',
    guardrailHeading: 'Standar Keilmuan Al-Azhar',
    bibliographyHeading: 'Daftar Pustaka Utama',
    prevMonograph: 'Jilid Sebelumnya',
    nextMonograph: 'Jilid Berikutnya',
  },
  it: {
    kicker: 'Segni Scientifici e Cosmici · Biblioteca Classica e di Al-Azhar',
    heading: 'Architettura e Precisione del Sacro Corano',
    subtitle:
      'Monografie approfondite fondate sui grandi testi classici e di Al-Azhar sull’unità delle sure, Ilm al-Munasabat, Al-Nazm, paralleli verbali e precisione lessicale—ogni versetto collegato al Mushaf.',
    primaryBook: 'Opera di riferimento principale:',
    authorLabel: 'Autore:',
    readMonograph: 'Leggi la monografia completa',
    openInMushaf: 'Apri nel Mushaf',
    cardBtn: 'Scheda',
    distinctionLabel: 'Regola stabilita: ',
    provenanceHeading: 'Scheda bibliografica del volume di riferimento',
    bookField: 'Libro / Volume principale',
    authorField: 'Autore / Studioso',
    eraField: 'Epoca e tradizione accademica',
    editionField: 'Edizione verificata',
    methodologyLabel: 'Metodologia dell’opera: ',
    tocAria: 'Indice della monografia',
    tocHeading: 'Sezioni di questa monografia',
    lawsHeading: 'Principi scientifici stabiliti da quest’opera',
    guardrailHeading: 'Criterio scientifico di Al-Azhar',
    bibliographyHeading: 'Bibliografia principale',
    prevMonograph: 'Volume precedente',
    nextMonograph: 'Volume successivo',
  },
};

function highlightPhrases(text: string, phrases?: string[]): React.ReactNode {
  if (!phrases || phrases.length === 0) return text;
  const cleaned = phrases.map((p) => p.trim()).filter(Boolean);
  if (cleaned.length === 0) return text;

  const escaped = cleaned
    .sort((a, b) => b.length - a.length)
    .map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const re = new RegExp(`(${escaped.join('|')})`, 'g');
  const parts = text.split(re);

  return parts.map((part, idx) =>
    cleaned.includes(part) ? (
      <mark
        key={idx}
        className="bg-[var(--zahed-gold)]/25 text-inherit px-1 rounded underline decoration-[var(--zahed-gold)] decoration-2 underline-offset-4"
      >
        {part}
      </mark>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

interface QuranEngineeringIndexProps {
  onSelectTreatise: (id: string) => void;
}

export const QuranEngineeringIndex: React.FC<QuranEngineeringIndexProps> = ({
  onSelectTreatise,
}) => {
  const { lang, locale } = useApp();
  const isAr = lang === 'ar';
  const ui = QURAN_ENG_UI[locale] || QURAN_ENG_UI.en;
  const ForwardArrow = isAr ? ArrowLeft : ArrowRight;

  // Batch-translate English metadata for the 7 non-AR/EN locales
  const needsLiveTr = locale !== 'ar' && locale !== 'en';
  const indexSourceTexts = useMemo(() => {
    const arr: string[] = [];
    for (const t of QURAN_ENGINEERING_TREATISES) {
      arr.push(
        t.volumeLabelEn,
        t.bookProvenance.eraEn,
        t.titleEn,
        t.executiveSummaryEn,
        t.bookProvenance.bookTitleEn,
        t.bookProvenance.authorEn
      );
    }
    return arr;
  }, []);
  const trIndex = useLiveTranslatedBatch(indexSourceTexts, locale, !needsLiveTr);

  return (
    <div className="space-y-6">
      <header className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-6 sm:p-8 space-y-3">
        <p className="text-xs font-bold text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
          <Library className="w-4 h-4 shrink-0" />
          <span>{ui.kicker}</span>
        </p>
        <h2 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug">
          {ui.heading}
        </h2>
        <p className="text-sm text-[var(--zahed-ivory)]/85 max-w-3xl leading-relaxed">
          {ui.subtitle}
        </p>
      </header>

      <div className="space-y-4">
        {QURAN_ENGINEERING_TREATISES.map((treatise, idx) => {
          const base = idx * 6;
          const volLabel = isAr ? treatise.volumeLabelAr : trIndex[base] || treatise.volumeLabelEn;
          const eraLabel = isAr
            ? treatise.bookProvenance.eraAr
            : trIndex[base + 1] || treatise.bookProvenance.eraEn;
          const tTitle = isAr ? treatise.titleAr : trIndex[base + 2] || treatise.titleEn;
          const tSummary = isAr
            ? treatise.executiveSummaryAr
            : trIndex[base + 3] || treatise.executiveSummaryEn;
          const bookTitle = isAr
            ? treatise.bookProvenance.bookTitleAr
            : trIndex[base + 4] || treatise.bookProvenance.bookTitleEn;
          const authorName = isAr
            ? treatise.bookProvenance.authorAr
            : trIndex[base + 5] || treatise.bookProvenance.authorEn;

          return (
            <button
              key={treatise.id}
              type="button"
              onClick={() => onSelectTreatise(treatise.id)}
              className="w-full text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-5 sm:p-6 transition-colors cursor-pointer space-y-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-[var(--accent-secondary)]">{volLabel}</span>
                <span className="text-[var(--text-muted)]">{eraLabel}</span>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-snug">
                  {tTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {tSummary}
                </p>
              </div>

              {/* Book / Volume Attribution Strip */}
              <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] px-4 py-3 space-y-1">
                <div className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] flex items-center gap-1.5">
                  <BookMarked className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {ui.primaryBook} {bookTitle}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  {ui.authorLabel} {authorName}
                </p>
              </div>

              <div className="pt-2 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                <span>{ui.readMonograph}</span>
                <ForwardArrow className="w-4 h-4 shrink-0" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

interface QuranEngineeringTreatiseReaderProps {
  treatise: QuranEngineeringTreatise;
  onSelectTreatise: (id: string) => void;
}

export const QuranEngineeringTreatiseReader: React.FC<QuranEngineeringTreatiseReaderProps> = ({
  treatise,
  onSelectTreatise,
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = QURAN_ENG_UI[locale] || QURAN_ENG_UI.en;
  const ForwardArrow = isAr ? ArrowLeft : ArrowRight;
  const BackArrow = isAr ? ArrowRight : ArrowLeft;
  const needsLiveTr = locale !== 'ar' && locale !== 'en';

  const currentIndex = QURAN_ENGINEERING_TREATISES.findIndex((t) => t.id === treatise.id);
  const prevTreatise = currentIndex > 0 ? QURAN_ENGINEERING_TREATISES[currentIndex - 1] : null;
  const nextTreatise =
    currentIndex >= 0 && currentIndex < QURAN_ENGINEERING_TREATISES.length - 1
      ? QURAN_ENGINEERING_TREATISES[currentIndex + 1]
      : null;

  // Build flat batch of all English strings in this monograph for instant 9-language support
  const { sourceTexts, trMapBuilder } = useMemo(() => {
    const texts: string[] = [];
    const register = (s: string): number => {
      const idx = texts.length;
      texts.push(s);
      return idx;
    };

    const indices = {
      volumeLabel: register(treatise.volumeLabelEn),
      title: register(treatise.titleEn),
      subtitle: register(treatise.subtitleEn),
      summary: register(treatise.executiveSummaryEn),
      bookTitle: register(treatise.bookProvenance.bookTitleEn),
      author: register(treatise.bookProvenance.authorEn),
      era: register(treatise.bookProvenance.eraEn),
      discipline: register(treatise.bookProvenance.disciplineEn),
      edition: register(treatise.bookProvenance.editionRefEn),
      methodology: register(treatise.bookProvenance.bookMethodologyEn),
      guardrail: register(treatise.azharGuardrailEn),
      prevTitle: prevTreatise ? register(prevTreatise.titleEn) : -1,
      nextTitle: nextTreatise ? register(nextTreatise.titleEn) : -1,
      laws: treatise.establishedLawsEn.map(register),
      bibliography: treatise.bibliographyEn.map(register),
      chapters: treatise.chapters.map((ch) => ({
        title: register(ch.titleEn),
        paragraphs: ch.paragraphsEn.map(register),
        verses: (ch.verses || []).map((v) => ({
          ref: register(v.referenceEn),
          tr: register(v.translationEn),
          analysis: register(v.scholarlyAnalysisEn),
        })),
        comparison: ch.comparison
          ? {
              heading: register(ch.comparison.headingEn),
              rule: register(ch.comparison.ruleEn),
              left: {
                ref: register(ch.comparison.left.referenceEn),
                tr: register(ch.comparison.left.translationEn),
                analysis: register(ch.comparison.left.scholarlyAnalysisEn),
              },
              right: {
                ref: register(ch.comparison.right.referenceEn),
                tr: register(ch.comparison.right.translationEn),
                analysis: register(ch.comparison.right.scholarlyAnalysisEn),
              },
            }
          : null,
        ring: ch.ringDiagram
          ? {
              title: register(ch.ringDiagram.titleEn),
              subtitle: register(ch.ringDiagram.subtitleEn),
              ref: register(ch.ringDiagram.referenceEn),
              layers: ch.ringDiagram.layers.map((l) => ({
                topLabel: register(l.topLabelEn),
                bottomLabel: register(l.bottomLabelEn),
                linkNote: register(l.linkNoteEn),
              })),
              centerLabel: register(ch.ringDiagram.centerNode.labelEn),
              centerNote: register(ch.ringDiagram.centerNode.noteEn),
            }
          : null,
      })),
    };

    return { sourceTexts: texts, trMapBuilder: indices };
  }, [treatise, prevTreatise, nextTreatise]);

  const trOut = useLiveTranslatedBatch(sourceTexts, locale, !needsLiveTr);
  const pick = (idx: number, arVal: string, enVal: string): string =>
    isAr ? arVal : idx >= 0 ? trOut[idx] || enVal : enVal;

  const openVerseInMushaf = (surah: number, ayah: number) => {
    try {
      sessionStorage.setItem(
        'zahed_quran_jump_target',
        JSON.stringify({
          surah,
          ayah: ayah || 1,
          launchMode: 'read_only',
        })
      );
    } catch {
      // ignore storage errors
    }
    navigate({
      view: 'encyclopedia',
      slug: 'quran',
      branchId: 'mushaf',
    });
  };

  const title = pick(trMapBuilder.title, treatise.titleAr, treatise.titleEn);
  const subtitle = pick(trMapBuilder.subtitle, treatise.subtitleAr, treatise.subtitleEn);
  const bookTitle = pick(
    trMapBuilder.bookTitle,
    treatise.bookProvenance.bookTitleAr,
    treatise.bookProvenance.bookTitleEn
  );
  const summary = pick(
    trMapBuilder.summary,
    treatise.executiveSummaryAr,
    treatise.executiveSummaryEn
  );
  const localizedLaws = treatise.establishedLawsAr.map((arLaw, i) =>
    pick(trMapBuilder.laws[i], arLaw, treatise.establishedLawsEn[i] || arLaw)
  );

  // Build unified audio narration: Intro -> first key Quranic proof -> Scholarly laws
  const firstVerse =
    treatise.chapters.find((c) => c.verses && c.verses.length > 0)?.verses?.[0] ||
    treatise.chapters.find((c) => c.comparison)?.comparison?.left;

  const speechSegments: SpeechSegment[] = [
    {
      kind: 'tts',
      text: `${title}. ${bookTitle}. ${summary}`,
      lang: locale,
      style: 'scholar',
    },
    ...(firstVerse
      ? [{ kind: 'quran' as const, ref: { surah: firstVerse.surahNumber, fromAyah: firstVerse.ayahNumber } }]
      : []),
    {
      kind: 'tts',
      text: localizedLaws.join(' '),
      lang: locale,
      style: 'scholar',
    },
  ];

  const renderVerseCard = (
    v: VerifiedQuranProof,
    key: string,
    trIds?: { ref: number; tr: number; analysis: number }
  ) => {
    const refText = pick(trIds?.ref ?? -1, v.referenceAr, v.referenceEn);
    const trText = trIds ? trOut[trIds.tr] || v.translationEn : v.translationEn;
    const analysisText = pick(
      trIds?.analysis ?? -1,
      v.scholarlyAnalysisAr,
      v.scholarlyAnalysisEn
    );
    return (
      <div
        key={key}
        className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-[var(--accent-secondary)]">{refText}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openVerseInMushaf(v.surahNumber, v.ayahNumber)}
              className="inline-flex items-center gap-1 text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span>{ui.openInMushaf}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                queueStudioCardAndNavigate(
                  {
                    kicker: title,
                    mainText: isAr ? v.arabicText : trText,
                    source: refText,
                    isQuranText: isAr,
                    lockedContent: true,
                  },
                  navigate
                )
              }
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5 shrink-0" />
              <span>{ui.cardBtn}</span>
            </button>
          </div>
        </div>

        <p
          dir="rtl"
          className="font-quran text-xl sm:text-2xl leading-[2.25] text-[var(--text-primary)] text-center py-1"
        >
          ﴿{highlightPhrases(v.arabicText, v.focusPhrasesAr)}﴾
        </p>

        {!isAr && (
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] italic text-center">
            {trText}
          </p>
        )}

        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed pt-2.5 border-t border-[var(--border-hairline)]">
          {analysisText}
        </p>
      </div>
    );
  };

  const renderComparison = (
    comp: VerseComparisonBlock,
    trComp: NonNullable<(typeof trMapBuilder.chapters)[number]['comparison']> | null
  ) => (
    <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 space-y-4">
      <h4 className="font-editorial text-base sm:text-lg font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] flex items-center gap-2">
        <Scale className="w-4 h-4 shrink-0" />
        <span>{pick(trComp?.heading ?? -1, comp.headingAr, comp.headingEn)}</span>
      </h4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {renderVerseCard(
          comp.left,
          `left-${comp.left.surahNumber}-${comp.left.ayahNumber}`,
          trComp?.left
        )}
        {renderVerseCard(
          comp.right,
          `right-${comp.right.surahNumber}-${comp.right.ayahNumber}`,
          trComp?.right
        )}
      </div>
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
        <strong className="text-[var(--accent-secondary)]">{ui.distinctionLabel}</strong>
        {pick(trComp?.rule ?? -1, comp.ruleAr, comp.ruleEn)}
      </div>
    </div>
  );

  const renderRingDiagram = (
    ring: RingSymmetryDiagram,
    trRing: NonNullable<(typeof trMapBuilder.chapters)[number]['ring']> | null
  ) => (
    <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/70 p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1">
          <h4 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] flex items-center gap-2">
            <Compass className="w-4 h-4 shrink-0" />
            <span>{pick(trRing?.title ?? -1, ring.titleAr, ring.titleEn)}</span>
          </h4>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            {pick(trRing?.subtitle ?? -1, ring.subtitleAr, ring.subtitleEn)}
          </p>
        </div>
        <button
          type="button"
          onClick={() => openVerseInMushaf(ring.surahNumber, ring.ayahNumber)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:border-[var(--accent-gold)] cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5 shrink-0" />
          <span>{pick(trRing?.ref ?? -1, ring.referenceAr, ring.referenceEn)}</span>
        </button>
      </div>

      {/* Concentric Ring Pairs */}
      <div className="space-y-3">
        {ring.layers.map((layer, lIdx) => (
          <div
            key={layer.code}
            className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 space-y-2.5"
          >
            <div className="text-xs font-bold text-[var(--accent-secondary)]">{layer.code}</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 space-y-1">
                <div className="text-[11px] font-bold text-[var(--text-muted)]">
                  {pick(
                    trRing?.layers[lIdx]?.topLabel ?? -1,
                    layer.topLabelAr,
                    layer.topLabelEn
                  )}
                </div>
                <p
                  dir="rtl"
                  className="font-quran text-base sm:text-lg leading-[2] text-[var(--text-primary)]"
                >
                  ﴿{layer.topSnippetAr}﴾
                </p>
              </div>
              <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 space-y-1">
                <div className="text-[11px] font-bold text-[var(--text-muted)]">
                  {pick(
                    trRing?.layers[lIdx]?.bottomLabel ?? -1,
                    layer.bottomLabelAr,
                    layer.bottomLabelEn
                  )}
                </div>
                <p
                  dir="rtl"
                  className="font-quran text-base sm:text-lg leading-[2] text-[var(--text-primary)]"
                >
                  ﴿{layer.bottomSnippetAr}﴾
                </p>
              </div>
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              {pick(trRing?.layers[lIdx]?.linkNote ?? -1, layer.linkNoteAr, layer.linkNoteEn)}
            </p>
          </div>
        ))}

        {/* Central Focal Axis */}
        <div className="rounded-xl border border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-5 text-center space-y-2">
          <div className="text-xs font-bold text-[var(--zahed-gold)]">
            {ring.centerNode.code} ·{' '}
            {pick(trRing?.centerLabel ?? -1, ring.centerNode.labelAr, ring.centerNode.labelEn)}
          </div>
          <p dir="rtl" className="font-quran text-xl sm:text-2xl leading-[2.1]">
            ﴿{ring.centerNode.snippetAr}﴾
          </p>
          <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/85 max-w-2xl mx-auto leading-relaxed">
            {pick(trRing?.centerNote ?? -1, ring.centerNode.noteAr, ring.centerNode.noteEn)}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <article className="space-y-6">
      {/* Header Banner */}
      <header className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-bold text-[var(--zahed-gold)]">
              {pick(trMapBuilder.volumeLabel, treatise.volumeLabelAr, treatise.volumeLabelEn)}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug">{title}</h2>
            <p className="text-sm text-[var(--zahed-ivory)]/85 leading-relaxed">{subtitle}</p>
          </div>
          <ShareDirectLinkButton
            route={{ view: 'encyclopedia', slug: 'miracles', branchId: treatise.id }}
            title={title}
            variant="onDark"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <SpeakArabicButton
            id={`quran_eng_treatise_${treatise.id}_${locale}`}
            textAr={`${title}. ${summary}`}
            segments={speechSegments}
            speechLang={locale}
            voiceStyle="scholar"
          />
        </div>
      </header>

      {/* Authoritative Book / Volume Provenance Card */}
      <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-3.5">
        <div className="flex items-center gap-2 text-xs font-bold text-[var(--accent-secondary)]">
          <BookMarked className="w-4 h-4 shrink-0" />
          <span>{ui.provenanceHeading}</span>
        </div>

        <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 text-xs sm:text-sm">
          <div>
            <dt className="text-[var(--text-muted)] font-semibold">{ui.bookField}</dt>
            <dd className="font-bold text-[var(--text-primary)] mt-0.5">{bookTitle}</dd>
          </div>
          <div>
            <dt className="text-[var(--text-muted)] font-semibold">{ui.authorField}</dt>
            <dd className="font-bold text-[var(--text-primary)] mt-0.5">
              {pick(
                trMapBuilder.author,
                treatise.bookProvenance.authorAr,
                treatise.bookProvenance.authorEn
              )}
            </dd>
          </div>
          <div>
            <dt className="text-[var(--text-muted)] font-semibold">{ui.eraField}</dt>
            <dd className="text-[var(--text-secondary)] mt-0.5">
              {pick(trMapBuilder.era, treatise.bookProvenance.eraAr, treatise.bookProvenance.eraEn)}{' '}
              ·{' '}
              {pick(
                trMapBuilder.discipline,
                treatise.bookProvenance.disciplineAr,
                treatise.bookProvenance.disciplineEn
              )}
            </dd>
          </div>
          <div>
            <dt className="text-[var(--text-muted)] font-semibold">{ui.editionField}</dt>
            <dd className="text-[var(--text-secondary)] mt-0.5">
              {pick(
                trMapBuilder.edition,
                treatise.bookProvenance.editionRefAr,
                treatise.bookProvenance.editionRefEn
              )}
            </dd>
          </div>
        </dl>

        <div className="pt-3 border-t border-[var(--border-hairline)] text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
          <strong className="text-[var(--text-primary)]">{ui.methodologyLabel}</strong>
          {pick(
            trMapBuilder.methodology,
            treatise.bookProvenance.bookMethodologyAr,
            treatise.bookProvenance.bookMethodologyEn
          )}
        </div>
      </section>

      {/* Chapter Index Navigation */}
      <nav
        aria-label={ui.tocAria}
        className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-2.5"
      >
        <p className="text-xs font-bold text-[var(--text-muted)]">{ui.tocHeading}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {treatise.chapters.map((ch, chIdx) => (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="text-xs sm:text-sm font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline leading-snug"
            >
              {pick(trMapBuilder.chapters[chIdx].title, ch.titleAr, ch.titleEn)}
            </a>
          ))}
        </div>
      </nav>

      {/* Deep Multi-Section Chapters */}
      <div className="space-y-5">
        {treatise.chapters.map((ch, chIdx) => {
          const chTr = trMapBuilder.chapters[chIdx];
          return (
            <section
              key={ch.id}
              id={ch.id}
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5 scroll-mt-20"
            >
              <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] leading-snug">
                {pick(chTr.title, ch.titleAr, ch.titleEn)}
              </h3>

              <div className="space-y-4">
                {(isAr ? ch.paragraphsAr : ch.paragraphsEn).map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-sm sm:text-base text-[var(--text-primary)] leading-[2.05] whitespace-pre-line"
                  >
                    {isAr ? para : trOut[chTr.paragraphs[pIdx]] || para}
                  </p>
                ))}
              </div>

              {ch.ringDiagram && renderRingDiagram(ch.ringDiagram, chTr.ring)}
              {ch.comparison && renderComparison(ch.comparison, chTr.comparison)}

              {ch.verses && ch.verses.length > 0 && (
                <div className="space-y-3.5">
                  {ch.verses.map((v, vIdx) =>
                    renderVerseCard(
                      v,
                      `${ch.id}-v-${v.surahNumber}-${v.ayahNumber}-${vIdx}`,
                      chTr.verses[vIdx]
                    )
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Established Formal Laws Derived From the Book */}
      <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-6 sm:p-7 space-y-4">
        <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
          {ui.lawsHeading}
        </h3>
        <ol className="space-y-2.5 text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
          {localizedLaws.map((law, idx) => (
            <li
              key={idx}
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3"
            >
              {law}
            </li>
          ))}
        </ol>
      </section>

      {/* Al-Azhar Guardrail & Full Bibliography */}
      <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-6 space-y-4">
        <div className="space-y-1.5">
          <h3 className="text-sm font-bold text-[var(--accent-secondary)] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>{ui.guardrailHeading}</span>
          </h3>
          <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
            {pick(trMapBuilder.guardrail, treatise.azharGuardrailAr, treatise.azharGuardrailEn)}
          </p>
        </div>

        <div className="pt-4 border-t border-[var(--border-hairline)] space-y-1.5">
          <p className="text-xs font-bold text-[var(--text-muted)]">{ui.bibliographyHeading}</p>
          <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)]">
            {treatise.bibliographyAr.map((srcAr, idx) => (
              <li key={idx}>
                •{' '}
                {pick(
                  trMapBuilder.bibliography[idx] ?? -1,
                  srcAr,
                  treatise.bibliographyEn[idx] || srcAr
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Next / Previous Monograph Navigation */}
      <nav className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        {prevTreatise ? (
          <button
            type="button"
            onClick={() => onSelectTreatise(prevTreatise.id)}
            className="text-start rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-4 transition-colors cursor-pointer space-y-1"
          >
            <div className="text-xs font-bold text-[var(--text-muted)] inline-flex items-center gap-1">
              <BackArrow className="w-3.5 h-3.5" />
              <span>{ui.prevMonograph}</span>
            </div>
            <div className="font-editorial text-base font-bold text-[var(--text-primary)] leading-snug">
              {pick(trMapBuilder.prevTitle, prevTreatise.titleAr, prevTreatise.titleEn)}
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextTreatise && (
          <button
            type="button"
            onClick={() => onSelectTreatise(nextTreatise.id)}
            className="text-start rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-4 transition-colors cursor-pointer space-y-1"
          >
            <div className="text-xs font-bold text-[var(--text-muted)] inline-flex items-center gap-1">
              <span>{ui.nextMonograph}</span>
              <ForwardArrow className="w-3.5 h-3.5" />
            </div>
            <div className="font-editorial text-base font-bold text-[var(--text-primary)] leading-snug">
              {pick(trMapBuilder.nextTitle, nextTreatise.titleAr, nextTreatise.titleEn)}
            </div>
          </button>
        )}
      </nav>
    </article>
  );
};
