import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Palette,
  Plus,
  Share2,
  Heart,
  Trash2,
  UserPlus,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import {
  buildCircleWhatsAppInviteText,
  createFamilyCircle,
  decodeCircleInviteInput,
  getCircleDhikrTotal,
  getCircleKhatmahStats,
  loadFamilyCirclesState,
  saveFamilyCirclesState,
  type FamilyCircle,
  type FamilyCirclesState,
  type FamilyCircleType,
} from '../../lib/familyCirclesService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import {
  loadWorshipPrefs,
  playBeadTick,
  playCompletionChime,
  triggerGentleVibration,
  unlockAudioContext,
} from '../../lib/worshipAudioEngine';

interface CirclesCopy {
  title: string;
  subtitle: string;
  createTitle: string;
  joinTitle: string;
  circleNamePlaceholder: string;
  yourNamePlaceholder: string;
  typeKhatmah: string;
  typeDhikr: string;
  createBtn: string;
  joinPlaceholder: string;
  joinBtn: string;
  joinError: string;
  copyInvite: string;
  copied: string;
  studioBtn: string;
  addMemberPlaceholder: string;
  addMemberBtn: string;
  activeMemberLabel: string;
  juzGridHint: string;
  dhikrAdd33: string;
  dhikrAdd100: string;
  emptyState: string;
  deleteCircle: string;
  completedJuz: (done: number) => string;
}

