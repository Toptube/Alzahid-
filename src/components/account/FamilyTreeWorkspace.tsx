import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Baby,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Eye,
  GitBranch,
  Heart,
  MessageCircle,
  Send,
  ShieldCheck,
  Sliders,
  Star,
  Trash2,
  Tv,
  UserPlus,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ENCYCLOPEDIA_MAP } from '../../data/encyclopedias';
import type { AppLocale } from '../../i18n/languages';
import {
  activateChildMode,
  addFamilyMemberToState,
  appendFamilyChatMessage,
  buildFamilyInviteLink,
  getAccessTierForAge,
  getDefaultSlugsForTier,
  getMemberAge,
  getRelationGeneration,
  loadFamilyTreeState,
  OWNER_ROLE_LABELS,
  PARENT_TOGGLEABLE_SLUGS,
  readLocalKidsProgressSnapshot,
  RELATION_LABELS,
  removeFamilyMemberFromState,
  saveFamilyTreeState,
  sendChildCheerInState,
  updateMemberAllowedSlugs,
  type FamilyAccessTier,
  type FamilyRelation,
  type FamilyTreeMember,
  type FamilyTreeState,
} from '../../lib/familyTreeService';

interface FamilyUiCopy {
  title: string;
  subtitle: string;
  tabTree: string;
  tabAdd: string;
  tabChat: string;
  familyNameLabel: string;
  myRoleInInvites: string;
  relativesCount: string;
  kidsStarsSummary: string;
  watchedEpisodes: string;
  eldersRow: string;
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
      'أضف والديك وأبناءك وأقاربك، وأرسل لكل واحد رابط دعوة ذكي يفتح له القسم المناسب لعمره مع رسالة ترحيب دافئة باسمك.',
    tabTree: 'شجرة العائلة',
    tabAdd: 'إضافة قريب',
    tabChat: 'التواصل مع عائلتي',
    familyNameLabel: 'اسم شجرة العائلة',
    myRoleInInvites: 'صفتك في رسائل الترحيب',
    relativesCount: 'أفراد الشجرة',
    kidsStarsSummary: 'نجوم البراعم',
    watchedEpisodes: 'حلقات قصص الأنبياء',
    eldersRow: 'الوالدان والأجداد والأعمام',
    peersRow: 'جيلي — أنا والزوج/الزوجة والإخوة',
    childrenRow: 'الأبناء والبراعم (متابعة النجوم والصلاحيات)',
    selfBadge: 'أنت — مؤسّس الشجرة',
    emptyTreeTitle: 'ابدأ بناء شجرة عائلتك الآن',
    emptyTreeDesc:
      'أضف طفلك أو زوجك أو والديك لتصنع لكل فرد رابطاً خاصاً يرحب به بالاسم ويفتح له المحتوى المناسب لسنّه.',
    addFirstBtn: 'أضف أول قريب في الشجرة',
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
    relationLabel: 'صلة القرابة',
    birthDateLabel: 'تاريخ الميلاد (يحسب العمر تلقائياً)',
    orManualAge: 'أو اكتب العمر بالأرقام',
    autoTierNotice: 'سيتم توجيه هذا القريب تلقائياً عند فتح رابطه إلى:',
    selectSections: 'الأقسام المفتوحة له (يمكنك التعديل في أي وقت):',
    addMemberBtn: 'إضافة للشجرة وتوليد رابط الدعوة',
    memberAddedMsg: 'تمت الإضافة بنجاح! يمكنك الآن نسخ رابط الدعوة الذكي ومشاركته فوراً.',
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
      'Add parents, children, and relatives, and share an age-smart invite link that greets each relative warmly and opens the right sections for their age.',
    tabTree: 'Family Tree',
    tabAdd: 'Add Relative',
    tabChat: 'My Family Chat',
    familyNameLabel: 'Family Tree Title',
    myRoleInInvites: 'Your role in welcome invites',
    relativesCount: 'Family Members',
    kidsStarsSummary: 'Kids Stars',
    watchedEpisodes: 'Prophet Episodes',
    eldersRow: 'Parents, Grandparents & Elders',
    peersRow: 'My Generation — Self, Spouse & Siblings',
    childrenRow: 'Children & Young Buds (Stars & Access)',
    selfBadge: 'You — Family Host',
    emptyTreeTitle: 'Start Building Your Family Tree',
    emptyTreeDesc:
      'Add your children, spouse, or parents to generate personalized invite links tailored to every age.',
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
    relationLabel: 'Relationship',
    birthDateLabel: 'Date of Birth (auto-calculates age)',
    orManualAge: 'Or enter age directly',
    autoTierNotice: 'When opening their link, this relative will automatically enter:',
    selectSections: 'Enabled sections (customizable anytime):',
    addMemberBtn: 'Add to Tree & Generate Invite Link',
    memberAddedMsg: 'Added to your Family Tree! Copy their smart invite link to share right away.',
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
  fr: {
    title: 'Arbre Familial & Chat Privé',
    subtitle:
      'Ajoutez vos proches et partagez un lien adapté à chaque âge avec un accueil chaleureux.',
    tabTree: 'Arbre Familial',
    tabAdd: 'Ajouter un proche',
    tabChat: 'Chat Familial',
    familyNameLabel: "Nom de l'arbre familial",
    myRoleInInvites: 'Votre rôle dans les invitations',
    relativesCount: 'Membres',
    kidsStarsSummary: 'Étoiles Enfants',
    watchedEpisodes: 'Épisodes vus',
    eldersRow: 'Parents & Grands-parents',
    peersRow: 'Ma génération — Moi, Conjoint(e) & Fratrie',
    childrenRow: 'Enfants (Étoiles & Accès)',
    selfBadge: 'Vous — Hôte familial',
    emptyTreeTitle: 'Créez votre Arbre Familial',
    emptyTreeDesc:
      'Ajoutez vos enfants ou proches pour créer des liens personnalisés selon chaque âge.',
    addFirstBtn: 'Ajouter le premier proche',
    copyInvite: 'Copier le lien intelligent',
    inviteCopied: 'Lien copié !',
    sendCheer: 'Encourager',
    cheeredToast: 'Message d’encouragement envoyé dans le chat familial !',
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
    birthDateLabel: 'Date de naissance (calcul auto)',
    orManualAge: 'Ou saisir l’âge',
    autoTierNotice: 'Ce proche ouvrira automatiquement :',
    selectSections: 'Sections ouvertes :',
    addMemberBtn: 'Ajouter et créer le lien',
    memberAddedMsg: 'Ajouté ! Copiez maintenant le lien d’invitation.',
    chatPrivateBanner: 'Chat 100 % privé — totalement séparé de la communauté publique.',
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
    title: 'Familiestamboom & Privé Familiechat',
    subtitle:
      'Voeg familieleden toe en deel slimme uitnodigingslinks afgestemd op elke leeftijd.',
    tabTree: 'Stamboom',
    tabAdd: 'Familielid toevoegen',
    tabChat: 'Mijn Familiechat',
    familyNameLabel: 'Naam van de stamboom',
    myRoleInInvites: 'Jouw rol in uitnodigingen',
    relativesCount: 'Familieleden',
    kidsStarsSummary: 'Kindersterren',
    watchedEpisodes: 'Bekeken afleveringen',
    eldersRow: 'Ouders & Grootouders',
    peersRow: 'Mijn generatie — Zelf, Partner & Broers/Zussen',
    childrenRow: 'Kinderen (Sterren & Toegang)',
    selfBadge: 'Jij — Beheerder',
    emptyTreeTitle: 'Bouw je Familiestamboom',
    emptyTreeDesc:
      'Voeg je kinderen of familie toe om persoonlijke links per leeftijd te maken.',
    addFirstBtn: 'Eerste familielid toevoegen',
    copyInvite: 'Slimme link kopiëren',
    inviteCopied: 'Link gekopieerd!',
    sendCheer: 'Aanmoedigen',
    cheeredToast: 'Aanmoediging geplaatst in de familiechat!',
    customizeSections: 'Toegestane onderdelen',
    previewView: 'Weergave bekijken',
    tierKids: 'Kinderwereld (≤ 12 jaar)',
    tierYouth: 'Jongerenpad (13–22 jaar)',
    tierAdult: 'Volledige toegang',
    ageYears: 'jr',
    ageNotSet: 'Leeftijd onbekend',
    addFormTitle: 'Nieuw familielid toevoegen',
    nameLabel: 'Naam',
    namePlaceholder: 'bijv. Omar, Maryam...',
    relationLabel: 'Relatie',
    birthDateLabel: 'Geboortedatum (automatisch)',
    orManualAge: 'Of vul leeftijd in',
    autoTierNotice: 'Dit familielid opent automatisch:',
    selectSections: 'Ingeschakelde secties:',
    addMemberBtn: 'Toevoegen & link maken',
    memberAddedMsg: 'Toegevoegd! Kopieer nu de uitnodigingslink.',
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
    title: 'Familienstammbaum & Privater Familienchat',
    subtitle:
      'Füge Verwandte hinzu und teile altersgerechte Einladungslinks mit persönlicher Begrüßung.',
    tabTree: 'Stammbaum',
    tabAdd: 'Verwandte hinzufügen',
    tabChat: 'Familienchat',
    familyNameLabel: 'Name des Stammbaums',
    myRoleInInvites: 'Deine Rolle in Einladungen',
    relativesCount: 'Mitglieder',
    kidsStarsSummary: 'Kindersterne',
    watchedEpisodes: 'Gesehene Folgen',
    eldersRow: 'Eltern & Großeltern',
    peersRow: 'Meine Generation — Ich, Partner & Geschwister',
    childrenRow: 'Kinder (Sterne & Freigaben)',
    selfBadge: 'Du — Gastgeber',
    emptyTreeTitle: 'Erstelle deinen Stammbaum',
    emptyTreeDesc:
      'Füge Kinder oder Verwandte hinzu, um persönliche Links für jedes Alter zu erstellen.',
    addFirstBtn: 'Erstes Mitglied hinzufügen',
    copyInvite: 'Einladungslink kopieren',
    inviteCopied: 'Link kopiert!',
    sendCheer: 'Loben',
    cheeredToast: 'Ermutigung im privaten Familienchat gesendet!',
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
    birthDateLabel: 'Geburtsdatum (berechnet Alter)',
    orManualAge: 'Oder Alter eingeben',
    autoTierNotice: 'Dieser Link öffnet automatisch:',
    selectSections: 'Freigegebene Bereiche:',
    addMemberBtn: 'Hinzufügen & Link erstellen',
    memberAddedMsg: 'Hinzugefügt! Kopiere jetzt den Einladungslink.',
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
    title: 'Aile Ağacı ve Özel Aile Sohbeti',
    subtitle:
      'Aile bireylerini ekleyin, her yaşa uygun sıcak karşılama içeren akıllı davet bağlantıları paylaşın.',
    tabTree: 'Aile Ağacı',
    tabAdd: 'Akraba Ekle',
    tabChat: 'Ailemle Sohbet',
    familyNameLabel: 'Aile Ağacı Adı',
    myRoleInInvites: 'Davetlerdeki unvanınız',
    relativesCount: 'Aile Üyeleri',
    kidsStarsSummary: 'Çocuk Yıldızları',
    watchedEpisodes: 'İzlenen Bölümler',
    eldersRow: 'Anne, Baba ve Büyükler',
    peersRow: 'Kuşağım — Ben, Eş ve Kardeşler',
    childrenRow: 'Çocuklar (Yıldızlar ve İzinler)',
    selfBadge: 'Siz — Aile Yöneticisi',
    emptyTreeTitle: 'Aile Ağacınızı Oluşturun',
    emptyTreeDesc:
      'Çocuklarınızı ve yakınlarınızı ekleyerek her yaşa özel davet bağlantısı oluşturun.',
    addFirstBtn: 'İlk Aile Üyesini Ekle',
    copyInvite: 'Akıllı Davet Bağlantısını Kopyala',
    inviteCopied: 'Kopyalandı!',
    sendCheer: 'Tebrik Gönder',
    cheeredToast: 'Aile sohbetine sıcak bir tebrik gönderildi!',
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
    birthDateLabel: 'Doğum Tarihi (yaşı hesaplar)',
    orManualAge: 'Veya yaşı yazın',
    autoTierNotice: 'Bağlantı açıldığında otomatik yönlendirme:',
    selectSections: 'Açık bölümler:',
    addMemberBtn: 'Ağaca Ekle ve Bağlantı Üret',
    memberAddedMsg: 'Eklendi! Şimdi davet bağlantısını kopyalayıp paylaşabilirsiniz.',
    chatPrivateBanner: 'Sadece ailenize %100 özel — genel topluluktan tamamen ayrıdır.',
    chatPlaceholder: 'Ailenize sıcak bir mesaj veya günlük Kur’an hatırlatması yazın...',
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
      'Tambahkan keluarga dan bagikan tautan undangan ramah usia dengan sapaan hangat atas nama Anda.',
    tabTree: 'Pohon Keluarga',
    tabAdd: 'Tambah Kerabat',
    tabChat: 'Obrolan Keluarga',
    familyNameLabel: 'Nama Pohon Keluarga',
    myRoleInInvites: 'Panggilan Anda di undangan',
    relativesCount: 'Anggota',
    kidsStarsSummary: 'Bintang Anak',
    watchedEpisodes: 'Episode Ditonton',
    eldersRow: 'Orang Tua & Kakek-Nenek',
    peersRow: 'Generasiku — Saya, Pasangan & Saudara',
    childrenRow: 'Anak-Anak (Bintang & Akses)',
    selfBadge: 'Anda — Pengelola',
    emptyTreeTitle: 'Mulai Pohon Keluarga Anda',
    emptyTreeDesc:
      'Tambahkan anak atau kerabat untuk membuat tautan undangan sesuai usia.',
    addFirstBtn: 'Tambah Kerabat Pertama',
    copyInvite: 'Salin Tautan Undangan',
    inviteCopied: 'Tautan Disalin!',
    sendCheer: 'Kirim Semangat',
    cheeredToast: 'Pesan penyemangat terkirim ke obrolan keluarga!',
    customizeSections: 'Atur Bagian yang Diizinkan',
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
    birthDateLabel: 'Tanggal Lahir (hitung otomatis)',
    orManualAge: 'Atau tulis usia',
    autoTierNotice: 'Tautan ini akan otomatis membuka:',
    selectSections: 'Bagian yang diaktifkan:',
    addMemberBtn: 'Tambahkan & Buat Tautan',
    memberAddedMsg: 'Berhasil ditambahkan! Salin tautan undangan untuk dibagikan.',
    chatPrivateBanner: '100% pribadi untuk keluarga Anda — terpisah dari komunitas umum.',
    chatPlaceholder: 'Tulis pesan hangat atau pengingat tilawah untuk keluarga...',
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
      'Aggiungi genitori, figli e parenti e condividi un link intelligente adatto a ogni età.',
    tabTree: 'Albero Familiare',
    tabAdd: 'Aggiungi Parente',
    tabChat: 'Chat Familiare',
    familyNameLabel: "Nome dell'albero",
    myRoleInInvites: 'Il tuo ruolo negli inviti',
    relativesCount: 'Membri',
    kidsStarsSummary: 'Stelle Bambini',
    watchedEpisodes: 'Episodi visti',
    eldersRow: 'Genitori e Nonni',
    peersRow: 'La mia generazione — Io, Coniuge e Fratelli',
    childrenRow: 'Figli (Stelle e Permessi)',
    selfBadge: 'Tu — Gestore',
    emptyTreeTitle: 'Costruisci il tuo Albero Familiare',
    emptyTreeDesc:
      'Aggiungi figli o parenti per creare link personalizzati per ogni fascia di età.',
    addFirstBtn: 'Aggiungi il primo parente',
    copyInvite: 'Copia link intelligente',
    inviteCopied: 'Link copiato!',
    sendCheer: 'Incoraggia',
    cheeredToast: 'Messaggio di incoraggiamento inviato alla chat familiare!',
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
    birthDateLabel: 'Data di nascita (calcolo auto)',
    orManualAge: "Oppure inserisci l'età",
    autoTierNotice: 'Aprendo il link, entrerà automaticamente in:',
    selectSections: 'Sezioni abilitate:',
    addMemberBtn: 'Aggiungi e genera link',
    memberAddedMsg: 'Aggiunto! Ora copia il link di invito per condividerlo.',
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

const ALL_RELATIONS: FamilyRelation[] = [
  'son',
  'daughter',
  'spouse',
  'father',
  'mother',
  'brother',
  'sister',
  'grandfather',
  'grandmother',
  'uncle',
  'aunt',
];

const OWNER_ROLE_KEYS: FamilyTreeState['ownerRoleKey'][] = [
  'dad',
  'mom',
  'brother',
  'sister',
  'grandpa',
  'grandma',
  'relative',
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

  const [subTab, setSubTab] = useState<'tree' | 'add' | 'chat'>('tree');
  const [treeState, setTreeState] = useState<FamilyTreeState>(() =>
    loadFamilyTreeState(defaultOwnerName, locale)
  );
  const [kidsProgress, setKidsProgress] = useState(() => readLocalKidsProgressSnapshot());

  // Add relative form
  const [newName, setNewName] = useState('');
  const [newRelation, setNewRelation] = useState<FamilyRelation>('son');
  const [newBirthDate, setNewBirthDate] = useState('');
  const [newManualAge, setNewManualAge] = useState('');
  const [customSlugs, setCustomSlugs] = useState<string[]>(() =>
    getDefaultSlugsForTier('kids')
  );
  const [formFeedback, setFormFeedback] = useState<string | null>(null);

  // Tree interactive state
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedControlsId, setExpandedControlsId] = useState<string | null>(null);
  const [confirmRemoveId, setConfirmRemoveId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Private Family Chat state
  const [chatText, setChatText] = useState('');
  const [chatSenderId, setChatSenderId] = useState<string>('owner');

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

  // Sync default slugs when draft tier shifts
  useEffect(() => {
    setCustomSlugs(getDefaultSlugsForTier(draftTier));
  }, [draftTier]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg((prev) => (prev === msg ? null : prev)), 3200);
  };

  const handleCopyInvite = async (member: FamilyTreeMember) => {
    const url = buildFamilyInviteLink(treeState, member);
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Fallback hidden textarea copy
      const ta = document.createElement('textarea');
      ta.value = url;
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
    setCopiedId(member.id);
    window.setTimeout(() => setCopiedId((prev) => (prev === member.id ? null : prev)), 2500);
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const parsedManual = newManualAge.trim() ? Number(newManualAge) : undefined;
    const { state: next } = addFamilyMemberToState(treeState, {
      name: newName.trim(),
      relation: newRelation,
      birthDate: newBirthDate || undefined,
      manualAge: Number.isFinite(parsedManual) ? parsedManual : undefined,
      customAllowedSlugs: draftTier === 'adult' ? undefined : customSlugs,
    });
    setTreeState(next);
    setNewName('');
    setNewBirthDate('');
    setNewManualAge('');
    setFormFeedback(copy.memberAddedMsg);
    setSubTab('tree');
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
    const roleLbl = OWNER_ROLE_LABELS[treeState.ownerRoleKey][locale] || OWNER_ROLE_LABELS[treeState.ownerRoleKey].en;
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
        senderRelation = RELATION_LABELS[found.relation][locale] || RELATION_LABELS[found.relation].en;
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

  const elders = useMemo(
    () => treeState.members.filter((m) => getRelationGeneration(m.relation) === 'elders'),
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
    const relLabel = RELATION_LABELS[member.relation][locale] || RELATION_LABELS[member.relation].en;
    const isChildCard = tier === 'kids' || member.relation === 'son' || member.relation === 'daughter';
    const controlsOpen = expandedControlsId === member.id;
    const isCopied = copiedId === member.id;

    return (
      <article
        key={member.id}
        className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-3 shadow-xs transition-colors hover:border-[var(--accent-gold-line)]"
      >
        <div className="flex items-start justify-between gap-2.5">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-11 h-11 rounded-full flex items-center justify-center font-editorial text-lg font-bold shrink-0 border ${
                tier === 'kids'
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
                <h4 className="font-bold text-sm sm:text-base text-[var(--text-primary)] truncate">
                  {member.name}
                </h4>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-secondary)]">
                  {relLabel}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-[var(--text-muted)]">
                <span className="tabular-nums font-medium">
                  {age !== null ? `${age} ${copy.ageYears}` : copy.ageNotSet}
                </span>
                <span aria-hidden="true">·</span>
                <span
                  className={`font-semibold ${
                    tier === 'kids'
                      ? 'text-amber-700 dark:text-amber-300'
                      : tier === 'youth'
                        ? 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                        : 'text-[var(--status-approved)]'
                  }`}
                >
                  {tierLabel(tier)}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              if (confirmRemoveId === member.id) {
                setTreeState(removeFamilyMemberFromState(treeState, member.id));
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

        {/* Live Kids Stars & Prophet Videos Progress for Children */}
        {isChildCard && (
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
                <span className="inline-flex items-center gap-1 font-semibold text-rose-600 dark:text-rose-400 tabular-nums">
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

        {/* Action buttons: Copy Smart Invite Link + Preview + Parent Controls */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => handleCopyInvite(member)}
            className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              isCopied
                ? 'bg-[var(--status-approved)] text-white'
                : 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] hover:opacity-90'
            }`}
          >
            {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{isCopied ? copy.inviteCopied : copy.copyInvite}</span>
          </button>

          {tier !== 'adult' && (
            <>
              <button
                type="button"
                onClick={() =>
                  setExpandedControlsId(controlsOpen ? null : member.id)
                }
                className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Sliders className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                <span>{copy.customizeSections}</span>
                {controlsOpen ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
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
                    <span className="truncate">{getEncTitle(slug)}</span>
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
      <section className="zahed-geo-surface rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5">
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
                {treeState.members.length} {copy.relativesCount}
              </span>
            </div>
            <button
              type="button"
              onClick={() => navigate({ view: 'encyclopedia', slug: 'buds' })}
              className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-xs font-bold text-amber-700 dark:text-amber-300 inline-flex items-center gap-1.5 cursor-pointer hover:border-[var(--zahed-gold)] tabular-nums"
            >
              <Star className="w-4 h-4 fill-current" />
              <span>
                {kidsProgress.totalStars} {copy.kidsStarsSummary}
              </span>
            </button>
          </div>
        </div>

        {/* Editable Family Title & Inviter Role Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[var(--border-hairline)]">
          <div className="space-y-1">
            <label
              htmlFor="zahed-family-title"
              className="block text-[11px] font-semibold text-[var(--text-muted)]"
            >
              {copy.familyNameLabel}
            </label>
            <input
              id="zahed-family-title"
              type="text"
              maxLength={80}
              value={treeState.familyTitle}
              onChange={(e) =>
                setTreeState(
                  saveFamilyTreeState({ ...treeState, familyTitle: e.target.value })
                )
              }
              className="w-full min-h-[40px] px-3 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm font-semibold text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="zahed-owner-role"
              className="block text-[11px] font-semibold text-[var(--text-muted)]"
            >
              {copy.myRoleInInvites}
            </label>
            <select
              id="zahed-owner-role"
              value={treeState.ownerRoleKey}
              onChange={(e) =>
                setTreeState(
                  saveFamilyTreeState({
                    ...treeState,
                    ownerRoleKey: e.target.value as FamilyTreeState['ownerRoleKey'],
                  })
                )
              }
              className="w-full min-h-[40px] px-3 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm font-semibold text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
            >
              {OWNER_ROLE_KEYS.map((rk) => (
                <option key={rk} value={rk}>
                  {OWNER_ROLE_LABELS[rk][locale] || OWNER_ROLE_LABELS[rk].en}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Sub-tabs */}
        <div
          role="tablist"
          className="grid grid-cols-3 gap-1.5 p-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'tree'}
            onClick={() => setSubTab('tree')}
            className={`min-h-[42px] px-2 py-2 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              subTab === 'tree'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <GitBranch className="w-4 h-4 shrink-0" />
            <span className="truncate">{copy.tabTree}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'add'}
            onClick={() => {
              setSubTab('add');
              setFormFeedback(null);
            }}
            className={`min-h-[42px] px-2 py-2 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              subTab === 'add'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <UserPlus className="w-4 h-4 shrink-0" />
            <span className="truncate">{copy.tabAdd}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'chat'}
            onClick={() => setSubTab('chat')}
            className={`min-h-[42px] px-2 py-2 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              subTab === 'chat'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span className="truncate">{copy.tabChat}</span>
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

      {/* SUB-TAB 1: INTERACTIVE VISUAL FAMILY TREE */}
      {subTab === 'tree' && (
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
              {/* Generation 1: Elders */}
              {elders.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-muted)]">
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-gold)]" />
                    <span>{copy.eldersRow}</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {elders.map(renderMemberCard)}
                  </div>
                  <div className="flex justify-center" aria-hidden="true">
                    <div className="w-0.5 h-6 bg-[var(--accent-gold-line)]" />
                  </div>
                </div>
              )}

              {/* Generation 2: Self Root + Spouse & Siblings */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-muted)]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)]" />
                  <span>{copy.peersRow}</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {/* Root Self Card */}
                  <div className="rounded-2xl border-2 border-[var(--zahed-petrol)] dark:border-[var(--zahed-gold)] bg-[var(--zahed-petrol)]/5 dark:bg-[var(--zahed-gold)]/10 p-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-12 rounded-full bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] flex items-center justify-center font-editorial text-xl font-bold shrink-0">
                        {treeState.ownerName.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-editorial text-lg font-bold text-[var(--text-primary)] truncate">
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
                      onClick={() => setSubTab('add')}
                      className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>{copy.tabAdd}</span>
                    </button>
                  </div>

                  {peers.map(renderMemberCard)}
                </div>
              </div>

              {/* Generation 3: Children & Young Buds */}
              {children.length > 0 && (
                <div className="space-y-3">
                  <div className="flex justify-center" aria-hidden="true">
                    <div className="w-0.5 h-6 bg-[var(--accent-gold-line)]" />
                  </div>
                  <div className="flex items-center justify-between gap-2">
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

      {/* SUB-TAB 2: ADD RELATIVE FORM */}
      {subTab === 'add' && (
        <form
          onSubmit={handleAddMember}
          className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5"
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
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {ALL_RELATIONS.map((rel) => {
                  const selected = newRelation === rel;
                  return (
                    <button
                      key={rel}
                      type="button"
                      onClick={() => setNewRelation(rel)}
                      className={`min-h-[38px] px-2.5 py-1.5 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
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
                        <span className="truncate">{getEncTitle(slug)}</span>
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

      {/* SUB-TAB 3: PRIVATE FAMILY GROUP CHAT («التواصل مع عائلتي») */}
      {subTab === 'chat' && (
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-4">
          <div className="rounded-xl border border-[var(--status-approved)]/35 bg-[var(--bg-canvas)] px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[var(--status-approved)]">
            <ShieldCheck className="w-5 h-5 shrink-0" />
            <span>{copy.chatPrivateBanner}</span>
          </div>

          {/* Messages Stream */}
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

          {/* Quick Encouraging Presets */}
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

          {/* Compose Bar */}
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
                      {m.name} ({RELATION_LABELS[m.relation][locale] || RELATION_LABELS[m.relation].en})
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
