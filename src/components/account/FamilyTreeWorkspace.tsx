import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Award,
  Baby,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Eye,
  GitBranch,
  Heart,
  Image as ImageIcon,
  Link2,
  Mail,
  MessageCircle,
  Plus,
  Send,
  ShieldCheck,
  Sliders,
  Star,
  Trash2,
  Tv,
  UserCheck,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { formatDigits } from '../../lib/arabicDigits';
import { ENCYCLOPEDIA_MAP } from '../../data/encyclopedias';
import type { AppLocale } from '../../i18n/languages';
import { FamilyWeeklyChallengeCard } from './FamilyWeeklyChallengeCard';
import {
  activateChildMode,
  addFamilyMemberToState,
  addSpouseToMember,
  addSpouseToOwner,
  addSubChildToMember,
  appendFamilyChatMessage,
  buildFamilyInviteLink,
  buildSubChildInviteLink,
  getAccessTierForAge,
  getDefaultSlugsForTier,
  getGenderedRelationLabel,
  getMemberAge,
  getRelationGeneration,
  inferDefaultGenderForRelation,
  inferOwnerGenderFromRole,
  loadFamilyTreeState,
  OWNER_ROLE_LABELS,
  PARENT_TOGGLEABLE_SLUGS,
  readLocalKidsProgressSnapshot,
  RELATION_LABELS,
  removeFamilyMemberFromState,
  removeSpouseFromMember,
  removeSpouseFromOwner,
  removeSubChildFromMember,
  saveFamilyTreeState,
  sendChildCheerInState,
  updateFamilyMemberCard,
  updateMemberAllowedSlugs,
  type FamilyAccessTier,
  type FamilyMemberGender,
  type FamilyRelation,
  type FamilySubChild,
  type FamilyTreeMember,
  type FamilyTreeState,
  type OwnerRoleKey,
} from '../../lib/familyTreeService';
import {
  createCloudFamilyLinkInvite,
  fetchIncomingFamilyInvites,
  fetchSentFamilyInvites,
  loadFamilyTreeFromCloud,
  respondToCloudFamilyInvite,
  syncFamilyTreeToCloud,
  type CloudFamilyLinkInvite,
} from '../../lib/familyTreeCloudService';
import { PrintableFamilyTreeCanvas } from './PrintableFamilyTreeCanvas';

interface FamilyUiCopy {
  title: string;
  subtitle: string;
  tabArtTree: string;
  tabMembers: string;
  tabAdd: string;
  tabChat: string;
  familyNameLabel: string;
  myRoleInTree: string;
  relativesCount: string;
  kidsStarsSummary: string;
  watchedEpisodes: string;
  rootsRow: string;
  parentsRow: string;
  peersRow: string;
  childrenRow: string;
  selfBadge: string;
  emptyTreeTitle: string;
  emptyTreeDesc: string;
  addFirstBtn: string;
  copyInvite: string;
  inviteCopied: string;
  sendCheer: string;
  cheeredToast: string;
  customizeSections: string;
  previewView: string;
  tierKids: string;
  tierYouth: string;
  tierAdult: string;
  ageYears: string;
  ageNotSet: string;
  addFormTitle: string;
  nameLabel: string;
  namePlaceholder: string;
  relationLabel: string;
  genderLabel: string;
  maleLabel: string;
  femaleLabel: string;
  birthDateLabel: string;
  orManualAge: string;
  autoTierNotice: string;
  selectSections: string;
  addMemberBtn: string;
  memberAddedMsg: string;
  chatPrivateBanner: string;
  chatPlaceholder: string;
  chatSend: string;
  chatPostAs: string;
  cheerBadge: string;
  presets: string[];
  removeConfirm: string;
  openBudsBtn: string;
}