const CIRCLES_COPY: Record<AppLocale, CirclesCopy> = {
  ar: {
    title: 'حلقات العائلة والختمة المشتركة',
    subtitle: 'أنشئ ختمة عائلية (٣٠ جزءاً) أو حلقة ذكر أسبوعية مع أهلك وأصدقائك وشارك كود الدعوة عبر واتساب بضغطة واحدة.',
    createTitle: 'إنشاء حلقة جديدة',
    joinTitle: 'الانضمام بكود أو رسالة دعوة',
    circleNamePlaceholder: 'مثال: ختمة العائلة الأسبوعية',
    yourNamePlaceholder: 'اسمك في الحلقة (مثال: أحمد)',
    typeKhatmah: 'ختمة القرآن (٣٠ جزءاً)',
    typeDhikr: 'تحدي الذكر والتسبيح',
    createBtn: 'إنشاء الحلقة وتوليد الكود',
    joinPlaceholder: 'الصق كود الدعوة (مثل ZHD-4829) أو رسالة واتساب...',
    joinBtn: 'انضمام ومزامنة',
    joinError: 'تأكد من لصق كود دعوة صحيح (مثل ZHD-4829) أو رسالة الدعوة كاملة.',
    copyInvite: 'نسخ دعوة واتساب',
    copied: 'تم النسخ ✓',
    studioBtn: 'صمّم بطاقة الحلقة',
    addMemberPlaceholder: 'أضف فرداً من العائلة (أمي، أبي...)',
    addMemberBtn: 'إضافة',
    activeMemberLabel: 'المشارك النشط الآن:',
    juzGridHint: 'اضغط على أي جزء لحجزه باسم المشارك النشط، ثم اضغط مرة أخرى لإتمامه ✓',
    dhikrAdd33: '+٣٣ تسبيحة',
    dhikrAdd100: '+١٠٠ تسبيحة',
    emptyState: 'لم تنشئ أو تنضم لأي حلقة عائلية بعد — ابدأ الآن بإنشاء «ختمة العائلة» في ثوانٍ!',
    deleteCircle: 'حذف الحلقة',
    completedJuz: (done) => `أُتمّ ${done} من ٣٠ جزءاً`,
  },
  en: {
    title: 'Family Khatmah & Dhikr Circles',
    subtitle: 'Create a 30-Juz family Quran Khatmah or weekly Dhikr circle and share a one-tap invite code on WhatsApp.',
    createTitle: 'Create New Circle',
    joinTitle: 'Join via Invite Code / Message',
    circleNamePlaceholder: 'e.g., Weekly Family Khatmah',
    yourNamePlaceholder: 'Your name in the circle',
    typeKhatmah: '30-Juz Quran Khatmah',
    typeDhikr: 'Weekly Dhikr Challenge',
    createBtn: 'Create Circle & Code',
    joinPlaceholder: 'Paste invite code (e.g. ZHD-4829) or WhatsApp invite...',
    joinBtn: 'Join & Sync',
    joinError: 'Please paste a valid ZHD invite code or full invitation text.',
    copyInvite: 'Copy WhatsApp Invite',
    copied: 'Copied ✓',
    studioBtn: 'Design Circle Card',
    addMemberPlaceholder: 'Add family member...',
    addMemberBtn: 'Add',
    activeMemberLabel: 'Active participant:',
    juzGridHint: 'Tap any Juz once to claim it, tap again to mark completed ✓',
    dhikrAdd33: '+33 Dhikr',
    dhikrAdd100: '+100 Dhikr',
    emptyState: 'No family circles yet — create a Family Khatmah circle in seconds!',
    deleteCircle: 'Delete Circle',
    completedJuz: (done) => `${done} of 30 Juz completed`,
  },
  es: {
    title: 'Círculos Familiares de Khatmah y Dhikr',
    subtitle: 'Crea una Khatmah familiar (30 Juz) o un reto semanal de Dhikr y comparte el código por WhatsApp.',
    createTitle: 'Crear nuevo círculo',
    joinTitle: 'Unirse con código o mensaje',
    circleNamePlaceholder: 'Ej.: Khatmah familiar semanal',
    yourNamePlaceholder: 'Tu nombre en el círculo',
    typeKhatmah: 'Khatmah del Corán (30 Juz)',
    typeDhikr: 'Reto semanal de Dhikr',
    createBtn: 'Crear círculo y código',
    joinPlaceholder: 'Pega el código ZHD-... o la invitación de WhatsApp',
    joinBtn: 'Unirse y sincronizar',
    joinError: 'Pega un código ZHD válido o el texto completo de invitación.',
    copyInvite: 'Copiar invitación WhatsApp',
    copied: 'Copiado ✓',
    studioBtn: 'Diseñar tarjeta',
    addMemberPlaceholder: 'Añadir familiar...',
    addMemberBtn: 'Añadir',
    activeMemberLabel: 'Participante activo:',
    juzGridHint: 'Toca un Juz para reservarlo y vuelve a tocarlo para marcarlo completado ✓',
    dhikrAdd33: '+33 Dhikr',
    dhikrAdd100: '+100 Dhikr',
    emptyState: 'Aún no tienes círculos familiares — ¡crea uno en segundos!',
    deleteCircle: 'Eliminar círculo',
    completedJuz: (done) => `${done} de 30 Juz completados`,
  },
  fr: {
    title: 'Cercles Familiaux de Khatmah & Dhikr',
    subtitle: 'Créez une Khatmah familiale (30 Juz) ou un défi de Dhikr hebdomadaire avec un code d’invitation simple.',
    createTitle: 'Créer un cercle',
    joinTitle: 'Rejoindre avec un code',
    circleNamePlaceholder: 'Ex : Khatmah Familiale',
    yourNamePlaceholder: 'Votre prénom',
    typeKhatmah: 'Khatmah (30 Juz)',
    typeDhikr: 'Défi Dhikr',
    createBtn: 'Créer le cercle',
    joinPlaceholder: 'Collez le code ZHD-... ou le message d’invitation',
    joinBtn: 'Rejoindre',
    joinError: 'Code ou message d’invitation invalide.',
    copyInvite: 'Copier l’invitation',
    copied: 'Copié ✓',
    studioBtn: 'Carte Studio',
    addMemberPlaceholder: 'Ajouter un proche...',
    addMemberBtn: 'Ajouter',
    activeMemberLabel: 'Membre actif :',
    juzGridHint: 'Touchez un Juz pour le réserver, puis encore pour le valider ✓',
    dhikrAdd33: '+33 Dhikr',
    dhikrAdd100: '+100 Dhikr',
    emptyState: 'Aucun cercle familial pour le moment — créez le vôtre !',
    deleteCircle: 'Supprimer',
    completedJuz: (done) => `${done}/30 Juz terminés`,
  },
  nl: {
    title: 'Familie Khatmah & Dhikr Kringen',
    subtitle: 'Maak een familie-Khatmah (30 Juz) of wekelijkse Dhikr-kring en deel een uitnodigingscode.',
    createTitle: 'Nieuwe kring maken',
    joinTitle: 'Deelnemen met code',
    circleNamePlaceholder: 'Bijv. Familie Khatmah',
    yourNamePlaceholder: 'Jouw naam',
    typeKhatmah: 'Khatmah (30 Juz)',
    typeDhikr: 'Dhikr Uitdaging',
    createBtn: 'Kring aanmaken',
    joinPlaceholder: 'Plak ZHD-code of WhatsApp-uitnodiging...',
    joinBtn: 'Deelnemen',
    joinError: 'Ongeldige uitnodigingscode.',
    copyInvite: 'Uitnodiging kopiëren',
    copied: 'Gekopieerd ✓',
    studioBtn: 'Studio Kaart',
    addMemberPlaceholder: 'Familielid toevoegen...',
    addMemberBtn: 'Toevoegen',
    activeMemberLabel: 'Actieve deelnemer:',
    juzGridHint: 'Tik op een Juz om te reserveren, nogmaals om af te ronden ✓',
    dhikrAdd33: '+33 Dhikr',
    dhikrAdd100: '+100 Dhikr',
    emptyState: 'Nog geen familiekringen — maak er nu een aan!',
    deleteCircle: 'Verwijderen',
    completedJuz: (done) => `${done}/30 Juz voltooid`,
  },
  de: {
    title: 'Familien-Khatmah & Dhikr-Kreise',
    subtitle: 'Starte eine 30-Juz-Familien-Khatmah oder eine wöchentliche Dhikr-Runde per Einladungscode.',
    createTitle: 'Neuen Kreis erstellen',
    joinTitle: 'Mit Code beitreten',
    circleNamePlaceholder: 'z.B. Familien-Khatmah',
    yourNamePlaceholder: 'Dein Name',
    typeKhatmah: 'Khatmah (30 Juz)',
    typeDhikr: 'Dhikr-Runde',
    createBtn: 'Kreis erstellen',
    joinPlaceholder: 'ZHD-Code oder Einladung einfügen...',
    joinBtn: 'Beitreten',
    joinError: 'Ungültiger Einladungscode.',
    copyInvite: 'Einladung kopieren',
    copied: 'Kopiert ✓',
    studioBtn: 'Studio-Karte',
    addMemberPlaceholder: 'Familienmitglied hinzufügen...',
    addMemberBtn: 'Hinzufügen',
    activeMemberLabel: 'Aktives Mitglied:',
    juzGridHint: 'Tippe auf einen Juz zum Reservieren, erneut zum Abschließen ✓',
    dhikrAdd33: '+33 Dhikr',
    dhikrAdd100: '+100 Dhikr',
    emptyState: 'Noch keine Familienkreise — starte jetzt deine erste Khatmah!',
    deleteCircle: 'Löschen',
    completedJuz: (done) => `${done}/30 Juz abgeschlossen`,
  },
  tr: {
    title: 'Aile Hatim ve Zikir Halkaları',
    subtitle: '30 Cüzlük aile hatmi veya haftalık zikir halkası oluşturun ve davet kodunu kolayca paylaşın.',
    createTitle: 'Yeni Halka Oluştur',
    joinTitle: 'Davet Koduyla Katıl',
    circleNamePlaceholder: 'Örn: Haftalık Aile Hatmi',
    yourNamePlaceholder: 'Adınız',
    typeKhatmah: 'Hatim (30 Cüz)',
    typeDhikr: 'Haftalık Zikir',
    createBtn: 'Halkayı Oluştur',
    joinPlaceholder: 'ZHD davet kodunu veya mesajı yapıştırın...',
    joinBtn: 'Katıl',
    joinError: 'Geçerli bir davet kodu yapıştırın.',
    copyInvite: 'Daveti Kopyala',
    copied: 'Kopyalandı ✓',
    studioBtn: 'Stüdyo Kartı',
    addMemberPlaceholder: 'Aile üyesi ekle...',
    addMemberBtn: 'Ekle',
    activeMemberLabel: 'Aktif katılımcı:',
    juzGridHint: 'Cüz almak için dokunun, tamamlamak için tekrar dokunun ✓',
    dhikrAdd33: '+33 Zikir',
    dhikrAdd100: '+100 Zikir',
    emptyState: 'Henüz aile halkası yok — saniyeler içinde oluşturun!',
    deleteCircle: 'Sil',
    completedJuz: (done) => `30 cüzden ${done} tamamlandı`,
  },
  id: {
    title: 'Lingkaran Khatam & Dzikir Keluarga',
    subtitle: 'Buat khatam 30 Juz bersama keluarga atau tantangan dzikir mingguan dengan kode undangan.',
    createTitle: 'Buat Lingkaran Baru',
    joinTitle: 'Gabung dengan Kode',
    circleNamePlaceholder: 'Contoh: Khatam Keluarga Mingguan',
    yourNamePlaceholder: 'Nama Anda',
    typeKhatmah: 'Khatam Al-Quran (30 Juz)',
    typeDhikr: 'Tantangan Dzikir',
    createBtn: 'Buat Lingkaran',
    joinPlaceholder: 'Tempel kode ZHD atau pesan undangan...',
    joinBtn: 'Gabung',
    joinError: 'Kode undangan tidak valid.',
    copyInvite: 'Salin Undangan',
    copied: 'Tersalin ✓',
    studioBtn: 'Kartu Studio',
    addMemberPlaceholder: 'Tambah anggota keluarga...',
    addMemberBtn: 'Tambah',
    activeMemberLabel: 'Peserta aktif:',
    juzGridHint: 'Ketuk Juz untuk mengambil, ketuk lagi untuk menandai selesai ✓',
    dhikrAdd33: '+33 Dzikir',
    dhikrAdd100: '+100 Dzikir',
    emptyState: 'Belum ada lingkaran keluarga — buat sekarang!',
    deleteCircle: 'Hapus',
    completedJuz: (done) => `${done} dari 30 Juz selesai`,
  },
  it: {
    title: 'Circoli Familiari di Khatmah e Dhikr',
    subtitle: 'Crea una Khatmah di famiglia (30 Juz) o una sfida settimanale di Dhikr con codice d’invito.',
    createTitle: 'Crea nuovo circolo',
    joinTitle: 'Unisciti con codice',
    circleNamePlaceholder: 'Es. Khatmah di Famiglia',
    yourNamePlaceholder: 'Il tuo nome',
    typeKhatmah: 'Khatmah (30 Juz)',
    typeDhikr: 'Sfida Dhikr',
    createBtn: 'Crea circolo',
    joinPlaceholder: 'Incolla codice ZHD o invito...',
    joinBtn: 'Unisciti',
    joinError: 'Codice d’invito non valido.',
    copyInvite: 'Copia invito',
    copied: 'Copiato ✓',
    studioBtn: 'Scheda Studio',
    addMemberPlaceholder: 'Aggiungi familiare...',
    addMemberBtn: 'Aggiungi',
    activeMemberLabel: 'Partecipante attivo:',
    juzGridHint: 'Tocca un Juz per prenotarlo, di nuovo per completarlo ✓',
    dhikrAdd33: '+33 Dhikr',
    dhikrAdd100: '+100 Dhikr',
    emptyState: 'Nessun circolo familiare ancora — creane uno subito!',
    deleteCircle: 'Elimina',
    completedJuz: (done) => `${done}/30 Juz completati`,
  },
};

