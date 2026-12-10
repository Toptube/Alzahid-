import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Star,
  Volume2,
} from 'lucide-react';
import type { AppLocale } from '../../i18n/languages';

/* ============================================================================
 * Extra Game 6: «أكمل السورة القصيرة» (Short Surah Completion Challenge)
 * ============================================================================ */

interface SurahChallenge {
  id: string;
  surahAr: string;
  surahEn: string;
  promptAr: string;
  promptEn: string;
  options: Array<{ ar: string; en: string }>;
  correctIdx: number;
  praiseAr: string;
  praiseEn: string;
}

const SHORT_SURAH_CHALLENGES: SurahChallenge[] = [
  {
    id: 'ikhlas',
    surahAr: 'سورة الإخلاص',
    surahEn: 'Surah Al-Ikhlas',
    promptAr: 'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ ...',
    promptEn: 'Qul Huwa Allahu Ahad — Allahu ...',
    options: [
      { ar: 'الصَّمَدُ', en: 'As-Samad' },
      { ar: 'الرَّحِيمُ', en: 'Ar-Rahim' },
      { ar: 'الْعَظِيمُ', en: 'Al-Azim' },
    ],
    correctIdx: 0,
    praiseAr: 'ما شاء الله! «اللَّهُ الصَّمَدُ» — سورة الإخلاص تعدل ثلث القرآن!',
    praiseEn: 'MashAllah! "Allahu As-Samad" — Surah Al-Ikhlas equals one-third of the Quran!',
  },
  {
    id: 'fatihah',
    surahAr: 'سورة الفاتحة',
    surahEn: 'Surah Al-Fatihah',
    promptAr: 'الْحَمْدُ لِلَّهِ رَبِّ ...',
    promptEn: 'Alhamdu lillahi Rabbi ...',
    options: [
      { ar: 'النَّاسِ', en: 'An-Nas' },
      { ar: 'الْعَالَمِينَ', en: 'Al-Alamin' },
      { ar: 'الْفَلَقِ', en: 'Al-Falaq' },
    ],
    correctIdx: 1,
    praiseAr: 'بطل القرآن! «الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ»!',
    praiseEn: 'Quran Star! "Alhamdu lillahi Rabbil Alamin"!',
  },
  {
    id: 'kawthar',
    surahAr: 'سورة الكوثر',
    surahEn: 'Surah Al-Kawthar',
    promptAr: 'إِنَّا أَعْطَيْنَاكَ ...',
    promptEn: 'Inna a’taynaka ...',
    options: [
      { ar: 'الْكَوْثَرَ', en: 'Al-Kawthar' },
      { ar: 'الْعَصْرَ', en: 'Al-Asr' },
      { ar: 'الْفَجْرَ', en: 'Al-Fajr' },
    ],
    correctIdx: 0,
    praiseAr: 'ممتاز! الكوثر نهر جميل جداً في الجنة للنبي ﷺ!',
    praiseEn: 'Wonderful! Al-Kawthar is a sparkling river in Paradise!',
  },
  {
    id: 'falaq',
    surahAr: 'سورة الفلق',
    surahEn: 'Surah Al-Falaq',
    promptAr: 'قُلْ أَعُوذُ بِرَبِّ ...',
    promptEn: 'Qul a’udhu bi-Rabbi ...',
    options: [
      { ar: 'الْقَمَرِ', en: 'Al-Qamar' },
      { ar: 'الشَّمْسِ', en: 'Ash-Shams' },
      { ar: 'الْفَلَقِ', en: 'Al-Falaq' },
    ],
    correctIdx: 2,
    praiseAr: 'شاطر جداً! سورة الفلق تحفظنا بإذن الله في الصباح والمساء!',
    praiseEn: 'Awesome! Surah Al-Falaq protects us morning and evening!',
  },
  {
    id: 'nas',
    surahAr: 'سورة الناس',
    surahEn: 'Surah An-Nas',
    promptAr: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ ...',
    promptEn: 'Qul a’udhu bi-Rabbin-Nas — Maliki ...',
    options: [
      { ar: 'النَّاسِ', en: 'An-Nas' },
      { ar: 'الأَرْضِ', en: 'Al-Ard' },
      { ar: 'اللَّيْلِ', en: 'Al-Layl' },
    ],
    correctIdx: 0,
    praiseAr: 'يا سلام عليك! «مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ»!',
    praiseEn: 'Brilliant! "Malikin-Nas, Ilahin-Nas"!',
  },
  {
    id: 'asr',
    surahAr: 'سورة العصر',
    surahEn: 'Surah Al-Asr',
    promptAr: 'وَالْعَصْرِ ۝ إِنَّ الْإِنسَانَ لَفِي ...',
    promptEn: 'Wal-Asr — Innal-insana lafi ...',
    options: [
      { ar: 'خُسْرٍ', en: 'Khusr' },
      { ar: 'نُورٍ', en: 'Nur' },
      { ar: 'فَرَحٍ', en: 'Farah' },
    ],
    correctIdx: 0,
    praiseAr: 'هايل يا بطل! إلا الذين آمنوا وعملوا الصالحات وتواصوا بالحق وبالصبر!',
    praiseEn: 'Super job! Except those who believe and do good deeds!',
  },
];