const FAMILY_UI: Record<AppLocale, FamilyUiCopy> = {
  ar: {
    title: 'شجرة العائلة والتواصل الخاص',
    subtitle:
      'صمّم شجرة عائلتك الفنية القابلة للطباعة بأصالتها وجذورها الذهبية، وأضف أبناءك وأقاربك مع رابط دعوة ذكي لكل عمر ودردشة عائلية خاصة ١٠٠٪.',
    tabArtTree: 'الشجرة المرسومة',
    tabMembers: 'أفراد العائلة',
    tabAdd: 'إضافة قريب',
    tabChat: 'دردشة العائلة',
    familyNameLabel: 'اسم شجرة العائلة',
    myRoleInTree: 'صفتك في الشجرة ورسائل الترحيب',
    relativesCount: 'أفراد الشجرة',
    kidsStarsSummary: 'نجوم البراعم',
    watchedEpisodes: 'حلقات الأنبياء',
    rootsRow: 'الجذور — الأجداد (جدي وجدتي)',
    parentsRow: 'الوالدان والأعمام (أبي وأمي)',
    peersRow: 'جيلي — أنا وزوجي/زوجتي وإخوتي',
    childrenRow: 'أبنائي وأبناء الإخوة والأحفاد (متابعة النجوم والصلاحيات)',
    selfBadge: 'أنت — مؤسّس الشجرة',
    emptyTreeTitle: 'ابدأ بناء شجرة عائلتك الآن',
    emptyTreeDesc:
      'أضف أبناءك، زوجك أو زوجتك، والديك وأجدادك لتزهر أسماؤهم في لوحة الشجرة الذهبية مع رابط دعوة مخصص لكل عمر.',
    addFirstBtn: 'أضف أول فرد في العائلة',
    copyInvite: 'نسخ رابط الدعوة الذكي',
    inviteCopied: 'تم نسخ الرابط!',
    sendCheer: 'أرسل تشجيع',
    cheeredToast: 'تم إرسال رسالة تشجيع دافئة إلى دردشة العائلة!',
    customizeSections: 'تخصيص الأقسام المسموحة',
    previewView: 'معاينة واجهة هذا القريب',
    tierKids: 'عالم البراعم (≤ ١٢ سنة)',
    tierYouth: 'مسار الشباب (١٣–٢٢ سنة)',
    tierAdult: 'وصول كامل للموسوعة',
    ageYears: 'سنة',
    ageNotSet: 'العمر غير محدد',
    addFormTitle: 'إضافة فرد جديد إلى شجرة العائلة',
    nameLabel: 'الاسم',
    namePlaceholder: 'مثال: عمر، مريم، الحاج أحمد...',
    relationLabel: 'صلة القرابة (أبنائي، زوجي/زوجتي، أبي/أمي، جدي/جدتي...)',
    genderLabel: 'النوع (لضبط الصفة تلقائياً)',
    maleLabel: 'ذكر',
    femaleLabel: 'أنثى',
    birthDateLabel: 'تاريخ الميلاد (يحسب العمر تلقائياً)',
    orManualAge: 'أو اكتب العمر بالأرقام',
    autoTierNotice: 'سيتم توجيه هذا القريب تلقائياً عند فتح رابطه إلى:',
    selectSections: 'الأقسام المفتوحة له (يمكنك التعديل في أي وقت):',
    addMemberBtn: 'إضافة للشجرة وتوليد رابط الدعوة',
    memberAddedMsg: 'تمت الإضافة إلى شجرة العائلة! يمكنك الآن معاينة اللوحة أو نسخ رابط الدعوة.',
    chatPrivateBanner:
      'دردشة عائلية خاصة ١٠٠٪ بعائلتك فقط — منفصلة تماماً عن مجتمع الزاهد العام.',
    chatPlaceholder: 'اكتب رسالة دافئة أو تذكيراً بالورد اليومي لعائلتك...',
    chatSend: 'إرسال',
    chatPostAs: 'الإرسال باسم:',
    cheerBadge: 'تشجيع من الأهل',
    presets: [
      'أحسنت يا بطل! استمر في قراءة قصص الأنبياء',
      'هل قرأنا ورد اليوم من القرآن معاً؟',
      'موعد حلقة العائلة الليلة بعد صلاة العشاء',
    ],
    removeConfirm: 'حذف؟',
    openBudsBtn: 'افتح عالم البراعم',
  },
  en: {
    title: 'Family Tree & Private Family Chat',
    subtitle:
      'Design your printable golden-and-emerald family tree, add children and relatives, send age-smart invite links, and share a 100% private family chat.',
    tabArtTree: 'Artistic Tree',
    tabMembers: 'Family Members',
    tabAdd: 'Add Relative',
    tabChat: 'Family Chat',
    familyNameLabel: 'Family Tree Title',
    myRoleInTree: 'Your Role in the Tree & Invites',
    relativesCount: 'Members',
    kidsStarsSummary: 'Kids Stars',
    watchedEpisodes: 'Prophet Episodes',
    rootsRow: 'Golden Roots — Grandparents',
    parentsRow: 'Parents & Uncles/Aunts',
    peersRow: 'My Generation — Self, Spouse & Siblings',
    childrenRow: 'My Children, Nephews & Grandchildren (Stars & Access)',
    selfBadge: 'You — Tree Host',
    emptyTreeTitle: 'Start Building Your Family Tree',
    emptyTreeDesc:
      'Add your children, spouse, parents, and grandparents so their names bloom on your printable golden tree.',
    addFirstBtn: 'Add Your First Relative',
    copyInvite: 'Copy Smart Invite Link',
    inviteCopied: 'Link Copied!',
    sendCheer: 'Send Cheer',
    cheeredToast: 'Warm encouragement posted to your private family chat!',
    customizeSections: 'Customize Allowed Sections',
    previewView: 'Preview Their View',
    tierKids: 'Kids World (≤ 12 yrs)',
    tierYouth: 'Youth Track (13–22 yrs)',
    tierAdult: 'Full Encyclopedia Access',
    ageYears: 'yrs',
    ageNotSet: 'Age not set',
    addFormTitle: 'Add a New Relative to Your Family Tree',
    nameLabel: 'Name',
    namePlaceholder: 'e.g. Omar, Maryam, Ahmed...',
    relationLabel: 'Relationship (My Children, Spouse, Parents, Grandparents...)',
    genderLabel: 'Gender',
    maleLabel: 'Male',
    femaleLabel: 'Female',
    birthDateLabel: 'Date of Birth (auto-calculates age)',
    orManualAge: 'Or enter age directly',
    autoTierNotice: 'When opening their link, this relative will enter:',
    selectSections: 'Enabled sections (customizable anytime):',
    addMemberBtn: 'Add to Tree & Generate Invite Link',
    memberAddedMsg: 'Added to your Family Tree! View your artistic tree or copy their invite link.',
    chatPrivateBanner:
      '100% private to your family — completely separate from the public Al-Zahid Community.',
    chatPlaceholder: 'Write a warm message or daily Quran reminder for your family...',
    chatSend: 'Send',
    chatPostAs: 'Posting as:',
    cheerBadge: 'Family Cheer',
    presets: [
      'Great job champ! Keep exploring the Prophet stories!',
      'Shall we read our daily Quran portion together?',
      'Family circle tonight after Isha prayer!',
    ],
    removeConfirm: 'Remove?',
    openBudsBtn: 'Open Kids World',
  },
  es: {
    title: 'Árbol Familiar y Chat Privado',
    subtitle:
      'Diseña tu árbol familiar imprimible en dorado y esmeralda, añade hijos y familiares, envía enlaces por edad y comparte un chat familiar 100 % privado.',
    tabArtTree: 'Árbol Artístico',
    tabMembers: 'Familiares',
    tabAdd: 'Añadir Familiar',
    tabChat: 'Chat Familiar',
    familyNameLabel: 'Nombre del Árbol Familiar',
    myRoleInTree: 'Tu rol en el árbol e invitaciones',
    relativesCount: 'Miembros',
    kidsStarsSummary: 'Estrellas Infantiles',
    watchedEpisodes: 'Episodios vistos',
    rootsRow: 'Raíces Doradas — Abuelos',
    parentsRow: 'Padres y Tíos',
    peersRow: 'Mi Generación — Yo, Cónyuge y Hermanos',
    childrenRow: 'Mis Hijos, Sobrinos y Nietos (Estrellas y Acceso)',
    selfBadge: 'Tú — Anfitrión del Árbol',
    emptyTreeTitle: 'Comienza tu Árbol Familiar',
    emptyTreeDesc:
      'Añade a tus hijos, cónyuge, padres y abuelos para que sus nombres florezcan en tu árbol imprimible.',
    addFirstBtn: 'Añadir primer familiar',
    copyInvite: 'Copiar enlace inteligente',
    inviteCopied: '¡Enlace copiado!',
    sendCheer: 'Enviar ánimo',
    cheeredToast: '¡Mensaje de ánimo publicado en tu chat familiar privado!',
    customizeSections: 'Personalizar secciones permitidas',
    previewView: 'Ver su vista',
    tierKids: 'Mundo Infantil (≤ 12 años)',
    tierYouth: 'Ruta Juvenil (13–22 años)',
    tierAdult: 'Acceso completo a la Enciclopedia',
    ageYears: 'años',
    ageNotSet: 'Edad sin definir',
    addFormTitle: 'Añadir un nuevo familiar al árbol',
    nameLabel: 'Nombre',
    namePlaceholder: 'Ej.: Omar, Maryam, Ahmed...',
    relationLabel: 'Parentesco (Hijos, Cónyuge, Padres, Abuelos...)',
    genderLabel: 'Género',
    maleLabel: 'Masculino',
    femaleLabel: 'Femenino',
    birthDateLabel: 'Fecha de nacimiento (calcula la edad automáticamente)',
    orManualAge: 'O escribe la edad directamente',
    autoTierNotice: 'Al abrir su enlace, este familiar entrará en:',
    selectSections: 'Secciones habilitadas (editables siempre):',
    addMemberBtn: 'Añadir al árbol y crear enlace',
    memberAddedMsg: '¡Añadido al árbol familiar! Mira el árbol artístico o copia su enlace.',
    chatPrivateBanner:
      '100 % privado para tu familia — totalmente separado de la comunidad pública de Al-Zahid.',
    chatPlaceholder: 'Escribe un mensaje cálido o recordatorio del Corán para tu familia...',
    chatSend: 'Enviar',
    chatPostAs: 'Publicar como:',
    cheerBadge: 'Ánimo familiar',
    presets: [
      '¡Excelente trabajo! ¡Sigue explorando las historias de los Profetas!',
      '¿Leemos juntos nuestra porción diaria del Corán?',
      '¡Círculo familiar esta noche después de la oración de Isha!',
    ],
    removeConfirm: '¿Eliminar?',
    openBudsBtn: 'Abrir Mundo Infantil',
  },
  fr: {
    title: 'Arbre Familial & Chat Privé',
    subtitle:
      'Créez votre arbre familial imprimable, ajoutez vos enfants et proches avec des liens adaptés à chaque âge.',
    tabArtTree: 'Arbre Illustré',
    tabMembers: 'Membres',
    tabAdd: 'Ajouter',
    tabChat: 'Chat Familial',
    familyNameLabel: "Nom de l'arbre familial",
    myRoleInTree: 'Votre rôle dans l’arbre',
    relativesCount: 'Membres',
    kidsStarsSummary: 'Étoiles Enfants',
    watchedEpisodes: 'Épisodes vus',
    rootsRow: 'Racines — Grands-parents',
    parentsRow: 'Parents & Oncles/Tantes',
    peersRow: 'Ma génération — Moi, Conjoint & Fratrie',
    childrenRow: 'Mes Enfants & Petits-enfants',
    selfBadge: 'Vous — Hôte',
    emptyTreeTitle: 'Créez votre Arbre Familial',
    emptyTreeDesc:
      'Ajoutez vos enfants et proches pour voir votre arbre illustré prêt à imprimer.',
    addFirstBtn: 'Ajouter le premier proche',
    copyInvite: 'Copier le lien intelligent',
    inviteCopied: 'Lien copié !',
    sendCheer: 'Encourager',
    cheeredToast: 'Message d’encouragement envoyé !',
    customizeSections: 'Sections autorisées',
    previewView: 'Aperçu de sa vue',
    tierKids: 'Monde Enfants (≤ 12 ans)',
    tierYouth: 'Espace Jeunes (13–22 ans)',
    tierAdult: 'Accès Complet',
    ageYears: 'ans',
    ageNotSet: 'Âge non défini',
    addFormTitle: 'Ajouter un membre à la famille',
    nameLabel: 'Prénom',
    namePlaceholder: 'ex. Omar, Maryam...',
    relationLabel: 'Lien de parenté',
    genderLabel: 'Genre',
    maleLabel: 'Homme',
    femaleLabel: 'Femme',
    birthDateLabel: 'Date de naissance',
    orManualAge: 'Ou saisir l’âge',
    autoTierNotice: 'Ce proche ouvrira automatiquement :',
    selectSections: 'Sections ouvertes :',
    addMemberBtn: 'Ajouter et créer le lien',
    memberAddedMsg: 'Ajouté ! Consultez votre arbre illustré ou copiez le lien.',
    chatPrivateBanner: 'Chat 100 % privé — séparé de la communauté publique.',
    chatPlaceholder: 'Écrivez un message chaleureux à votre famille...',
    chatSend: 'Envoyer',
    chatPostAs: 'Envoyer en tant que :',
    cheerBadge: 'Encouragement',
    presets: [
      'Bravo champion ! Continue les histoires des Prophètes !',
      'Lisons notre page du Coran ensemble aujourd’hui ?',
      'Cercle familial ce soir après Isha !',
    ],
    removeConfirm: 'Retirer ?',
    openBudsBtn: 'Espace Enfants',
  },
  nl: {
    title: 'Familiestamboom & Privé Chat',
    subtitle:
      'Ontwerp je afdrukbare gouden stamboom, voeg kinderen en familie toe en chat 100% privé.',
    tabArtTree: 'Stamboom Poster',
    tabMembers: 'Familieleden',
    tabAdd: 'Toevoegen',
    tabChat: 'Familiechat',
    familyNameLabel: 'Naam van de stamboom',
    myRoleInTree: 'Jouw rol in de stamboom',
    relativesCount: 'Leden',
    kidsStarsSummary: 'Kindersterren',
    watchedEpisodes: 'Afleveringen',
    rootsRow: 'Gouden wortels — Grootouders',
    parentsRow: 'Ouders & Ooms/Tantes',
    peersRow: 'Mijn generatie — Zelf, Partner & Broers/Zussen',
    childrenRow: 'Mijn Kinderen & Kleinkinderen',
    selfBadge: 'Jij — Beheerder',
    emptyTreeTitle: 'Bouw je Familiestamboom',
    emptyTreeDesc: 'Voeg je kinderen en familie toe om je gouden stamboom te zien bloeien.',
    addFirstBtn: 'Eerste familielid toevoegen',
    copyInvite: 'Slimme link kopiëren',
    inviteCopied: 'Link gekopieerd!',
    sendCheer: 'Aanmoedigen',
    cheeredToast: 'Aanmoediging geplaatst in de familiechat!',
    customizeSections: 'Toegestane onderdelen',
    previewView: 'Weergave bekijken',
    tierKids: 'Kinderwereld (≤ 12 jr)',
    tierYouth: 'Jongerenpad (13–22 jr)',
    tierAdult: 'Volledige toegang',
    ageYears: 'jr',
    ageNotSet: 'Leeftijd onbekend',
    addFormTitle: 'Nieuw familielid toevoegen',
    nameLabel: 'Naam',
    namePlaceholder: 'bijv. Omar, Maryam...',
    relationLabel: 'Relatie',
    genderLabel: 'Geslacht',
    maleLabel: 'Man',
    femaleLabel: 'Vrouw',
    birthDateLabel: 'Geboortedatum',
    orManualAge: 'Of vul leeftijd in',
    autoTierNotice: 'Dit familielid opent automatisch:',
    selectSections: 'Ingeschakelde secties:',
    addMemberBtn: 'Toevoegen & link maken',
    memberAddedMsg: 'Toegevoegd aan je stamboom!',
    chatPrivateBanner: '100% privé voor jouw gezin — los van de openbare gemeenschap.',
    chatPlaceholder: 'Schrijf een warm bericht voor je familie...',
    chatSend: 'Verzenden',
    chatPostAs: 'Plaatsen als:',
    cheerBadge: 'Compliment',
    presets: [
      'Super gedaan kanjer! Blijf de profetenverhalen ontdekken!',
      'Lezen we vandaag samen ons deel uit de Koran?',
      'Familiekring vanavond na Isha!',
    ],
    removeConfirm: 'Verwijderen?',
    openBudsBtn: 'Kinderwereld openen',
  },
  de: {
    title: 'Familienstammbaum & Privater Chat',
    subtitle:
      'Gestalte deinen druckbaren Stammbaum, füge Kinder und Verwandte hinzu und chatte 100 % privat.',
    tabArtTree: 'Stammbaum-Bild',
    tabMembers: 'Mitglieder',
    tabAdd: 'Hinzufügen',
    tabChat: 'Familienchat',
    familyNameLabel: 'Name des Stammbaums',
    myRoleInTree: 'Deine Rolle im Stammbaum',
    relativesCount: 'Mitglieder',
    kidsStarsSummary: 'Kindersterne',
    watchedEpisodes: 'Folgen gesehen',
    rootsRow: 'Goldene Wurzeln — Großeltern',
    parentsRow: 'Eltern & Onkel/Tanten',
    peersRow: 'Meine Generation — Ich, Partner & Geschwister',
    childrenRow: 'Meine Kinder & Enkel',
    selfBadge: 'Du — Gastgeber',
    emptyTreeTitle: 'Erstelle deinen Stammbaum',
    emptyTreeDesc: 'Füge Kinder und Verwandte hinzu, damit dein druckbarer Stammbaum erblüht.',
    addFirstBtn: 'Erstes Mitglied hinzufügen',
    copyInvite: 'Einladungslink kopieren',
    inviteCopied: 'Link kopiert!',
    sendCheer: 'Loben',
    cheeredToast: 'Ermutigung im Familienchat gesendet!',
    customizeSections: 'Freigegebene Bereiche',
    previewView: 'Ansicht testen',
    tierKids: 'Kinderwelt (≤ 12 J.)',
    tierYouth: 'Jugendpfad (13–22 J.)',
    tierAdult: 'Voller Zugang',
    ageYears: 'J.',
    ageNotSet: 'Alter offen',
    addFormTitle: 'Neues Familienmitglied hinzufügen',
    nameLabel: 'Name',
    namePlaceholder: 'z.B. Omar, Maryam...',
    relationLabel: 'Verwandtschaft',
    genderLabel: 'Geschlecht',
    maleLabel: 'Männlich',
    femaleLabel: 'Weiblich',
    birthDateLabel: 'Geburtsdatum',
    orManualAge: 'Oder Alter eingeben',
    autoTierNotice: 'Dieser Link öffnet automatisch:',
    selectSections: 'Freigegebene Bereiche:',
    addMemberBtn: 'Hinzufügen & Link erstellen',
    memberAddedMsg: 'Zum Stammbaum hinzugefügt!',
    chatPrivateBanner: '100 % privat für deine Familie — getrennt von der öffentlichen Community.',
    chatPlaceholder: 'Schreibe eine liebe Nachricht an deine Familie...',
    chatSend: 'Senden',
    chatPostAs: 'Senden als:',
    cheerBadge: 'Familienlob',
    presets: [
      'Klasse gemacht! Entdecke weiter die Prophetengeschichten!',
      'Lesen wir heute gemeinsam unseren Koran-Abschnitt?',
      'Familienrunde heute Abend nach Ischa!',
    ],
    removeConfirm: 'Entfernen?',
    openBudsBtn: 'Kinderwelt öffnen',
  },
  tr: {
    title: 'Aile Ağacı ve Özel Sohbet',
    subtitle:
      'Yazdırılabilir altın aile ağacınızı tasarlayın, çocuklarınızı ve yakınlarınızı ekleyip özel sohbet edin.',
    tabArtTree: 'Görsel Ağaç',
    tabMembers: 'Aile Üyeleri',
    tabAdd: 'Üye Ekle',
    tabChat: 'Aile Sohbeti',
    familyNameLabel: 'Aile Ağacı Adı',
    myRoleInTree: 'Ağaçtaki unvanınız',
    relativesCount: 'Üyeler',
    kidsStarsSummary: 'Yıldızlar',
    watchedEpisodes: 'İzlenen Bölüm',
    rootsRow: 'Altın Kökler — Büyükler',
    parentsRow: 'Anne, Baba ve Akrabalar',
    peersRow: 'Kuşağım — Ben, Eş ve Kardeşler',
    childrenRow: 'Çocuklarım ve Torunlarım',
    selfBadge: 'Siz — Yönetici',
    emptyTreeTitle: 'Aile Ağacınızı Oluşturun',
    emptyTreeDesc: 'Çocuklarınızı ve yakınlarınızı ekleyerek görsel ağacınızı oluşturun.',
    addFirstBtn: 'İlk Aile Üyesini Ekle',
    copyInvite: 'Davet Bağlantısını Kopyala',
    inviteCopied: 'Kopyalandı!',
    sendCheer: 'Tebrik Gönder',
    cheeredToast: 'Aile sohbetine tebrik gönderildi!',
    customizeSections: 'İzin Verilen Bölümler',
    previewView: 'Görünümü Önizle',
    tierKids: 'Çocuk Dünyası (≤ 12 yaş)',
    tierYouth: 'Gençlik Yolu (13–22 yaş)',
    tierAdult: 'Tam Erişim',
    ageYears: 'yaş',
    ageNotSet: 'Yaş belirtilmedi',
    addFormTitle: 'Aile Ağacına Yeni Üye Ekle',
    nameLabel: 'İsim',
    namePlaceholder: 'Örn: Ömer, Meryem...',
    relationLabel: 'Yakınlık',
    genderLabel: 'Cinsiyet',
    maleLabel: 'Erkek',
    femaleLabel: 'Kadın',
    birthDateLabel: 'Doğum Tarihi',
    orManualAge: 'Veya yaşı yazın',
    autoTierNotice: 'Bağlantı açıldığında otomatik yönlendirme:',
    selectSections: 'Açık bölümler:',
    addMemberBtn: 'Ağaca Ekle ve Bağlantı Üret',
    memberAddedMsg: 'Aile ağacına eklendi!',
    chatPrivateBanner: 'Sadece ailenize %100 özel — genel topluluktan ayrıdır.',
    chatPlaceholder: 'Ailenize sıcak bir mesaj yazın...',
    chatSend: 'Gönder',
    chatPostAs: 'Gönderen:',
    cheerBadge: 'Aile Tebriği',
    presets: [
      'Aferin şampiyon! Peygamber kıssalarını keşfetmeye devam et!',
      'Bugünkü Kur’an okumamızı birlikte yapalım mı?',
      'Bu akşam yatsıdan sonra aile halkamız var!',
    ],
    removeConfirm: 'Sil?',
    openBudsBtn: 'Çocuk Dünyasını Aç',
  },
  id: {
    title: 'Pohon Keluarga & Obrolan Pribadi',
    subtitle:
      'Buat poster pohon keluarga siap cetak, tambahkan anak dan kerabat dengan tautan ramah usia.',
    tabArtTree: 'Poster Pohon',
    tabMembers: 'Anggota',
    tabAdd: 'Tambah',
    tabChat: 'Obrolan Keluarga',
    familyNameLabel: 'Nama Pohon Keluarga',
    myRoleInTree: 'Peran Anda di Pohon',
    relativesCount: 'Anggota',
    kidsStarsSummary: 'Bintang Anak',
    watchedEpisodes: 'Episode',
    rootsRow: 'Akar Emas — Kakek & Nenek',
    parentsRow: 'Orang Tua & Paman/Bibi',
    peersRow: 'Generasiku — Saya, Pasangan & Saudara',
    childrenRow: 'Anak-Anakku & Cucu',
    selfBadge: 'Anda — Pengelola',
    emptyTreeTitle: 'Mulai Pohon Keluarga Anda',
    emptyTreeDesc: 'Tambahkan anak dan kerabat agar pohon keluarga Anda mekar indah.',
    addFirstBtn: 'Tambah Kerabat Pertama',
    copyInvite: 'Salin Tautan Undangan',
    inviteCopied: 'Tautan Disalin!',
    sendCheer: 'Kirim Semangat',
    cheeredToast: 'Pesan penyemangat terkirim!',
    customizeSections: 'Atur Bagian Diizinkan',
    previewView: 'Pratinjau Tampilan',
    tierKids: 'Dunia Anak (≤ 12 thn)',
    tierYouth: 'Jalur Pemuda (13–22 thn)',
    tierAdult: 'Akses Penuh',
    ageYears: 'thn',
    ageNotSet: 'Usia belum diisi',
    addFormTitle: 'Tambah Anggota Keluarga Baru',
    nameLabel: 'Nama',
    namePlaceholder: 'mis. Umar, Maryam...',
    relationLabel: 'Hubungan',
    genderLabel: 'Jenis Kelamin',
    maleLabel: 'Laki-laki',
    femaleLabel: 'Perempuan',
    birthDateLabel: 'Tanggal Lahir',
    orManualAge: 'Atau tulis usia',
    autoTierNotice: 'Tautan ini akan otomatis membuka:',
    selectSections: 'Bagian yang diaktifkan:',
    addMemberBtn: 'Tambahkan & Buat Tautan',
    memberAddedMsg: 'Berhasil ditambahkan ke Pohon Keluarga!',
    chatPrivateBanner: '100% pribadi untuk keluarga Anda — terpisah dari komunitas umum.',
    chatPlaceholder: 'Tulis pesan hangat untuk keluarga...',
    chatSend: 'Kirim',
    chatPostAs: 'Kirim sebagai:',
    cheerBadge: 'Semangat Keluarga',
    presets: [
      'Hebat nak! Terus pelajari kisah para Nabi ya!',
      'Yuk kita baca tilawah Al-Qur’an hari ini bersama!',
      'Lingkar keluarga malam ini setelah Isya!',
    ],
    removeConfirm: 'Hapus?',
    openBudsBtn: 'Buka Dunia Anak',
  },
  it: {
    title: 'Albero Familiare e Chat Privata',
    subtitle:
      'Crea il tuo albero familiare illustrato pronto da stampare, aggiungi figli e parenti con link dedicati.',
    tabArtTree: 'Albero Illustrato',
    tabMembers: 'Membri',
    tabAdd: 'Aggiungi',
    tabChat: 'Chat Familiare',
    familyNameLabel: "Nome dell'albero",
    myRoleInTree: 'Il tuo ruolo nell’albero',
    relativesCount: 'Membri',
    kidsStarsSummary: 'Stelle Bambini',
    watchedEpisodes: 'Episodi visti',
    rootsRow: 'Radici d’oro — Nonni',
    parentsRow: 'Genitori e Zii',
    peersRow: 'La mia generazione — Io, Coniuge e Fratelli',
    childrenRow: 'I miei Figli e Nipoti',
    selfBadge: 'Tu — Gestore',
    emptyTreeTitle: 'Costruisci il tuo Albero Familiare',
    emptyTreeDesc: 'Aggiungi figli e parenti per vedere fiorire il tuo albero illustrato.',
    addFirstBtn: 'Aggiungi il primo parente',
    copyInvite: 'Copia link intelligente',
    inviteCopied: 'Link copiato!',
    sendCheer: 'Incoraggia',
    cheeredToast: 'Incoraggiamento inviato alla chat familiare!',
    customizeSections: 'Sezioni consentite',
    previewView: 'Anteprima vista',
    tierKids: 'Mondo Bambini (≤ 12 anni)',
    tierYouth: 'Percorso Giovani (13–22 anni)',
    tierAdult: 'Accesso Completo',
    ageYears: 'anni',
    ageNotSet: 'Età non indicata',
    addFormTitle: 'Aggiungi un nuovo familiare',
    nameLabel: 'Nome',
    namePlaceholder: 'es. Omar, Maryam...',
    relationLabel: 'Grado di parentela',
    genderLabel: 'Genere',
    maleLabel: 'Uomo',
    femaleLabel: 'Donna',
    birthDateLabel: 'Data di nascita',
    orManualAge: "Oppure inserisci l'età",
    autoTierNotice: 'Aprendo il link, entrerà automaticamente in:',
    selectSections: 'Sezioni abilitate:',
    addMemberBtn: 'Aggiungi e genera link',
    memberAddedMsg: 'Aggiunto all’Albero Familiare!',
    chatPrivateBanner: '100% privata per la tua famiglia — separata dalla community pubblica.',
    chatPlaceholder: 'Scrivi un messaggio affettuoso per la tua famiglia...',
    chatSend: 'Invia',
    chatPostAs: 'Invia come:',
    cheerBadge: 'Incoraggiamento',
    presets: [
      'Bravo campione! Continua le storie dei Profeti!',
      'Leggiamo insieme la nostra pagina del Corano oggi?',
      'Cerchio familiare stasera dopo Isha!',
    ],
    removeConfirm: 'Rimuovere?',
    openBudsBtn: 'Apri Mondo Bambini',
  },
};