export const FamilyCirclesPanel: React.FC = () => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const copy = CIRCLES_COPY[locale] || CIRCLES_COPY.ar;

  const [state, setState] = useState<FamilyCirclesState>(() => loadFamilyCirclesState());
  const [selectedCircleId, setSelectedCircleId] = useState<string>(
    () => loadFamilyCirclesState().circles[0]?.id || ''
  );

  // Create form
  const [newTitle, setNewTitle] = useState('');
  const [newCreatorName, setNewCreatorName] = useState(() => state.activeMemberName || '');
  const [newType, setNewType] = useState<FamilyCircleType>('khatmah');

  // Join form
  const [joinInput, setJoinInput] = useState('');
  const [joinError, setJoinError] = useState<string | null>(null);

  // Member add & invite feedback
  const [newMemberName, setNewMemberName] = useState('');
  const [copiedInviteId, setCopiedInviteId] = useState<string | null>(null);

  const persist = (next: FamilyCirclesState) => {
    setState(next);
    saveFamilyCirclesState(next);
  };

  const activeCircle: FamilyCircle | null = useMemo(() => {
    if (state.circles.length === 0) return null;
    return state.circles.find((c) => c.id === selectedCircleId) || state.circles[0];
  }, [state.circles, selectedCircleId]);

  const activeMemberName =
    state.activeMemberName || activeCircle?.members[0]?.name || (isAr ? 'أنت' : 'You');

  const handleCreateCircle = (e: React.FormEvent) => {
    e.preventDefault();
    const creator = newCreatorName.trim() || (isAr ? 'أنت' : 'You');
    const created = createFamilyCircle({
      title: newTitle.trim(),
      type: newType,
      creatorName: creator,
    });
    const next: FamilyCirclesState = {
      activeMemberName: creator,
      circles: [created, ...state.circles],
    };
    persist(next);
    setSelectedCircleId(created.id);
    setNewTitle('');
    const prefs = loadWorshipPrefs();
    unlockAudioContext();
    if (prefs.soundEnabled) playCompletionChime();
  };

  const handleJoinCircle = (e: React.FormEvent) => {
    e.preventDefault();
    setJoinError(null);
    const decoded = decodeCircleInviteInput(
      joinInput,
      newCreatorName.trim() || state.activeMemberName || (isAr ? 'عضو العائلة' : 'Family Member')
    );
    if (!decoded) {
      setJoinError(copy.joinError);
      return;
    }
    // Replace existing circle with same invite code (sync!) or prepend
    const existsIdx = state.circles.findIndex((c) => c.code === decoded.code);
    const nextCircles =
      existsIdx >= 0
        ? state.circles.map((c, idx) => (idx === existsIdx ? { ...decoded, id: c.id } : c))
        : [decoded, ...state.circles];
    const targetId = existsIdx >= 0 ? state.circles[existsIdx].id : decoded.id;
    persist({
      activeMemberName: state.activeMemberName || decoded.members[decoded.members.length - 1]?.name || '',
      circles: nextCircles,
    });
    setSelectedCircleId(targetId);
    setJoinInput('');
    const prefs = loadWorshipPrefs();
    unlockAudioContext();
    if (prefs.soundEnabled) playCompletionChime();
  };

  const updateActiveCircle = (updater: (c: FamilyCircle) => FamilyCircle) => {
    if (!activeCircle) return;
    const nextCircles = state.circles.map((c) => (c.id === activeCircle.id ? updater(c) : c));
    persist({ ...state, circles: nextCircles });
  };

  const handleToggleJuz = (juzNum: number) => {
    if (!activeCircle) return;
    const prefs = loadWorshipPrefs();
    unlockAudioContext();

    updateActiveCircle((c) => {
      const current = c.juzAssignments[juzNum];
      const nextAssignments = { ...c.juzAssignments };
      if (!current) {
        nextAssignments[juzNum] = { memberName: activeMemberName, completed: false };
        if (prefs.soundEnabled) playBeadTick('tap');
      } else if (!current.completed) {
        nextAssignments[juzNum] = { ...current, completed: true };
        if (prefs.soundEnabled) playCompletionChime();
        triggerGentleVibration(prefs.vibrateEnabled, [20, 35, 20]);
      } else {
        delete nextAssignments[juzNum];
        if (prefs.soundEnabled) playBeadTick('soft');
      }
      return { ...c, juzAssignments: nextAssignments };
    });
  };

  const handleAddDhikr = (amount: number) => {
    if (!activeCircle) return;
    const prefs = loadWorshipPrefs();
    unlockAudioContext();
    if (prefs.soundEnabled) playBeadTick('bead');
    triggerGentleVibration(prefs.vibrateEnabled, 16);

    updateActiveCircle((c) => {
      const exists = c.members.some((m) => m.name === activeMemberName);
      const nextMembers = exists
        ? c.members.map((m) =>
            m.name === activeMemberName ? { ...m, dhikrCount: m.dhikrCount + amount } : m
          )
        : [
            ...c.members,
            { id: `mem_${Date.now()}`, name: activeMemberName, dhikrCount: amount },
          ];
      return { ...c, members: nextMembers };
    });
  };

  const handleAddFamilyMember = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newMemberName.trim();
    if (!clean || !activeCircle) return;
    if (!activeCircle.members.some((m) => m.name === clean)) {
      updateActiveCircle((c) => ({
        ...c,
        members: [...c.members, { id: `mem_${Date.now()}`, name: clean, dhikrCount: 0 }],
      }));
    }
    persist({ ...state, activeMemberName: clean });
    setNewMemberName('');
  };

  const handleCopyInvite = async (circle: FamilyCircle) => {
    const text = buildCircleWhatsAppInviteText(circle, isAr);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // ignore
    }
    setCopiedInviteId(circle.id);
    window.setTimeout(() => setCopiedInviteId(null), 2200);
  };

  const handleDeleteCircle = (circleId: string) => {
    const nextCircles = state.circles.filter((c) => c.id !== circleId);
    persist({ ...state, circles: nextCircles });
    if (selectedCircleId === circleId) {
      setSelectedCircleId(nextCircles[0]?.id || '');
    }
  };

  const handleExportStudio = (circle: FamilyCircle) => {
    if (circle.type === 'khatmah') {
      const stats = getCircleKhatmahStats(circle);
      queueStudioCardAndNavigate(
        {
          kicker: isAr ? `ختمة العائلة · كود ${circle.code}` : `Family Khatmah · ${circle.code}`,
          mainText: isAr
            ? `${circle.title}\nأتممنا بحمد الله ${stats.completedCount} من ٣٠ جزءاً (${stats.percent}%)\nالمشاركون: ${circle.members.map((m) => m.name).join(' · ')}`
            : `${circle.title}\nCompleted ${stats.completedCount}/30 Juz (${stats.percent}%)\nMembers: ${circle.members.map((m) => m.name).join(' · ')}`,
          source: isAr ? 'مجتمع الزاهد · حلقات العائلة' : 'Al-Zahid Family Circles',
          isQuranText: false,
        },
        navigate
      );
      return;
    }

    const total = getCircleDhikrTotal(circle);
    queueStudioCardAndNavigate(
      {
        kicker: isAr ? `حلقة الذكر · كود ${circle.code}` : `Family Dhikr · ${circle.code}`,
        mainText: isAr
          ? `${circle.title}\n«${circle.dhikrPhraseAr}»\nالإنجاز المشترك: ${total} من ${circle.weeklyDhikrTarget}`
          : `${circle.title}\nShared Dhikr: ${total} / ${circle.weeklyDhikrTarget}`,
        source: isAr ? 'مجتمع الزاهد · حلقات العائلة' : 'Al-Zahid Family Circles',
        isQuranText: false,
      },
      navigate
    );
  };

  return (
    <div className="p-5 sm:p-7 space-y-6">
      {/* Section Header */}
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
          <Users className="w-4 h-4" />
          <span>{copy.title}</span>
        </div>
        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
          {copy.subtitle}
        </p>
      </div>

      {/* Create & Join Side-by-Side Forms */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Create Circle */}
        <form
          onSubmit={handleCreateCircle}
          className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 space-y-3"
        >
          <h3 className="text-sm font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5">
            <Plus className="w-4 h-4 text-[var(--accent-secondary)]" />
            <span>{copy.createTitle}</span>
          </h3>

          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
            <button
              type="button"
              onClick={() => setNewType('khatmah')}
              className={`min-h-[38px] px-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                newType === 'khatmah'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              {copy.typeKhatmah}
            </button>
            <button
              type="button"
              onClick={() => setNewType('dhikr')}
              className={`min-h-[38px] px-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                newType === 'dhikr'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              {copy.typeDhikr}
            </button>
          </div>

          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder={copy.circleNamePlaceholder}
            className="w-full min-h-[42px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs sm:text-sm text-[var(--text-primary)]"
          />

          <input
            type="text"
            value={newCreatorName}
            onChange={(e) => setNewCreatorName(e.target.value)}
            placeholder={copy.yourNamePlaceholder}
            className="w-full min-h-[42px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs sm:text-sm text-[var(--text-primary)]"
          />

          <button
            type="submit"
            className="w-full min-h-[42px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold cursor-pointer"
          >
            {copy.createBtn}
          </button>
        </form>

        {/* Join via Code or WhatsApp Token */}
        <form
          onSubmit={handleJoinCircle}
          className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 flex flex-col justify-between space-y-3"
        >
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5">
              <Share2 className="w-4 h-4 text-[var(--accent-secondary)]" />
              <span>{copy.joinTitle}</span>
            </h3>
            <textarea
              rows={3}
              value={joinInput}
              onChange={(e) => setJoinInput(e.target.value)}
              placeholder={copy.joinPlaceholder}
              className="w-full p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs sm:text-sm text-[var(--text-primary)] resize-none"
            />
            {joinError && <p className="text-xs font-semibold text-rose-600">{joinError}</p>}
          </div>

          <button
            type="submit"
            className="w-full min-h-[42px] px-4 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] cursor-pointer"
          >
            {copy.joinBtn}
          </button>
        </form>
      </div>

      {/* Active Circles Selector & Interactive Board */}
      {state.circles.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-canvas)]/40 p-6 text-center text-xs sm:text-sm text-[var(--text-muted)]">
          {copy.emptyState}
        </div>
      ) : activeCircle ? (
        <div className="space-y-4">
          {/* Switcher if multiple circles */}
          {state.circles.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {state.circles.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCircleId(c.id)}
                  className={`min-h-[38px] px-3 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                    c.id === activeCircle.id
                      ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                  }`}
                >
                  {c.title} ({c.code})
                </button>
              ))}
            </div>
          )}

          {/* Active Circle Interactive Workspace */}
          <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/70 p-4 sm:p-6 space-y-5">
            {/* Circle Title + Invite Code + Actions */}
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
                  <span>{activeCircle.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {activeCircle.type === 'khatmah' ? copy.typeKhatmah : copy.typeDhikr}
                  </span>
                </div>
                <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                  {activeCircle.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyInvite(activeCircle)}
                  className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedInviteId === activeCircle.id ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {copiedInviteId === activeCircle.id ? copy.copied : copy.copyInvite}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleExportStudio(activeCircle)}
                  className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Palette className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                  <span>{copy.studioBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDeleteCircle(activeCircle.id)}
                  aria-label={copy.deleteCircle}
                  title={copy.deleteCircle}
                  className="min-h-[38px] min-w-[38px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-rose-600 inline-flex items-center justify-center cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Active Family Member Selector + Quick Add Member */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-bold text-[var(--text-secondary)] me-1">
                  {copy.activeMemberLabel}
                </span>
                {activeCircle.members.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => persist({ ...state, activeMemberName: m.name })}
                    className={`min-h-[34px] px-2.5 rounded-lg text-xs font-bold cursor-pointer border transition-colors ${
                      activeMemberName === m.name
                        ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                    }`}
                  >
                    {m.name}
                    {activeCircle.type === 'dhikr' ? ` (${m.dhikrCount})` : ''}
                  </button>
                ))}
              </div>

              <form onSubmit={handleAddFamilyMember} className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={newMemberName}
                  onChange={(e) => setNewMemberName(e.target.value)}
                  placeholder={copy.addMemberPlaceholder}
                  className="min-h-[36px] px-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs text-[var(--text-primary)] w-44"
                />
                <button
                  type="submit"
                  className="min-h-[36px] px-2.5 rounded-lg border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1 cursor-pointer"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>{copy.addMemberBtn}</span>
                </button>
              </form>
            </div>

            {/* BODY A: 30-Juz Interactive Family Khatmah Grid */}
            {activeCircle.type === 'khatmah' ? (
              (() => {
                const stats = getCircleKhatmahStats(activeCircle);
                return (
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-bold tabular-nums">
                        <span className="text-[var(--text-primary)] inline-flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                          <span>{copy.completedJuz(stats.completedCount)}</span>
                        </span>
                        <span className="text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                          {stats.percent}%
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-[var(--bg-surface)] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)] transition-all"
                          style={{ width: `${stats.percent}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-[var(--text-muted)]">{copy.juzGridHint}</p>
                    </div>

                    <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-2">
                      {Array.from({ length: 30 }, (_, idx) => idx + 1).map((juz) => {
                        const assigned = activeCircle.juzAssignments[juz];
                        const isDone = Boolean(assigned?.completed);
                        return (
                          <button
                            key={juz}
                            type="button"
                            data-no-global-tick="true"
                            onClick={() => handleToggleJuz(juz)}
                            className={`min-h-[56px] p-2 rounded-xl border text-center flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-colors ${
                              isDone
                                ? 'border-emerald-600/50 bg-emerald-600/15 text-emerald-800 dark:text-emerald-300'
                                : assigned
                                  ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/15 text-[var(--text-primary)]'
                                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--zahed-gold)]'
                            }`}
                          >
                            <span className="text-xs font-bold tabular-nums inline-flex items-center gap-1">
                              {isDone && <CheckCircle2 className="w-3 h-3 shrink-0" />}
                              <span>{isAr ? `الجزء ${juz}` : `Juz ${juz}`}</span>
                            </span>
                            <span className="text-[10px] break-words leading-snug max-w-full opacity-85">
                              {assigned ? assigned.memberName : isAr ? 'متاح' : 'Open'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })()
            ) : (
              /* BODY B: Weekly Family Dhikr Challenge */
              (() => {
                const total = getCircleDhikrTotal(activeCircle);
                const pct = Math.min(100, Math.round((total / activeCircle.weeklyDhikrTarget) * 100));
                return (
                  <div className="space-y-4">
                    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-center space-y-2">
                      <div className="font-scripture text-xl sm:text-2xl text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                        {activeCircle.dhikrPhraseAr}
                      </div>
                      <div className="text-2xl font-bold text-[var(--text-primary)] tabular-nums">
                        {total.toLocaleString(isAr ? 'ar-EG' : 'en-US')} /{' '}
                        {activeCircle.weeklyDhikrTarget.toLocaleString(isAr ? 'ar-EG' : 'en-US')}
                      </div>
                      <div className="h-2.5 max-w-md mx-auto rounded-full bg-[var(--bg-canvas)] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)] transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-2.5">
                      <button
                        type="button"
                        data-no-global-tick="true"
                        onClick={() => handleAddDhikr(33)}
                        className="min-h-[44px] px-5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Heart className="w-4 h-4" />
                        <span>{copy.dhikrAdd33}</span>
                      </button>
                      <button
                        type="button"
                        data-no-global-tick="true"
                        onClick={() => handleAddDhikr(100)}
                        className="min-h-[44px] px-5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] cursor-pointer"
                      >
                        {copy.dhikrAdd100}
                      </button>
                    </div>
                  </div>
                );
              })()
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
};