/* ============================================================================
 * Extra Game 7: «مغامرة الأنبياء» (Guess the Prophet Adventure!)
 * ============================================================================ */

interface ProphetRiddle {
  id: string;
  emoji: string;
  clueAr: string;
  clueEn: string;
  options: Array<{ ar: string; en: string }>;
  correctIdx: number;
  praiseAr: string;
  praiseEn: string;
}

const PROPHET_RIDDLES: ProphetRiddle[] = [
  {
    id: 'riddle-nuh',
    emoji: '🚢',
    clueAr: 'نبي عظيم بنى سفينة كبيرة بأمر الله وحمل فيها المؤمنين والحيوانات فنجّاهم الله من الطوفان!',
    clueEn: 'A noble prophet who built a giant Ark by Allah’s command to save the believers and animals from the flood!',
    options: [
      { ar: 'سيدنا نوح عليه السلام', en: 'Prophet Nuh (AS)' },
      { ar: 'سيدنا داود عليه السلام', en: 'Prophet Dawud (AS)' },
      { ar: 'سيدنا هود عليه السلام', en: 'Prophet Hud (AS)' },
    ],
    correctIdx: 0,
    praiseAr: 'برافو! سيدنا نوح عليه السلام وصبره الجميل مع السفينة!',
    praiseEn: 'Bravo! Prophet Nuh (AS) and his great Ark!',
  },
  {
    id: 'riddle-yunus',
    emoji: '🐋',
    clueAr: 'نبي كريم ابتلعه حوت كبير في البحر، فسبّح الله «لا إله إلا أنت سبحانك» فنجّاه الله على الشاطئ!',
    clueEn: 'A prophet swallowed by a giant whale who praised Allah inside the sea and was safely rescued!',
    options: [
      { ar: 'سيدنا صالح عليه السلام', en: 'Prophet Salih (AS)' },
      { ar: 'سيدنا يونس عليه السلام', en: 'Prophet Yunus (AS)' },
      { ar: 'سيدنا يوسف عليه السلام', en: 'Prophet Yusuf (AS)' },
    ],
    correctIdx: 1,
    praiseAr: 'عبقري! سيدنا يونس عليه السلام صاحب الحوت ودعاء الفرج!',
    praiseEn: 'Genius! Prophet Yunus (AS) and the whale!',
  },
  {
    id: 'riddle-musa',
    emoji: '🌊',
    clueAr: 'نبي ضرب بعصاه البحر بأمر الله فانشقّ نصفين ليعبر المؤمنون بسلام!',
    clueEn: 'A prophet who struck the sea with his staff by Allah’s command, parting the waters for the believers!',
    options: [
      { ar: 'سيدنا موسى عليه السلام', en: 'Prophet Musa (AS)' },
      { ar: 'سيدنا شعيب عليه السلام', en: 'Prophet Shuayb (AS)' },
      { ar: 'سيدنا أيوب عليه السلام', en: 'Prophet Ayyub (AS)' },
    ],
    correctIdx: 0,
    praiseAr: 'ممتاز! سيدنا موسى عليه السلام كليم الله!',
    praiseEn: 'Awesome! Prophet Musa (AS) who parted the sea!',
  },
  {
    id: 'riddle-sulaiman',
    emoji: '🐜',
    clueAr: 'نبي علّمه الله لغة الطير والهدهد، وسمع نملة صغيرة تتكلم فابتسم وشكر الله!',
    clueEn: 'A prophet who understood the language of birds and ants, smiling gratefully when he heard a tiny ant!',
    options: [
      { ar: 'سيدنا إدريس عليه السلام', en: 'Prophet Idris (AS)' },
      { ar: 'سيدنا زكريا عليه السلام', en: 'Prophet Zakariyya (AS)' },
      { ar: 'سيدنا سليمان عليه السلام', en: 'Prophet Sulaiman (AS)' },
    ],
    correctIdx: 2,
    praiseAr: 'رائع! سيدنا سليمان عليه السلام والنملة الذكية!',
    praiseEn: 'Fantastic! Prophet Sulaiman (AS) and the little ant!',
  },
  {
    id: 'riddle-ibrahim',
    emoji: '🕋',
    clueAr: 'خليل الله الذي بنى الكعبة المشرفة مع ابنه إسماعيل وجعل الله النار عليه برداً وسلاماً!',
    clueEn: 'The Friend of Allah who built the Holy Kaaba with his son Ismail, and for whom the fire turned cool and peaceful!',
    options: [
      { ar: 'سيدنا إبراهيم عليه السلام', en: 'Prophet Ibrahim (AS)' },
      { ar: 'سيدنا إسحاق عليه السلام', en: 'Prophet Ishaq (AS)' },
      { ar: 'سيدنا هارون عليه السلام', en: 'Prophet Harun (AS)' },
    ],
    correctIdx: 0,
    praiseAr: 'أحسنت يا بطل! سيدنا إبراهيم خليل الرحمن عليه السلام!',
    praiseEn: 'Well done, hero! Prophet Ibrahim (AS), Friend of Allah!',
  },
  {
    id: 'riddle-muhammad',
    emoji: '🌙',
    clueAr: 'خاتم الأنبياء والرحمة المهداة للعالمين، لُقّب بالصادق الأمين ونزل عليه القرآن الكريم في غار حراء!',
    clueEn: 'The Seal of the Prophets, known as Al-Sadiq Al-Amin, who received the Noble Quran in Cave Hira!',
    options: [
      { ar: 'سيدنا عيسى عليه السلام', en: 'Prophet Isa (AS)' },
      { ar: 'سيدنا محمد ﷺ', en: 'Prophet Muhammad ﷺ' },
      { ar: 'سيدنا يحيى عليه السلام', en: 'Prophet Yahya (AS)' },
    ],
    correctIdx: 1,
    praiseAr: 'اللهم صلّ وسلّم على حبيبنا سيدنا محمد ﷺ! إجابة ذهبية!',
    praiseEn: 'Peace and blessings upon our beloved Prophet Muhammad ﷺ!',
  },
];