// Ordered with "أبنائي" (Sons & Daughters) proudly FIRST, followed by Spouse, Parents, Grandparents, Siblings & Extended branches
const ALL_RELATIONS: FamilyRelation[] = [
  'son',
  'daughter',
  'spouse',
  'father',
  'mother',
  'grandfather',
  'grandmother',
  'brother',
  'sister',
  'sibling_spouse',
  'nephew_niece',
  'grandchild',
  'uncle',
  'aunt',
];

const OWNER_ROLE_KEYS: OwnerRoleKey[] = [
  'dad',
  'mom',
  'grandpa',
  'grandma',
  'husband',
  'wife',
  'brother',
  'sister',
  'son',
  'daughter',
];

interface FamilyTreeWorkspaceProps {
  defaultOwnerName?: string;
}

export const FamilyTreeWorkspace: React.FC<FamilyTreeWorkspaceProps> = ({
  defaultOwnerName,
}) => {
  const { locale, lang, uiStrings, navigate } = useApp();
  const copy = FAMILY_UI[locale] || FAMILY_UI.en;
  const isAr = lang === 'ar';

  const [subTab, setSubTab] = useState<'art' | 'members' | 'add' | 'chat'>('art');
  const [treeState, setTreeState] = useState<FamilyTreeState>(() =>
    loadFamilyTreeState(defaultOwnerName, locale)
  );
  const [kidsProgress, setKidsProgress] = useState(() => readLocalKidsProgressSnapshot());

  const { user, isVerified } = useAuth();

  // Add relative form
  const [newName, setNewName] = useState('');
  const [newRelation, setNewRelation] = useState<FamilyRelation>('son');
  const [newGender, setNewGender] = useState<FamilyMemberGender>('male');
  const [newBirthDate, setNewBirthDate] = useState('');
  const [newManualAge, setNewManualAge] = useState('');
  const [newIsDeceased, setNewIsDeceased] = useState(false);
  const [newMaritalStatus, setNewMaritalStatus] = useState<'single' | 'married'>('single');
  const [customSlugs, setCustomSlugs] = useState<string[]>(() =>
    getDefaultSlugsForTier('kids')
  );
  const [formFeedback, setFormFeedback] = useState<string | null>(null);

  // Tree interactive state
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedControlsId, setExpandedControlsId] = useState<string | null>(null);
  const [expandedBranchId, setExpandedBranchId] = useState<string | null>(null);
  const [expandedLinkId, setExpandedLinkId] = useState<string | null>(null);
  const [confirmRemoveId, setConfirmRemoveId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Inline sub-household draft inputs (inside any member card or owner card)
  const [spouseDraftName, setSpouseDraftName] = useState('');
  const [spouseDraftDeceased, setSpouseDraftDeceased] = useState(false);
  const [ownerSpouseOpen, setOwnerSpouseOpen] = useState(false);
  const [ownerSpouseDraft, setOwnerSpouseDraft] = useState('');
  const [childDraftName, setChildDraftName] = useState('');
  const [childDraftGender, setChildDraftGender] = useState<FamilyMemberGender>('male');
  const [childDraftAge, setChildDraftAge] = useState('');
  const [childDraftSpouseId, setChildDraftSpouseId] = useState('');

  // Bidirectional Cloud Account Linking state
  const [linkEmailDraft, setLinkEmailDraft] = useState('');
  const [sendingLinkId, setSendingLinkId] = useState<string | null>(null);
  const [incomingInvites, setIncomingInvites] = useState<CloudFamilyLinkInvite[]>([]);
  const [respondingInviteId, setRespondingInviteId] = useState<string | null>(null);

  // Private Family Chat state
  const [chatText, setChatText] = useState('');
  const [chatSenderId, setChatSenderId] = useState<string>('owner');

  const commitTreeState = useCallback(
    (next: FamilyTreeState) => {
      setTreeState(next);
      if (user && isVerified) {
        void syncFamilyTreeToCloud(next);
      }
    },
    [user, isVerified]
  );

  useEffect(() => {
    const refreshKids = () => setKidsProgress(readLocalKidsProgressSnapshot());
    const onTreeUpdated = () => setTreeState(loadFamilyTreeState(defaultOwnerName, locale));
    window.addEventListener('storage', refreshKids);
    window.addEventListener('zahed:backup-restored', onTreeUpdated);
    return () => {
      window.removeEventListener('storage', refreshKids);
      window.removeEventListener('zahed:backup-restored', onTreeUpdated);
    };
  }, [defaultOwnerName, locale]);

  // Hydrate cloud tree + sync accepted outgoing links + fetch incoming requests when signed in
  useEffect(() => {
    if (!user || !isVerified) {
      setIncomingInvites([]);
      return;
    }
    let cancelled = false;
    (async () => {
      const [cloudTree, incoming, sent] = await Promise.all([
        loadFamilyTreeFromCloud(),
        fetchIncomingFamilyInvites(),
        fetchSentFamilyInvites(),
      ]);
      if (cancelled) return;
      setIncomingInvites(incoming);

      setTreeState((prev) => {
        let base = prev;
        if (cloudTree && (cloudTree.updatedAt || 0) > (prev.updatedAt || 0)) {
          base = saveFamilyTreeState(cloudTree);
        }
        const acceptedByCard = new Map<string, CloudFamilyLinkInvite>();
        for (const s of sent) {
          if (s.status === 'accepted' && s.memberCardId) {
            acceptedByCard.set(s.memberCardId, s);
          }
        }
        if (acceptedByCard.size === 0) return base;
        let changed = false;
        const nextMembers = base.members.map((m) => {
          const match = acceptedByCard.get(m.id);
          if (match && (!m.joined || m.linkedUid !== match.acceptedByUid)) {
            changed = true;
            return {
              ...m,
              joined: true,
              linkedUid: match.acceptedByUid,
              linkedDisplayName: match.acceptedByName || m.name,
              linkedInviteId: match.id,
            };
          }
          return m;
        });
        if (!changed) return base;
        const synced = saveFamilyTreeState({ ...base, members: nextMembers });
        void syncFamilyTreeToCloud(synced);
        return synced;
      });
    })();
    return () => {
      cancelled = true;
    };
  }, [user, isVerified]);

  useEffect(() => {
    if (defaultOwnerName && defaultOwnerName.trim() && treeState.ownerName === 'ولي الأمر') {
      const updated = saveFamilyTreeState({
        ...treeState,
        ownerName: defaultOwnerName.trim(),
        familyTitle: isAr
          ? `شجرة عائلة ${defaultOwnerName.trim()}`
          : `${defaultOwnerName.trim()}'s Family Tree`,
      });
      setTreeState(updated);
    }
  }, [defaultOwnerName, isAr, treeState]);

  const draftAge = useMemo(() => {
    const parsedManual = newManualAge.trim() ? Number(newManualAge) : undefined;
    return getMemberAge({
      birthDate: newBirthDate || undefined,
      manualAge: Number.isFinite(parsedManual) ? parsedManual : undefined,
    });
  }, [newBirthDate, newManualAge]);

  const draftTier: FamilyAccessTier = useMemo(
    () => getAccessTierForAge(draftAge),
    [draftAge]
  );

  useEffect(() => {
    setCustomSlugs(getDefaultSlugsForTier(draftTier));
  }, [draftTier]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg((prev) => (prev === msg ? null : prev)), 3600);
  };

  const copyTextSafe = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {
        // ignore
      }
      document.body.removeChild(ta);
    }
  };

  const handleCopyInvite = async (member: FamilyTreeMember) => {
    let cloudInviteId = member.linkedInviteId;
    if (!cloudInviteId && user && isVerified && !member.isDeceased) {
      const res = await createCloudFamilyLinkInvite({ treeState, member });
      if ('inviteId' in res) {
        cloudInviteId = res.inviteId;
        commitTreeState(
          updateFamilyMemberCard(treeState, member.id, { linkedInviteId: cloudInviteId })
        );
      }
    }
    const url = buildFamilyInviteLink(treeState, member, undefined, cloudInviteId);
    await copyTextSafe(url);
    setCopiedId(member.id);
    window.setTimeout(() => setCopiedId((prev) => (prev === member.id ? null : prev)), 2500);
  };

  const handleCopySubChildInvite = async (parent: FamilyTreeMember, child: FamilySubChild) => {
    const url = buildSubChildInviteLink(treeState, parent, child);
    await copyTextSafe(url);
    setCopiedId(child.id);
    window.setTimeout(() => setCopiedId((prev) => (prev === child.id ? null : prev)), 2500);
  };

  const handleSendAccountLinkInvite = async (member: FamilyTreeMember) => {
    const email = linkEmailDraft.trim().toLowerCase();
    if (!email || !email.includes('@')) {
      showToast(
        isAr
          ? 'يرجى كتابة البريد الإلكتروني الصحيح لحساب قريبك على الزاهد.'
          : 'Please enter a valid Al-Zahid account email.'
      );
      return;
    }
    if (!user || !isVerified) {
      showToast(
        isAr
          ? 'سجّل الدخول وأكّد بريدك أولاً لإرسال طلب ربط مباشر بين الحسابات.'
          : 'Sign in with a verified email to send a direct account link.'
      );
      return;
    }
    setSendingLinkId(member.id);
    const res = await createCloudFamilyLinkInvite({
      treeState,
      member,
      recipientEmail: email,
    });
    setSendingLinkId(null);

    if ('inviteId' in res) {
      const next = updateFamilyMemberCard(treeState, member.id, {
        linkedInviteId: res.inviteId,
        inviteEmail: email,
      });
      commitTreeState(next);
      setLinkEmailDraft('');
      setExpandedLinkId(null);
      showToast(
        isAr
          ? `تم إرسال طلب الربط إلى «${member.name}» — بمجرد قبوله سيظهر الربط المتبادل في شجرتيكما تلقائياً.`
          : `Link invitation sent to ${member.name} — once accepted, both trees will link automatically.`
      );
    } else if (res.error === 'self_invite') {
      showToast(isAr ? 'لا يمكنك إرسال دعوة ربط لنفس بريدك الإلكتروني.' : 'You cannot invite your own email.');
    } else {
      showToast(
        isAr
          ? 'تعذّر إرسال الطلب الآن — يمكنك نسخ رابط الدعوة ومشاركته مباشرة.'
          : 'Could not send invite right now — you can copy and share the smart invite link.'
      );
    }
  };

  const handleRespondIncoming = async (
    inv: CloudFamilyLinkInvite,
    decision: 'accepted' | 'declined'
  ) => {
    setRespondingInviteId(inv.id);
    const res = await respondToCloudFamilyInvite({
      inviteId: inv.id,
      decision,
      currentTreeState: treeState,
    });
    setRespondingInviteId(null);
    if (res.ok) {
      setIncomingInvites((prev) => prev.filter((item) => item.id !== inv.id));
      if (res.updatedTree) {
        setTreeState(res.updatedTree);
      }
      showToast(
        decision === 'accepted'
          ? isAr
            ? `تم قبول الربط العائلي مع «${inv.senderName}» وإضافته تلقائياً إلى شجرتك!`
            : `Linked with ${inv.senderName} and added them to your tree!`
          : isAr
            ? 'تم تجاهل طلب الربط.'
            : 'Invitation declined.'
      );
    }
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const parsedManual = newManualAge.trim() ? Number(newManualAge) : undefined;
    const { state: next } = addFamilyMemberToState(treeState, {
      name: newName.trim(),
      relation: newRelation,
      gender: newGender,
      birthDate: newBirthDate || undefined,
      manualAge: Number.isFinite(parsedManual) ? parsedManual : undefined,
      isDeceased: newIsDeceased,
      maritalStatus: newMaritalStatus,
      customAllowedSlugs: draftTier === 'adult' ? undefined : customSlugs,
    });
    commitTreeState(next);
    setNewName('');
    setNewBirthDate('');
    setNewManualAge('');
    setNewIsDeceased(false);
    setNewMaritalStatus('single');
    setFormFeedback(copy.memberAddedMsg);
    setSubTab('members');
    showToast(copy.memberAddedMsg);
  };

  const handleToggleMemberSlug = (member: FamilyTreeMember, slug: string) => {
    const exists = member.allowedSlugs.includes(slug);
    const nextSlugs = exists
      ? member.allowedSlugs.filter((s) => s !== slug)
      : [...member.allowedSlugs, slug];
    const next = updateMemberAllowedSlugs(treeState, member.id, nextSlugs);
    setTreeState(next);
  };

  const handleSendCheer = (memberId: string) => {
    const next = sendChildCheerInState(treeState, memberId, locale);
    setTreeState(next);
    showToast(copy.cheeredToast);
  };

  const handlePreviewMember = (member: FamilyTreeMember) => {
    const age = getMemberAge(member);
    const tier = getAccessTierForAge(age);
    const roleLbl =
      OWNER_ROLE_LABELS[treeState.ownerRoleKey][locale] ||
      OWNER_ROLE_LABELS[treeState.ownerRoleKey].en;
    activateChildMode({
      memberId: member.id,
      memberName: member.name,
      inviterName: treeState.ownerName,
      inviterRoleLabel: roleLbl,
      tier,
      allowedSlugs: member.allowedSlugs,
      activatedAt: Date.now(),
    });
    if (tier === 'kids') {
      navigate({ view: 'encyclopedia', slug: 'buds' });
    } else if (tier === 'youth') {
      navigate({ view: 'encyclopedia', slug: 'youth' });
    } else {
      navigate({ view: 'home' });
    }
  };

  const handleSendChat = (textOverride?: string) => {
    const finalText = (textOverride ?? chatText).trim();
    if (!finalText) return;
    let senderName = treeState.ownerName;
    let senderRelation =
      OWNER_ROLE_LABELS[treeState.ownerRoleKey][locale] ||
      OWNER_ROLE_LABELS[treeState.ownerRoleKey].en;
    if (chatSenderId !== 'owner') {
      const found = treeState.members.find((m) => m.id === chatSenderId);
      if (found) {
        senderName = found.name;
        senderRelation = getGenderedRelationLabel(found.relation, found.gender, locale);
      }
    }
    const next = appendFamilyChatMessage(treeState, {
      senderName,
      senderRelation,
      text: finalText,
      kind: 'message',
    });
    setTreeState(next);
    if (!textOverride) setChatText('');
  };

  const roots = useMemo(
    () => treeState.members.filter((m) => getRelationGeneration(m.relation) === 'roots'),
    [treeState.members]
  );
  const parents = useMemo(
    () => treeState.members.filter((m) => getRelationGeneration(m.relation) === 'parents'),
    [treeState.members]
  );
  const peers = useMemo(
    () => treeState.members.filter((m) => getRelationGeneration(m.relation) === 'peers'),
    [treeState.members]
  );
  const children = useMemo(
    () => treeState.members.filter((m) => getRelationGeneration(m.relation) === 'children'),
    [treeState.members]
  );

  const tierLabel = (tier: FamilyAccessTier) =>
    tier === 'kids' ? copy.tierKids : tier === 'youth' ? copy.tierYouth : copy.tierAdult;

  const getEncTitle = (slug: string) =>
    uiStrings.encyclopediaTitles[slug] ||
    ENCYCLOPEDIA_MAP[slug]?.shortTitle[lang] ||
    slug;

  const renderMemberCard = (member: FamilyTreeMember) => {
    const age = getMemberAge(member);
    const tier = getAccessTierForAge(age);
    const relLabel = getGenderedRelationLabel(member.relation, member.gender, locale);
    const isChildCard =
      tier === 'kids' ||
      member.relation === 'son' ||
      member.relation === 'daughter' ||
      member.relation === 'grandchild';
    const controlsOpen = expandedControlsId === member.id;
    const branchOpen = expandedBranchId === member.id;
    const linkOpen = expandedLinkId === member.id;
    const isCopied = copiedId === member.id;
    const spouses = member.spouses || [];
    const subChildren = member.subChildren || [];
    const isMarried = member.maritalStatus === 'married' || spouses.length > 0 || subChildren.length > 0;
    const spouseWord =
      member.gender === 'female'
        ? isAr
          ? 'زوج'
          : 'Husband'
        : isAr
          ? 'زوجة'
          : 'Wife';
    const deceasedLabel =
      member.gender === 'female'
        ? isAr
          ? 'رحمها الله'
          : 'May Allah have mercy on her'
        : isAr
          ? 'رحمه الله'
          : 'May Allah have mercy on him';

    return (
      <article
        key={member.id}
        className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-3 shadow-xs transition-colors hover:border-[var(--accent-gold-line)]"
      >
        <div className="flex items-start justify-between gap-2.5">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-11 h-11 rounded-full flex items-center justify-center font-editorial text-lg font-bold shrink-0 border ${
                member.isDeceased
                  ? 'bg-stone-200/70 dark:bg-stone-800 text-[var(--text-secondary)] border-[var(--border-strong)]'
                  : tier === 'kids'
                    ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/40'
                    : tier === 'youth'
                      ? 'bg-[var(--zahed-petrol)]/15 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] border-[var(--accent-gold-line)]'
                      : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-strong)]'
              }`}
            >
              {member.name.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h4 className="font-bold text-sm sm:text-base text-[var(--text-primary)]">
                  {member.name}
                </h4>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-secondary)]">
                  {relLabel}
                </span>
                {member.isDeceased && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-600/10 border border-amber-600/25 text-amber-800 dark:text-amber-300">
                    {deceasedLabel}
                  </span>
                )}
                {(member.joined || member.linkedUid) && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-600/12 border border-emerald-600/30 text-emerald-800 dark:text-emerald-300 inline-flex items-center gap-1">
                    <UserCheck className="w-3 h-3" />
                    <span>{isAr ? 'مرتبط بحساب الزاهد' : 'Linked Account'}</span>
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-[var(--text-muted)]">
                <span className="tabular-nums font-medium">
                  {age !== null ? `${age} ${copy.ageYears}` : copy.ageNotSet}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[var(--text-secondary)]">
                  {isMarried
                    ? member.gender === 'female'
                      ? isAr
                        ? 'متزوجة'
                        : 'Married'
                      : isAr
                        ? 'متزوج'
                        : 'Married'
                    : member.gender === 'female'
                      ? isAr
                        ? 'عزباء'
                        : 'Single'
                      : isAr
                        ? 'أعزب'
                        : 'Single'}
                </span>
                {(spouses.length > 0 || subChildren.length > 0) && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                      {isAr
                        ? `${spouses.length > 0 ? `${formatDigits(spouses.length, true)} ${member.gender === 'female' ? 'زوج' : spouses.length === 1 ? 'زوجة' : 'زوجات'}` : ''}${spouses.length > 0 && subChildren.length > 0 ? ' · ' : ''}${subChildren.length > 0 ? `${formatDigits(subChildren.length, true)} أبناء` : ''}`
                        : `${spouses.length} spouse · ${subChildren.length} children`}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              if (confirmRemoveId === member.id) {
                commitTreeState(removeFamilyMemberFromState(treeState, member.id));
                setConfirmRemoveId(null);
              } else {
                setConfirmRemoveId(member.id);
              }
            }}
            aria-label={copy.removeConfirm}
            className={`min-h-[32px] px-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors ${
              confirmRemoveId === member.id
                ? 'bg-[var(--status-alert)] text-white'
                : 'text-[var(--text-muted)] hover:text-[var(--status-alert)]'
            }`}
          >
            <Trash2 className="w-3.5 h-3.5" />
            {confirmRemoveId === member.id && <span>{copy.removeConfirm}</span>}
          </button>
        </div>

        {/* Compact Summary of Spouses & Sub-Children belonging strictly to this member card */}
        {(spouses.length > 0 || subChildren.length > 0) && !branchOpen && (
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2.5 space-y-1.5 text-xs">
            {spouses.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-bold text-[var(--text-muted)]">
                  {member.gender === 'female'
                    ? isAr
                      ? 'الزوج:'
                      : 'Husband:'
                    : isAr
                      ? spouses.length > 1
                        ? 'الزوجات:'
                        : 'الزوجة:'
                      : 'Spouse(s):'}
                </span>
                {spouses.map((sp) => (
                  <span
                    key={sp.id}
                    className="px-2 py-0.5 rounded-md bg-[var(--bg-canvas)] border border-[var(--accent-gold-line)]/60 font-semibold text-[var(--text-primary)]"
                  >
                    {sp.name}
                    {sp.isDeceased ? (sp.gender === 'female' ? ' (رحمها الله)' : ' (رحمه الله)') : ''}
                  </span>
                ))}
              </div>
            )}
            {subChildren.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-bold text-[var(--text-muted)]">
                  {isAr ? `أبناء ${member.name}:` : `${member.name}'s children:`}
                </span>
                {subChildren.map((ch) => (
                  <span
                    key={ch.id}
                    className="px-2 py-0.5 rounded-md bg-emerald-700/10 border border-emerald-700/20 font-semibold text-emerald-900 dark:text-emerald-200"
                  >
                    {ch.name}
                    {typeof ch.manualAge === 'number' ? ` (${formatDigits(ch.manualAge, isAr)})` : ''}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Live Kids Stars & Prophet Videos Progress for Children */}
        {isChildCard && !member.isDeceased && (
          <div className="rounded-xl border border-[var(--accent-gold-line)]/70 bg-[var(--bg-surface)] px-3 py-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1 font-bold text-amber-700 dark:text-amber-300 tabular-nums">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>
                  {kidsProgress.totalStars} {copy.kidsStarsSummary}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-[var(--text-secondary)] tabular-nums">
                <Tv className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                <span>
                  {kidsProgress.watchedVideosCount}/23 {copy.watchedEpisodes}
                </span>
              </span>
              {member.cheersCount > 0 && (
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-300 tabular-nums">
                  <Heart className="w-3.5 h-3.5 fill-current" />
                  <span>{member.cheersCount}</span>
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => handleSendCheer(member.id)}
              className="min-h-[32px] px-2.5 py-1 rounded-lg bg-[var(--zahed-gold)]/20 hover:bg-[var(--zahed-gold)]/35 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Award className="w-3.5 h-3.5" />
              <span>{copy.sendCheer}</span>
            </button>
          </div>
        )}

        {/* Action buttons: Household Branch (Spouses & Children) + Link Account + Smart Invite + Controls */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              setExpandedBranchId(branchOpen ? null : member.id);
              setSpouseDraftName('');
              setSpouseDraftDeceased(false);
              setChildDraftName('');
              setChildDraftAge('');
              setChildDraftSpouseId('');
            }}
            className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              branchOpen
                ? 'border-[var(--accent-gold)] bg-[var(--zahed-gold)]/15 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
            }`}
          >
            <Users className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
            <span>
              {isAr ? `أسرة ${member.name} (زواج وأبناء)` : `${member.name}'s Family`}
            </span>
            {branchOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          {!member.isDeceased && (
            <>
              <button
                type="button"
                onClick={() => void handleCopyInvite(member)}
                className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  isCopied
                    ? 'bg-[var(--status-approved)] text-white'
                    : 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] hover:opacity-90'
                }`}
              >
                {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{isCopied ? copy.inviteCopied : copy.copyInvite}</span>
              </button>

              {!member.linkedUid && (
                <button
                  type="button"
                  onClick={() => {
                    setExpandedLinkId(linkOpen ? null : member.id);
                    setLinkEmailDraft(member.inviteEmail || '');
                  }}
                  className="min-h-[36px] px-3 py-1.5 rounded-xl border border-emerald-700/35 bg-emerald-700/10 text-emerald-900 dark:text-emerald-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:bg-emerald-700/15"
                >
                  <Link2 className="w-3.5 h-3.5" />
                  <span>{isAr ? 'ربط بحساب موجود' : 'Link Account'}</span>
                </button>
              )}
            </>
          )}

          {tier !== 'adult' && !member.isDeceased && (
            <>
              <button
                type="button"
                onClick={() => setExpandedControlsId(controlsOpen ? null : member.id)}
                className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Sliders className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                <span>{copy.customizeSections}</span>
              </button>

              <button
                type="button"
                onClick={() => handlePreviewMember(member)}
                className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-gold)] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{copy.previewView}</span>
              </button>
            </>
          )}
        </div>

        {/* Expandable: Direct Account-to-Account Bidirectional Linking */}
        {linkOpen && !member.isDeceased && (
          <div className="rounded-xl border border-emerald-700/30 bg-[var(--bg-surface)] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
                <Mail className="w-4 h-4 shrink-0" />
                <span>
                  {isAr
                    ? `ربط بطاقة «${member.name}» بحسابه الفعلي على الزاهد`
                    : `Link ${member.name}'s card to their Al-Zahid account`}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setExpandedLinkId(null)}
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
              {isAr
                ? 'أدخل البريد الإلكتروني المسجّل به قريبك على الزاهد، وسيصله طلب ربط فوري في شجرة عائلته — وبمجرد موافقته يظهر الربط تلقائياً عندكما معاً.'
                : 'Enter their Al-Zahid email. They will receive a live link request in their Family Tree and both trees will sync reciprocally.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                dir="ltr"
                value={linkEmailDraft}
                onChange={(e) => setLinkEmailDraft(e.target.value)}
                placeholder="name@example.com"
                className="flex-1 min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs text-[var(--text-primary)]"
              />
              <button
                type="button"
                disabled={sendingLinkId === member.id}
                onClick={() => void handleSendAccountLinkInvite(member)}
                className="min-h-[38px] px-4 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                <span>
                  {sendingLinkId === member.id
                    ? isAr
                      ? 'جارٍ الإرسال...'
                      : 'Sending...'
                    : isAr
                      ? 'إرسال طلب الربط'
                      : 'Send Link Invite'}
                </span>
              </button>
            </div>
          </div>
        )}

        {/* Expandable: Nested Household Card (Marital Status + Unlimited Spouses + Sub-Children + Deceased Toggle) */}
        {branchOpen && (
          <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-3.5 sm:p-4 space-y-4">
            {/* Marital Status & Deceased Quick Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-hairline)]">
              <div className="inline-flex items-center gap-1.5">
                <span className="text-xs font-bold text-[var(--text-secondary)]">
                  {isAr ? 'الحالة الاجتماعية:' : 'Status:'}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    commitTreeState(
                      updateFamilyMemberCard(treeState, member.id, { maritalStatus: 'single' })
                    )
                  }
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer border ${
                    !isMarried
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-hairline)]'
                  }`}
                >
                  {member.gender === 'female' ? (isAr ? 'عزباء' : 'Single') : isAr ? 'أعزب' : 'Single'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    commitTreeState(
                      updateFamilyMemberCard(treeState, member.id, { maritalStatus: 'married' })
                    )
                  }
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer border ${
                    isMarried
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-hairline)]'
                  }`}
                >
                  {member.gender === 'female' ? (isAr ? 'متزوجة' : 'Married') : isAr ? 'متزوج' : 'Married'}
                </button>
              </div>

              <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(member.isDeceased)}
                  onChange={(e) =>
                    commitTreeState(
                      updateFamilyMemberCard(treeState, member.id, { isDeceased: e.target.checked })
                    )
                  }
                  className="w-4 h-4 accent-[var(--zahed-petrol)]"
                />
                <span>{deceasedLabel}</span>
              </label>
            </div>

            {/* Spouses Section — Supports 1, 2, 3+ wives freely! */}
            <div className="space-y-2.5">
              <div className="text-xs font-bold text-[var(--text-primary)]">
                {member.gender === 'female'
                  ? isAr
                    ? `زوج ${member.name}`
                    : `${member.name}'s Husband`
                  : isAr
                    ? `زوجة / زوجات ${member.name} (يمكنك إضافة زوجة أو أكثر)`
                    : `${member.name}'s Spouse(s)`}
              </div>

              {spouses.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {spouses.map((sp, idx) => (
                    <div
                      key={sp.id}
                      className="px-3 py-1.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-2"
                    >
                      <span>
                        {spouses.length > 1 && member.gender !== 'female' && isAr
                          ? `الزوجة ${formatDigits(idx + 1, true)}: `
                          : ''}
                        {sp.name}
                        {sp.isDeceased
                          ? sp.gender === 'female'
                            ? ' (رحمها الله)'
                            : ' (رحمه الله)'
                          : ''}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          commitTreeState(removeSpouseFromMember(treeState, member.id, sp.id))
                        }
                        aria-label={isAr ? 'حذف' : 'Remove'}
                        className="text-[var(--text-muted)] hover:text-[var(--status-alert)] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  maxLength={60}
                  value={spouseDraftName}
                  onChange={(e) => setSpouseDraftName(e.target.value)}
                  placeholder={isAr ? `اكتب اسم ال${spouseWord}...` : `Enter ${spouseWord} name...`}
                  className="flex-1 min-w-[160px] min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs text-[var(--text-primary)]"
                />
                <label className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--text-secondary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={spouseDraftDeceased}
                    onChange={(e) => setSpouseDraftDeceased(e.target.checked)}
                    className="w-3.5 h-3.5 accent-[var(--zahed-petrol)]"
                  />
                  <span>{member.gender === 'female' ? (isAr ? 'رحمه الله' : 'Deceased') : isAr ? 'رحمها الله' : 'Deceased'}</span>
                </label>
                <button
                  type="button"
                  onClick={() => {
                    if (!spouseDraftName.trim()) return;
                    const next = addSpouseToMember(treeState, member.id, {
                      name: spouseDraftName.trim(),
                      gender: member.gender === 'female' ? 'male' : 'female',
                      isDeceased: spouseDraftDeceased,
                    });
                    commitTreeState(next);
                    setSpouseDraftName('');
                    setSpouseDraftDeceased(false);
                  }}
                  className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{isAr ? `إضافة ${spouseWord}` : `Add ${spouseWord}`}</span>
                </button>
              </div>
            </div>

            {/* Sub-Children Section belonging strictly to this member card */}
            <div className="space-y-2.5 pt-3 border-t border-[var(--border-hairline)]">
              <div className="text-xs font-bold text-[var(--text-primary)]">
                {isAr
                  ? `أبناء وبنات «${member.name}» (${formatDigits(subChildren.length, true)})`
                  : `${member.name}'s Children (${subChildren.length})`}
              </div>

              {subChildren.length > 0 && (
                <div className="space-y-1.5">
                  {subChildren.map((ch) => {
                    const motherObj = ch.spouseId ? spouses.find((s) => s.id === ch.spouseId) : undefined;
                    const childCopied = copiedId === ch.id;
                    return (
                      <div
                        key={ch.id}
                        className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs"
                      >
                        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                          <span className="font-bold text-[var(--text-primary)]">{ch.name}</span>
                          <span className="text-[11px] px-1.5 py-0.5 rounded bg-[var(--bg-surface)] text-[var(--text-secondary)]">
                            {ch.gender === 'female' ? (isAr ? 'ابنة' : 'Daughter') : isAr ? 'ابن' : 'Son'}
                          </span>
                          {typeof ch.manualAge === 'number' && (
                            <span className="text-[11px] text-[var(--text-muted)] tabular-nums">
                              {formatDigits(ch.manualAge, isAr)} {copy.ageYears}
                            </span>
                          )}
                          {motherObj && (
                            <span className="text-[11px] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                              ({isAr ? `من ${motherObj.name}` : `of ${motherObj.name}`})
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => void handleCopySubChildInvite(member, ch)}
                            className={`min-h-[28px] px-2.5 py-0.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                              childCopied
                                ? 'bg-[var(--status-approved)] text-white'
                                : 'border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                            }`}
                          >
                            {childCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                            <span>{childCopied ? (isAr ? 'نُسخ' : 'Copied') : isAr ? 'رابط دعوة' : 'Invite'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              commitTreeState(removeSubChildFromMember(treeState, member.id, ch.id))
                            }
                            aria-label={isAr ? 'حذف' : 'Remove'}
                            className="p-1 text-[var(--text-muted)] hover:text-[var(--status-alert)] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                <input
                  type="text"
                  maxLength={60}
                  value={childDraftName}
                  onChange={(e) => setChildDraftName(e.target.value)}
                  placeholder={isAr ? 'اسم الابن أو الابنة...' : 'Child name...'}
                  className="sm:col-span-5 min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs text-[var(--text-primary)]"
                />
                <select
                  value={childDraftGender}
                  onChange={(e) => setChildDraftGender(e.target.value as FamilyMemberGender)}
                  className="sm:col-span-2 min-h-[38px] px-2 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--text-primary)]"
                >
                  <option value="male">{isAr ? 'ابن (ذكر)' : 'Son'}</option>
                  <option value="female">{isAr ? 'ابنة (أنثى)' : 'Daughter'}</option>
                </select>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={childDraftAge}
                  onChange={(e) => setChildDraftAge(e.target.value)}
                  placeholder={isAr ? 'السن' : 'Age'}
                  className="sm:col-span-2 min-h-[38px] px-2.5 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs text-[var(--text-primary)] tabular-nums"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!childDraftName.trim()) return;
                    const parsedAge = childDraftAge.trim() ? Number(childDraftAge) : undefined;
                    const next = addSubChildToMember(treeState, member.id, {
                      name: childDraftName.trim(),
                      gender: childDraftGender,
                      manualAge: Number.isFinite(parsedAge) ? parsedAge : undefined,
                      spouseId: childDraftSpouseId || undefined,
                    });
                    commitTreeState(next);
                    setChildDraftName('');
                    setChildDraftAge('');
                  }}
                  className="sm:col-span-3 min-h-[38px] px-3 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{isAr ? 'إضافة ابن/ابنة' : 'Add Child'}</span>
                </button>
              </div>

              {spouses.length > 1 && (
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-[var(--text-muted)] font-semibold">
                    {isAr ? 'يتبع للزوجة (اختياري):' : 'Mother (optional):'}
                  </span>
                  <select
                    value={childDraftSpouseId}
                    onChange={(e) => setChildDraftSpouseId(e.target.value)}
                    className="min-h-[32px] px-2.5 py-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs text-[var(--text-primary)]"
                  >
                    <option value="">{isAr ? 'بدون تحديد' : 'Unspecified'}</option>
                    {spouses.map((sp) => (
                      <option key={sp.id} value={sp.id}>
                        {sp.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Expandable Parent Section Controls */}
        {controlsOpen && tier !== 'adult' && (
          <div className="pt-3 border-t border-[var(--border-hairline)] space-y-2.5">
            <p className="text-xs font-semibold text-[var(--text-secondary)]">
              {copy.selectSections}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {PARENT_TOGGLEABLE_SLUGS.map((slug) => {
                const checked = member.allowedSlugs.includes(slug);
                return (
                  <button
                    key={slug}
                    type="button"
                    onClick={() => handleToggleMemberSlug(member, slug)}
                    className={`min-h-[36px] px-2.5 py-1.5 rounded-lg border text-xs font-semibold text-start flex items-center gap-2 cursor-pointer transition-colors ${
                      checked
                        ? 'border-[var(--zahed-petrol)] bg-[var(--zahed-petrol)]/10 text-[var(--zahed-petrol)] dark:border-[var(--zahed-gold)] dark:bg-[var(--zahed-gold)]/15 dark:text-[var(--zahed-gold)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                        checked
                          ? 'bg-[var(--zahed-petrol)] border-[var(--zahed-petrol)] text-white dark:bg-[var(--zahed-gold)] dark:border-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                          : 'border-[var(--border-strong)]'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3" />}
                    </span>
                    <span className="leading-tight">{getEncTitle(slug)}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </article>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header & Family Identity Strip */}
      <section className="zahed-geo-surface rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] flex items-center gap-2.5">
              <GitBranch className="w-6 h-6 text-[var(--accent-gold)] shrink-0" />
              <span>{copy.title}</span>
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl leading-relaxed">
              {copy.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="px-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 tabular-nums">
              <Users className="w-4 h-4 text-[var(--accent-secondary)]" />
              <span>
                {formatDigits(treeState.members.length, isAr)} {copy.relativesCount}
              </span>
            </div>
            <button
              type="button"
              onClick={() => navigate({ view: 'encyclopedia', slug: 'buds' })}
              className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-xs font-bold text-amber-700 dark:text-amber-300 inline-flex items-center gap-1.5 cursor-pointer hover:border-[var(--zahed-gold)] tabular-nums"
            >
              <Star className="w-4 h-4 fill-current" />
              <span>
                {formatDigits(kidsProgress.totalStars, isAr)} {copy.kidsStarsSummary}
              </span>
            </button>
          </div>
        </div>

        {/* Editable Family Title & Dignified Owner Role Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[var(--border-hairline)]">
          <div className="space-y-1">
            <label
              htmlFor="zahed-family-title"
              className="block text-xs font-semibold text-[var(--text-muted)]"
            >
              {copy.familyNameLabel}
            </label>
            <input
              id="zahed-family-title"
              type="text"
              maxLength={80}
              value={treeState.familyTitle}
              onChange={(e) =>
                commitTreeState(
                  saveFamilyTreeState({ ...treeState, familyTitle: e.target.value })
                )
              }
              className="w-full min-h-[42px] px-3 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm font-semibold text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="zahed-owner-role"
              className="block text-xs font-semibold text-[var(--text-muted)]"
            >
              {isAr ? 'مكاني أنا في الشجرة (أب / ابن / أخ / أخت...)' : copy.myRoleInTree}
            </label>
            <select
              id="zahed-owner-role"
              value={treeState.ownerRoleKey}
              onChange={(e) => {
                const nextRole = e.target.value as OwnerRoleKey;
                commitTreeState(
                  saveFamilyTreeState({
                    ...treeState,
                    ownerRoleKey: nextRole,
                    ownerGender: inferOwnerGenderFromRole(nextRole),
                  })
                );
              }}
              className="w-full min-h-[42px] px-3 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm font-semibold text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
            >
              {OWNER_ROLE_KEYS.map((rk) => (
                <option key={rk} value={rk}>
                  {OWNER_ROLE_LABELS[rk][locale] || OWNER_ROLE_LABELS[rk].en}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Weekly Family Challenge & Member Progress */}
        <FamilyWeeklyChallengeCard treeState={treeState} />

        {/* Incoming Bidirectional Family Link Invitations Inbox */}
        {incomingInvites.length > 0 && (
          <div className="rounded-2xl border-2 border-[var(--accent-gold)] bg-emerald-700/8 dark:bg-emerald-500/12 p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                {isAr
                  ? `طلبات ربط العائلة الواردة (${formatDigits(incomingInvites.length, true)})`
                  : `Incoming Family Link Requests (${incomingInvites.length})`}
              </span>
            </div>
            <div className="space-y-2">
              {incomingInvites.map((inv) => (
                <div
                  key={inv.id}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                >
                  <div className="text-xs sm:text-sm text-[var(--text-primary)]">
                    <span className="font-bold">{inv.senderName}</span>{' '}
                    <span className="text-[var(--text-secondary)]">
                      {isAr
                        ? `يدعوك لربط حسابيكما في شجرة «${inv.familyTitle || 'العائلة'}»`
                        : `invited you to link your accounts in "${inv.familyTitle || 'Family Tree'}"`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={respondingInviteId === inv.id}
                      onClick={() => void handleRespondIncoming(inv, 'accepted')}
                      className="min-h-[34px] px-3 py-1 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer disabled:opacity-50"
                    >
                      {isAr ? 'قبول والربط المتبادل' : 'Accept & Link'}
                    </button>
                    <button
                      type="button"
                      disabled={respondingInviteId === inv.id}
                      onClick={() => void handleRespondIncoming(inv, 'declined')}
                      className="min-h-[34px] px-2.5 py-1 rounded-lg border border-[var(--border-strong)] text-xs font-semibold text-[var(--text-secondary)] cursor-pointer disabled:opacity-50"
                    >
                      {isAr ? 'تجاهل' : 'Decline'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Clean 2x2 Mobile / 4-Column Desktop Tabs — ZERO Truncation! */}
        <div
          role="tablist"
          className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'art'}
            onClick={() => setSubTab('art')}
            className={`min-h-[42px] px-2.5 py-2 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              subTab === 'art'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <ImageIcon className="w-4 h-4 shrink-0" />
            <span>{copy.tabArtTree}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'members'}
            onClick={() => setSubTab('members')}
            className={`min-h-[42px] px-2.5 py-2 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              subTab === 'members'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Users className="w-4 h-4 shrink-0" />
            <span>{copy.tabMembers}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'add'}
            onClick={() => {
              setSubTab('add');
              setFormFeedback(null);
            }}
            className={`min-h-[42px] px-2.5 py-2 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              subTab === 'add'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <UserPlus className="w-4 h-4 shrink-0" />
            <span>{copy.tabAdd}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'chat'}
            onClick={() => setSubTab('chat')}
            className={`min-h-[42px] px-2.5 py-2 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              subTab === 'chat'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>{copy.tabChat}</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-black/15 dark:bg-black/25 tabular-nums">
              {treeState.chatMessages.length}
            </span>
          </button>
        </div>

        {toastMsg && (
          <div
            role="status"
            className="rounded-xl border border-[var(--status-approved)]/40 bg-[var(--bg-canvas)] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[var(--status-approved)] flex items-center gap-2"
          >
            <Check className="w-4 h-4 shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}
      </section>

      {/* SUB-TAB 1: ARTISTIC PRINTABLE HERITAGE TREE POSTER */}
      {subTab === 'art' && (
        <section className="space-y-4">
          <PrintableFamilyTreeCanvas
            state={treeState}
            onUpdateMeta={(patch) =>
              setTreeState(saveFamilyTreeState({ ...treeState, ...patch }))
            }
          />
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setSubTab('add')}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>{copy.tabAdd}</span>
            </button>
            <button
              type="button"
              onClick={() => setSubTab('members')}
              className="min-h-[44px] px-5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-bold text-[var(--text-primary)] inline-flex items-center gap-2 cursor-pointer"
            >
              <Users className="w-4 h-4" />
              <span>{copy.tabMembers}</span>
            </button>
          </div>
        </section>
      )}

      {/* SUB-TAB 2: FAMILY MEMBERS MANAGEMENT (INVITE LINKS, KIDS STARS & PERMISSIONS) */}
      {subTab === 'members' && (
        <section className="space-y-5">
          {treeState.members.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] p-8 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[var(--zahed-petrol)]/10 dark:bg-[var(--zahed-gold)]/15 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] flex items-center justify-center">
                <Users className="w-7 h-7" />
              </div>
              <div className="space-y-1.5 max-w-md mx-auto">
                <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
                  {copy.emptyTreeTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {copy.emptyTreeDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSubTab('add')}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>{copy.addFirstBtn}</span>
              </button>
            </div>
          ) : (
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-6">
              {roots.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-muted)]">
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-gold)]" />
                    <span>{copy.rootsRow}</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {roots.map(renderMemberCard)}
                  </div>
                </div>
              )}

              {parents.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-muted)]">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-700" />
                    <span>{copy.parentsRow}</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {parents.map(renderMemberCard)}
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-muted)]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)]" />
                  <span>{copy.peersRow}</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="rounded-2xl border-2 border-[var(--zahed-petrol)] dark:border-[var(--zahed-gold)] bg-[var(--zahed-petrol)]/5 dark:bg-[var(--zahed-gold)]/10 p-4 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-12 h-12 rounded-full bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] flex items-center justify-center font-editorial text-xl font-bold shrink-0">
                          {treeState.ownerName.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                            {treeState.ownerName}
                          </h4>
                          <p className="text-xs font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                            {copy.selfBadge} ·{' '}
                            {OWNER_ROLE_LABELS[treeState.ownerRoleKey][locale] ||
                              OWNER_ROLE_LABELS[treeState.ownerRoleKey].en}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setOwnerSpouseOpen((v) => !v)}
                        className="min-h-[34px] px-2.5 py-1 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1 shrink-0 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                        <span>
                          {treeState.ownerGender === 'female'
                            ? isAr
                              ? 'الزوج'
                              : 'Spouse'
                            : isAr
                              ? 'زوجة / زوجات'
                              : 'Spouse(s)'}
                        </span>
                      </button>
                    </div>

                    {(treeState.ownerSpouses || []).length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {(treeState.ownerSpouses || []).map((sp, i) => (
                          <span
                            key={sp.id}
                            className="px-2.5 py-1 rounded-lg border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5"
                          >
                            <span>
                              {(treeState.ownerSpouses || []).length > 1 &&
                              treeState.ownerGender !== 'female' &&
                              isAr
                                ? `الزوجة ${formatDigits(i + 1, true)}: `
                                : ''}
                              {sp.name}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                commitTreeState(removeSpouseFromOwner(treeState, sp.id))
                              }
                              className="text-[var(--text-muted)] hover:text-[var(--status-alert)] cursor-pointer"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}

                    {ownerSpouseOpen && (
                      <div className="flex items-center gap-2 pt-1">
                        <input
                          type="text"
                          maxLength={60}
                          value={ownerSpouseDraft}
                          onChange={(e) => setOwnerSpouseDraft(e.target.value)}
                          placeholder={
                            treeState.ownerGender === 'female'
                              ? isAr
                                ? 'اسم الزوج...'
                                : 'Husband name...'
                              : isAr
                                ? 'اسم الزوجة (يمكن إضافة أكثر من زوجة)...'
                                : 'Wife name...'
                          }
                          className="flex-1 min-h-[36px] px-3 py-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs text-[var(--text-primary)]"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (!ownerSpouseDraft.trim()) return;
                            commitTreeState(
                              addSpouseToOwner(treeState, {
                                name: ownerSpouseDraft.trim(),
                                gender: treeState.ownerGender === 'female' ? 'male' : 'female',
                              })
                            );
                            setOwnerSpouseDraft('');
                          }}
                          className="min-h-[36px] px-3 py-1 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer"
                        >
                          {isAr ? 'إضافة' : 'Add'}
                        </button>
                      </div>
                    )}
                  </div>
                  {peers.map(renderMemberCard)}
                </div>
              </div>

              {children.length > 0 && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-amber-700 dark:text-amber-300">
                      <Baby className="w-4 h-4" />
                      <span>{copy.childrenRow}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate({ view: 'encyclopedia', slug: 'buds' })}
                      className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
                    >
                      {copy.openBudsBtn}
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {children.map(renderMemberCard)}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* SUB-TAB 3: ADD RELATIVE FORM */}
      {subTab === 'add' && (
        <form
          onSubmit={handleAddMember}
          className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-5"
        >
          <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)] flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-[var(--accent-secondary)]" />
            <span>{copy.addFormTitle}</span>
          </h3>

          {formFeedback && (
            <div className="rounded-xl border border-[var(--status-approved)]/40 bg-[var(--bg-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--status-approved)]">
              {formFeedback}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5 sm:col-span-2">
              <label
                htmlFor="ft-member-name"
                className="block text-xs font-semibold text-[var(--text-secondary)]"
              >
                {copy.nameLabel}
              </label>
              <input
                id="ft-member-name"
                type="text"
                required
                maxLength={60}
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder={copy.namePlaceholder}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <span className="block text-xs font-semibold text-[var(--text-secondary)]">
                {copy.relationLabel}
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {ALL_RELATIONS.map((rel) => {
                  const selected = newRelation === rel;
                  return (
                    <button
                      key={rel}
                      type="button"
                      onClick={() => {
                        setNewRelation(rel);
                        setNewGender(inferDefaultGenderForRelation(rel));
                      }}
                      className={`min-h-[40px] px-2.5 py-1.5 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                        selected
                          ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] dark:border-[var(--zahed-gold)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                      }`}
                    >
                      {RELATION_LABELS[rel][locale] || RELATION_LABELS[rel].en}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Gender Selector for precise Arabic kinship phrasing */}
            <div className="space-y-1.5 sm:col-span-2">
              <span className="block text-xs font-semibold text-[var(--text-secondary)]">
                {copy.genderLabel}
              </span>
              <div className="grid grid-cols-2 gap-2 max-w-xs">
                <button
                  type="button"
                  onClick={() => setNewGender('male')}
                  className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer ${
                    newGender === 'male'
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                  }`}
                >
                  {copy.maleLabel}
                </button>
                <button
                  type="button"
                  onClick={() => setNewGender('female')}
                  className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer ${
                    newGender === 'female'
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                  }`}
                >
                  {copy.femaleLabel}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="ft-birth-date"
                className="block text-xs font-semibold text-[var(--text-secondary)]"
              >
                {copy.birthDateLabel}
              </label>
              <input
                id="ft-birth-date"
                type="date"
                max={new Date().toISOString().slice(0, 10)}
                min="1920-01-01"
                value={newBirthDate}
                onChange={(e) => setNewBirthDate(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="ft-manual-age"
                className="block text-xs font-semibold text-[var(--text-secondary)]"
              >
                {copy.orManualAge}
              </label>
              <input
                id="ft-manual-age"
                type="number"
                min={1}
                max={115}
                value={newManualAge}
                onChange={(e) => setNewManualAge(e.target.value)}
                placeholder="8"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none tabular-nums"
              />
            </div>

            {/* Marital Status & Deceased (رحمه الله / رحمها الله) options on creation */}
            <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  {isAr ? 'الحالة الاجتماعية:' : 'Marital status:'}
                </span>
                <button
                  type="button"
                  onClick={() => setNewMaritalStatus('single')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                    newMaritalStatus === 'single'
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-hairline)]'
                  }`}
                >
                  {newGender === 'female' ? (isAr ? 'عزباء' : 'Single') : isAr ? 'أعزب' : 'Single'}
                </button>
                <button
                  type="button"
                  onClick={() => setNewMaritalStatus('married')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                    newMaritalStatus === 'married'
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-hairline)]'
                  }`}
                >
                  {newGender === 'female' ? (isAr ? 'متزوجة' : 'Married') : isAr ? 'متزوج' : 'Married'}
                </button>
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-secondary)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={newIsDeceased}
                  onChange={(e) => setNewIsDeceased(e.target.checked)}
                  className="w-4 h-4 accent-[var(--zahed-petrol)]"
                />
                <span>
                  {newGender === 'female'
                    ? isAr
                      ? 'متوفاة (رحمها الله)'
                      : 'Deceased (May Allah have mercy on her)'
                    : isAr
                      ? 'متوفى (رحمه الله)'
                      : 'Deceased (May Allah have mercy on him)'}
                </span>
              </label>
            </div>
          </div>

          {/* Live Age-Smart Tier Preview */}
          <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[var(--text-secondary)]">
                {copy.autoTierNotice}
              </span>
              <span className="font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                {draftAge !== null ? `${draftAge} ${copy.ageYears} · ` : ''}
                {tierLabel(draftTier)}
              </span>
            </div>

            {draftTier !== 'adult' && (
              <div className="space-y-2 pt-2 border-t border-[var(--border-hairline)]">
                <p className="text-xs font-semibold text-[var(--text-secondary)]">
                  {copy.selectSections}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {PARENT_TOGGLEABLE_SLUGS.map((slug) => {
                    const checked = customSlugs.includes(slug);
                    return (
                      <button
                        key={slug}
                        type="button"
                        onClick={() =>
                          setCustomSlugs((prev) =>
                            prev.includes(slug)
                              ? prev.filter((s) => s !== slug)
                              : [...prev, slug]
                          )
                        }
                        className={`min-h-[36px] px-2.5 py-1.5 rounded-lg border text-xs font-semibold text-start flex items-center gap-2 cursor-pointer ${
                          checked
                            ? 'border-[var(--zahed-petrol)] bg-[var(--zahed-petrol)]/10 text-[var(--zahed-petrol)] dark:border-[var(--zahed-gold)] dark:bg-[var(--zahed-gold)]/15 dark:text-[var(--zahed-gold)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                            checked
                              ? 'bg-[var(--zahed-petrol)] border-[var(--zahed-petrol)] text-white dark:bg-[var(--zahed-gold)] dark:border-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                              : 'border-[var(--border-strong)]'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" />}
                        </span>
                        <span className="leading-tight">{getEncTitle(slug)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto min-h-[46px] px-6 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer hover:opacity-90"
          >
            <UserPlus className="w-4 h-4" />
            <span>{copy.addMemberBtn}</span>
          </button>
        </form>
      )}

      {/* SUB-TAB 4: PRIVATE FAMILY GROUP CHAT */}
      {subTab === 'chat' && (
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-4">
          <div className="rounded-xl border border-[var(--status-approved)]/35 bg-[var(--bg-canvas)] px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[var(--status-approved)]">
            <ShieldCheck className="w-5 h-5 shrink-0" />
            <span>{copy.chatPrivateBanner}</span>
          </div>

          <div className="space-y-3 max-h-[380px] overflow-y-auto pe-1">
            {treeState.chatMessages.map((msg) => {
              const isCheer = msg.kind === 'cheer';
              const isMilestone = msg.kind === 'milestone';
              return (
                <div
                  key={msg.id}
                  className={`rounded-2xl p-3.5 space-y-1.5 border ${
                    isCheer
                      ? 'border-[var(--accent-gold)] bg-amber-500/10'
                      : isMilestone
                        ? 'border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[var(--text-primary)]">
                        {msg.senderName}
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded-md bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-secondary)]">
                        {msg.senderRelation}
                      </span>
                      {isCheer && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 dark:text-amber-300">
                          <Award className="w-3.5 h-3.5" />
                          {copy.cheerBadge}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-[var(--text-muted)] tabular-nums">
                      {new Date(msg.timestamp).toLocaleTimeString(
                        locale === 'ar' ? 'ar-EG' : locale,
                        { hour: '2-digit', minute: '2-digit' }
                      )}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                    {msg.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--border-hairline)]">
            {copy.presets.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => handleSendChat(preset)}
                className="min-h-[34px] px-3 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer text-start"
              >
                {preset}
              </button>
            ))}
          </div>

          <div className="space-y-2.5">
            {treeState.members.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-[var(--text-muted)]">
                  {copy.chatPostAs}
                </span>
                <select
                  value={chatSenderId}
                  onChange={(e) => setChatSenderId(e.target.value)}
                  className="min-h-[34px] px-2.5 py-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--text-primary)]"
                >
                  <option value="owner">
                    {treeState.ownerName} (
                    {OWNER_ROLE_LABELS[treeState.ownerRoleKey][locale] ||
                      OWNER_ROLE_LABELS[treeState.ownerRoleKey].en}
                    )
                  </option>
                  {treeState.members.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({getGenderedRelationLabel(m.relation, m.gender, locale)})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={chatText}
                onChange={(e) => setChatText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleSendChat();
                  }
                }}
                placeholder={copy.chatPlaceholder}
                className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => handleSendChat()}
                disabled={!chatText.trim()}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{copy.chatSend}</span>
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