interface ExtraGameCallbacks {
  locale: AppLocale;
  isAr: boolean;
  onCelebrate: (message: string, starsEarned: number) => void;
  onGentleTryAgain: () => void;
  onSpeak: (text: string) => void;
}

const EXTRA_GAME_UI: Record<
  AppLocale,
  {
    hearAyah: string;
    pickWord: string;
    nextSurah: string;
    prophetTitle: string;
    hearClue: string;
    nextProphet: string;
  }
> = {
  ar: {
    hearAyah: 'اسمع الآية',
    pickWord: 'اختر الكلمة القرآنية الصحيحة لتُكمل الآية:',
    nextSurah: 'السورة التالية ←',
    prophetTitle: 'لغز الأنبياء',
    hearClue: 'اسمع اللغز',
    nextProphet: 'النبي التالي ←',
  },
  en: {
    hearAyah: 'Hear Ayah',
    pickWord: 'Pick the right word to complete the verse:',
    nextSurah: 'Next Surah →',
    prophetTitle: 'Prophet Adventure',
    hearClue: 'Hear Clue',
    nextProphet: 'Next Prophet →',
  },
  es: {
    hearAyah: 'Escuchar aleya',
    pickWord: 'Elige la palabra correcta para completar la aleya:',
    nextSurah: 'Siguiente sura →',
    prophetTitle: 'Aventura de los Profetas',
    hearClue: 'Escuchar pista',
    nextProphet: 'Siguiente Profeta →',
  },
  fr: {
    hearAyah: 'Écouter le verset',
    pickWord: 'Choisis le bon mot pour compléter le verset :',
    nextSurah: 'Sourate suivante →',
    prophetTitle: 'Aventure des Prophètes',
    hearClue: 'Écouter l’indice',
    nextProphet: 'Prophète suivant →',
  },
  nl: {
    hearAyah: 'Hoor vers',
    pickWord: 'Kies het juiste woord om de aya af te maken:',
    nextSurah: 'Volgende Soera →',
    prophetTitle: 'Profeten-avontuur',
    hearClue: 'Hoor hint',
    nextProphet: 'Volgende Profeet →',
  },
  de: {
    hearAyah: 'Vers anhören',
    pickWord: 'Wähle das richtige Wort, um den Vers zu vervollständigen:',
    nextSurah: 'Nächste Sure →',
    prophetTitle: 'Propheten-Abenteuer',
    hearClue: 'Hinweis anhören',
    nextProphet: 'Nächster Prophet →',
  },
  tr: {
    hearAyah: 'Ayeti Dinle',
    pickWord: 'Ayeti tamamlamak için doğru kelimeyi seç:',
    nextSurah: 'Sonraki Sure →',
    prophetTitle: 'Peygamber Macerası',
    hearClue: 'İpucunu Dinle',
    nextProphet: 'Sonraki Peygamber →',
  },
  id: {
    hearAyah: 'Dengar Ayat',
    pickWord: 'Pilih kata yang tepat untuk melengkapi ayat:',
    nextSurah: 'Surah Berikutnya →',
    prophetTitle: 'Petualangan Nabi',
    hearClue: 'Dengar Petunjuk',
    nextProphet: 'Nabi Berikutnya →',
  },
  it: {
    hearAyah: 'Ascolta Versetto',
    pickWord: 'Scegli la parola giusta per completare il versetto:',
    nextSurah: 'Sura Successiva →',
    prophetTitle: 'Avventura dei Profeti',
    hearClue: 'Ascolta Indizio',
    nextProphet: 'Prossimo Profeta →',
  },
};

export const ShortSurahGamePanel: React.FC<ExtraGameCallbacks> = ({
  locale,
  isAr,
  onCelebrate,
  onGentleTryAgain,
  onSpeak,
}) => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const item = SHORT_SURAH_CHALLENGES[idx];
  const ui = EXTRA_GAME_UI[locale] || EXTRA_GAME_UI.en;
  const isCorrect = picked === item.correctIdx;

  const handleChoose = (oIdx: number) => {
    setPicked(oIdx);
    if (oIdx === item.correctIdx) {
      onCelebrate(isAr ? item.praiseAr : item.praiseEn, 2);
    } else {
      onGentleTryAgain();
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
            <BookOpen className="w-4 h-4" />
            <span>
              {isAr ? item.surahAr : item.surahEn} ({idx + 1}/{SHORT_SURAH_CHALLENGES.length})
            </span>
          </span>
          <button
            type="button"
            onClick={() => onSpeak(isAr ? item.promptAr : item.promptEn)}
            className="min-h-[34px] px-3 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5 text-[var(--zahed-gold)]" />
            <span>{ui.hearAyah}</span>
          </button>
        </div>

        <div className="rounded-2xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-5 text-center space-y-2">
          <p className="font-quran text-2xl sm:text-3xl leading-[2.1] text-[var(--zahed-gold)]">
            {isAr ? item.promptAr : item.promptEn}
          </p>
          <p className="text-xs text-white/80">{ui.pickWord}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {item.options.map((opt, oIdx) => {
            const selected = picked === oIdx;
            const right = oIdx === item.correctIdx;
            let cls =
              'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]';
            if (selected && right) cls = 'border-emerald-500 bg-emerald-600 text-white';
            else if (selected && !right) cls = 'border-amber-500 bg-amber-500/15 text-[var(--text-primary)]';
            return (
              <button
                key={oIdx}
                type="button"
                onClick={() => handleChoose(oIdx)}
                className={`min-h-[52px] px-4 py-3 rounded-xl border text-base sm:text-lg font-bold transition-colors cursor-pointer ${cls}`}
              >
                {isAr ? opt.ar : opt.en}
              </button>
            );
          })}
        </div>

        {isCorrect && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <span className="text-xs sm:text-sm font-bold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{isAr ? item.praiseAr : item.praiseEn}</span>
            </span>
            <button
              type="button"
              onClick={() => {
                setIdx((v) => (v + 1) % SHORT_SURAH_CHALLENGES.length);
                setPicked(null);
              }}
              className="min-h-[38px] px-4 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer"
            >
              {ui.nextSurah}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export const ProphetAdventureGamePanel: React.FC<ExtraGameCallbacks> = ({
  locale,
  isAr,
  onCelebrate,
  onGentleTryAgain,
  onSpeak,
}) => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const item = PROPHET_RIDDLES[idx];
  const ui = EXTRA_GAME_UI[locale] || EXTRA_GAME_UI.en;
  const isCorrect = picked === item.correctIdx;

  const handleChoose = (oIdx: number) => {
    setPicked(oIdx);
    if (oIdx === item.correctIdx) {
      onCelebrate(isAr ? item.praiseAr : item.praiseEn, 3);
    } else {
      onGentleTryAgain();
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
            <Star className="w-4 h-4" />
            <span>
              {ui.prophetTitle} ({idx + 1}/{PROPHET_RIDDLES.length})
            </span>
          </span>
          <button
            type="button"
            onClick={() => onSpeak(isAr ? item.clueAr : item.clueEn)}
            className="min-h-[34px] px-3 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5 text-[var(--zahed-gold)]" />
            <span>{ui.hearClue}</span>
          </button>
        </div>

        <div className="rounded-2xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-5 text-center space-y-2.5">
          <div className="text-4xl sm:text-5xl">{item.emoji}</div>
          <p className="font-editorial text-base sm:text-lg font-bold leading-relaxed">
            {isAr ? item.clueAr : item.clueEn}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {item.options.map((opt, oIdx) => {
            const selected = picked === oIdx;
            const right = oIdx === item.correctIdx;
            let cls =
              'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]';
            if (selected && right) cls = 'border-emerald-500 bg-emerald-600 text-white';
            else if (selected && !right) cls = 'border-amber-500 bg-amber-500/15 text-[var(--text-primary)]';
            return (
              <button
                key={oIdx}
                type="button"
                onClick={() => handleChoose(oIdx)}
                className={`min-h-[50px] px-3.5 py-2.5 rounded-xl border text-sm font-bold transition-colors cursor-pointer ${cls}`}
              >
                {isAr ? opt.ar : opt.en}
              </button>
            );
          })}
        </div>

        {isCorrect && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <span className="text-xs sm:text-sm font-bold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{isAr ? item.praiseAr : item.praiseEn}</span>
            </span>
            <button
              type="button"
              onClick={() => {
                setIdx((v) => (v + 1) % PROPHET_RIDDLES.length);
                setPicked(null);
              }}
              className="min-h-[38px] px-4 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer"
            >
              {ui.nextProphet}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
