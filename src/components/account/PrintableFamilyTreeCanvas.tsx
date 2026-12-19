import React, { useMemo, useRef, useState } from 'react';
import { Check, Download, Edit3, Printer, Share2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import {
  getGenderedRelationLabel,
  getMemberAge,
  OWNER_ROLE_LABELS,
  type FamilyTreeMember,
  type FamilyTreeState,
} from '../../lib/familyTreeService';

interface PrintableFamilyTreeCanvasProps {
  state: FamilyTreeState;
  onUpdateMeta: (patch: Partial<Pick<FamilyTreeState, 'familyTitle' | 'treeDedication' | 'ownerName'>>) => void;
}

interface TreeNodeView {
  id: string;
  name: string;
  sub: string;
}

const CANVAS_COPY: Record<
  AppLocale,
  {
    editBeforePrint: string;
    hideEditor: string;
    downloadPng: string;
    downloading: string;
    printTree: string;
    treeTitleLabel: string;
    dedicationLabel: string;
    showDetails: string;
    rootsLegend: string;
    trunkLegend: string;
    leavesLegend: string;
    placeholderGrandparents: string;
    placeholderChildren: string;
  }
> = {
  ar: {
    editBeforePrint: 'تعديل قبل الطباعة',
    hideEditor: 'إخفاء التعديل',
    downloadPng: 'حفظ صورة عالية الدقة (PNG)',
    downloading: 'جاري تجهيز الصورة...',
    printTree: 'طباعة الشجرة',
    treeTitleLabel: 'عنوان شجرة العائلة (يظهر أعلى اللوحة)',
    dedicationLabel: 'دعاء أو عبارة إهداء أسفل العنوان',
    showDetails: 'إظهار صلة القرابة داخل الأوراق والفروع',
    rootsLegend: 'الجذور الذهبية: الأجداد والوالدان',
    trunkLegend: 'الجذع والفروع: جيلي والإخوة والزوجات',
    leavesLegend: 'الأوراق الخضراء المنوّرة بالذهب: أبنائي وأبناء الإخوة والأحفاد',
    placeholderGrandparents: 'أضف الجدّ والجدّة ليظهروا في الجذور الذهبية',
    placeholderChildren: 'أضف أبناءك لتزهر أسماؤهم في أوراق الشجرة',
  },
  en: {
    editBeforePrint: 'Edit Before Print',
    hideEditor: 'Hide Editor',
    downloadPng: 'Download Print PNG (HD)',
    downloading: 'Preparing HD Image...',
    printTree: 'Print Tree',
    treeTitleLabel: 'Family Tree Title (Top Banner)',
    dedicationLabel: 'Blessing or Dedication Subtitle',
    showDetails: 'Show relationship labels on leaves & branches',
    rootsLegend: 'Golden Roots: Grandparents & Parents',
    trunkLegend: 'Walnut Trunk & Limbs: Self, Spouse & Siblings',
    leavesLegend: 'Emerald & Gold Leaves: Children, Nephews & Grandchildren',
    placeholderGrandparents: 'Add Grandparents to illuminate the golden roots',
    placeholderChildren: 'Add Children to bloom inside the golden-emerald leaves',
  },
  es: {
    editBeforePrint: 'Editar antes de imprimir',
    hideEditor: 'Ocultar editor',
    downloadPng: 'Descargar PNG (HD)',
    downloading: 'Preparando imagen HD...',
    printTree: 'Imprimir árbol',
    treeTitleLabel: 'Título del Árbol Familiar',
    dedicationLabel: 'Dedicatoria o súplica',
    showDetails: 'Mostrar parentesco en hojas y ramas',
    rootsLegend: 'Raíces doradas: Abuelos y Padres',
    trunkLegend: 'Tronco y ramas: Yo, Cónyuge y Hermanos',
    leavesLegend: 'Hojas esmeralda y oro: Hijos, Sobrinos y Nietos',
    placeholderGrandparents: 'Añade a los abuelos para iluminar las raíces doradas',
    placeholderChildren: 'Añade a tus hijos para que florezcan en las hojas',
  },
  fr: {
    editBeforePrint: 'Modifier avant impression',
    hideEditor: 'Masquer',
    downloadPng: 'Télécharger PNG (HD)',
    downloading: 'Préparation...',
    printTree: 'Imprimer l’arbre',
    treeTitleLabel: 'Titre de l’arbre familial',
    dedicationLabel: 'Dédicace ou invocation',
    showDetails: 'Afficher les liens sur les feuilles',
    rootsLegend: 'Racines d’or : Grands-parents & Parents',
    trunkLegend: 'Tronc & Branches : Moi, Conjoint(e) & Fratrie',
    leavesLegend: 'Feuilles émeraude & or : Enfants & Petits-enfants',
    placeholderGrandparents: 'Ajoutez vos grands-parents dans les racines d’or',
    placeholderChildren: 'Ajoutez vos enfants dans les feuilles',
  },
  nl: {
    editBeforePrint: 'Bewerken voor afdruk',
    hideEditor: 'Verbergen',
    downloadPng: 'Download HD PNG',
    downloading: 'Bezig...',
    printTree: 'Stamboom afdrukken',
    treeTitleLabel: 'Titel van de stamboom',
    dedicationLabel: 'Wens of opdracht',
    showDetails: 'Toon relaties op bladeren en takken',
    rootsLegend: 'Gouden wortels: Grootouders & Ouders',
    trunkLegend: 'Stam & Takken: Zelf, Partner & Broers/Zussen',
    leavesLegend: 'Smaragd & Goud bladeren: Kinderen & Kleinkinderen',
    placeholderGrandparents: 'Voeg grootouders toe aan de gouden wortels',
    placeholderChildren: 'Voeg kinderen toe aan de bladeren',
  },
  de: {
    editBeforePrint: 'Vor Druck bearbeiten',
    hideEditor: 'Ausblenden',
    downloadPng: 'HD-PNG speichern',
    downloading: 'Wird erstellt...',
    printTree: 'Stammbaum drucken',
    treeTitleLabel: 'Titel des Stammbaums',
    dedicationLabel: 'Segenswunsch oder Widmung',
    showDetails: 'Verwandtschaft auf Blättern anzeigen',
    rootsLegend: 'Goldene Wurzeln: Großeltern & Eltern',
    trunkLegend: 'Stamm & Äste: Ich, Partner & Geschwister',
    leavesLegend: 'Smaragd-Gold-Blätter: Kinder & Enkel',
    placeholderGrandparents: 'Großeltern hinzufügen für die goldenen Wurzeln',
    placeholderChildren: 'Kinder hinzufügen für die goldenen Blätter',
  },
  tr: {
    editBeforePrint: 'Yazdırmadan Düzenle',
    hideEditor: 'Gizle',
    downloadPng: 'Yüksek Kalite PNG İndir',
    downloading: 'Hazırlanıyor...',
    printTree: 'Ağacı Yazdır',
    treeTitleLabel: 'Aile Ağacı Başlığı',
    dedicationLabel: 'Dua veya İthaf',
    showDetails: 'Yapraklarda yakınlık derecesini göster',
    rootsLegend: 'Altın Kökler: Büyükler ve Anne-Baba',
    trunkLegend: 'Gövde ve Dallar: Ben, Eş ve Kardeşler',
    leavesLegend: 'Zümrüt-Altın Yapraklar: Çocuklar ve Torunlar',
    placeholderGrandparents: 'Altın kökler için büyüklerinizi ekleyin',
    placeholderChildren: 'Yapraklarda açması için çocuklarınızı ekleyin',
  },
  id: {
    editBeforePrint: 'Ubah Sebelum Cetak',
    hideEditor: 'Tutup',
    downloadPng: 'Unduh PNG (HD)',
    downloading: 'Menyiapkan...',
    printTree: 'Cetak Pohon',
    treeTitleLabel: 'Judul Pohon Keluarga',
    dedicationLabel: 'Doa atau Kutipan',
    showDetails: 'Tampilkan hubungan di daun & cabang',
    rootsLegend: 'Akar Emas: Kakek-Nenek & Orang Tua',
    trunkLegend: 'Batang & Dahan: Saya, Pasangan & Saudara',
    leavesLegend: 'Daun Zamrud & Emas: Anak & Cucu',
    placeholderGrandparents: 'Tambahkan Kakek-Nenek untuk akar emas',
    placeholderChildren: 'Tambahkan anak-anak untuk daun emas',
  },
  it: {
    editBeforePrint: 'Modifica prima di stampare',
    hideEditor: 'Nascondi',
    downloadPng: 'Scarica PNG (HD)',
    downloading: 'Preparazione...',
    printTree: 'Stampa Albero',
    treeTitleLabel: 'Titolo dell’Albero Familiare',
    dedicationLabel: 'Dedica o benedizione',
    showDetails: 'Mostra grado di parentela sulle foglie',
    rootsLegend: 'Radici d’oro: Nonni e Genitori',
    trunkLegend: 'Tronco e Rami: Io, Coniuge e Fratelli',
    leavesLegend: 'Foglie smeraldo e oro: Figli e Nipoti',
    placeholderGrandparents: 'Aggiungi i nonni alle radici d’oro',
    placeholderChildren: 'Aggiungi i figli per far fiorire le foglie',
  },
};

function fitFontSize(text: string, maxPx: number, minPx: number, thresholdLen = 10): number {
  const len = text.trim().length;
  if (len <= thresholdLen) return maxPx;
  const scaled = maxPx - (len - thresholdLen) * 1.15;
  return Math.max(minPx, Math.min(maxPx, Math.round(scaled)));
}

function trimToLeafSafe(text: string, maxChars = 18): string {
  const clean = text.trim();
  if (clean.length <= maxChars) return clean;
  return `${clean.slice(0, maxChars - 1)}…`;
}

export const PrintableFamilyTreeCanvas: React.FC<PrintableFamilyTreeCanvasProps> = ({
  state,
  onUpdateMeta,
}) => {
  const { locale } = useApp();
  const copy = CANVAS_COPY[locale] || CANVAS_COPY.en;
  const svgRef = useRef<SVGSVGElement | null>(null);

  const [showEditor, setShowEditor] = useState(false);
  const [showDetails, setShowDetails] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  // Organize family members naturally across the 4 anatomical zones of the Heritage Tree
  const treeLayers = useMemo(() => {
    const toNode = (m: FamilyTreeMember): TreeNodeView => {
      const rel = getGenderedRelationLabel(m.relation, m.gender, locale);
      const age = getMemberAge(m);
      const deceasedSuffix = m.isDeceased
        ? locale === 'ar'
          ? m.gender === 'female'
            ? ' · رحمها الله'
            : ' · رحمه الله'
          : ' · (RIP)'
        : '';
      return {
        id: m.id,
        name: m.name,
        sub: `${age !== null ? `${rel} · ${age}` : rel}${deceasedSuffix}`,
      };
    };

    const grandparents = state.members
      .filter((m) => m.relation === 'grandfather' || m.relation === 'grandmother')
      .map(toNode);

    const parents = state.members
      .filter(
        (m) =>
          m.relation === 'father' ||
          m.relation === 'mother' ||
          m.relation === 'uncle' ||
          m.relation === 'aunt'
      )
      .map(toNode);

    const ownerNode: TreeNodeView = {
      id: 'owner-self',
      name: state.ownerName,
      sub: OWNER_ROLE_LABELS[state.ownerRoleKey][locale] || OWNER_ROLE_LABELS[state.ownerRoleKey].en,
    };

    const ownerSpousesNodes: TreeNodeView[] = (state.ownerSpouses || []).map((sp) => ({
      id: sp.id,
      name: sp.name,
      sub:
        locale === 'ar'
          ? sp.gender === 'male'
            ? 'زوجي'
            : 'زوجتي'
          : 'Spouse',
    }));

    const spouses = [
      ...ownerSpousesNodes,
      ...state.members.filter((m) => m.relation === 'spouse').map(toNode),
    ];

    const siblings = state.members
      .filter((m) => m.relation === 'brother' || m.relation === 'sister' || m.relation === 'sibling_spouse')
      .map(toNode);

    const ownChildren = state.members
      .filter((m) => m.relation === 'son' || m.relation === 'daughter' || m.relation === 'grandchild')
      .map(toNode);

    // Include nested sub-children created inside any sibling/son/daughter card!
    const nestedSubChildren: TreeNodeView[] = [];
    for (const m of state.members) {
      for (const ch of m.subChildren || []) {
        nestedSubChildren.push({
          id: ch.id,
          name: ch.name,
          sub:
            locale === 'ar'
              ? `${ch.gender === 'female' ? 'ابنة' : 'ابن'} ${m.name}`
              : `${m.name}'s ${ch.gender === 'female' ? 'daughter' : 'son'}`,
        });
      }
    }

    const extendedChildren = [
      ...state.members.filter((m) => m.relation === 'nephew_niece').map(toNode),
      ...nestedSubChildren,
    ];

    // If user is a child/grandchild and didn't add grandparents separately, parents anchor the golden roots cleanly
    const rootNodes = grandparents.length > 0 ? grandparents : parents.slice(0, 4);
    const trunkParentNodes = grandparents.length > 0 ? parents : parents.slice(4);

    return {
      rootNodes: rootNodes.slice(0, 6),
      trunkParentNodes: trunkParentNodes.slice(0, 4),
      primaryLimbNodes: [ownerNode, ...spouses].slice(0, 4),
      siblingLimbNodes: siblings.slice(0, 4),
      ownChildren: ownChildren.slice(0, 12),
      extendedChildren: extendedChildren.slice(0, 8),
    };
  }, [state, locale]);

  // Compute graceful leaf coordinates inside the canopy so every leaf stays well-spaced & zero text overflows
  const leafPlacements = useMemo(() => {
    const allLeaves: Array<TreeNodeView & { x: number; y: number; tilt: number; variant: 'own' | 'ext' }> = [];

    // Pre-designed organic crown positions (12 primary canopy spots + 8 left-branch spots)
    const ownSlots: Array<{ x: number; y: number; tilt: number }> = [
      { x: 600, y: 310, tilt: 0 },
      { x: 430, y: 365, tilt: -12 },
      { x: 770, y: 365, tilt: 12 },
      { x: 280, y: 465, tilt: -18 },
      { x: 600, y: 440, tilt: 0 },
      { x: 920, y: 465, tilt: 18 },
      { x: 430, y: 535, tilt: -8 },
      { x: 770, y: 535, tilt: 8 },
      { x: 245, y: 605, tilt: -16 },
      { x: 955, y: 605, tilt: 16 },
      { x: 520, y: 650, tilt: -6 },
      { x: 680, y: 650, tilt: 6 },
    ];

    const extSlots: Array<{ x: number; y: number; tilt: number }> = [
      { x: 225, y: 745, tilt: -14 },
      { x: 365, y: 715, tilt: -8 },
      { x: 185, y: 865, tilt: -18 },
      { x: 320, y: 845, tilt: -6 },
      { x: 975, y: 745, tilt: 14 },
      { x: 835, y: 715, tilt: 8 },
      { x: 1015, y: 865, tilt: 18 },
      { x: 880, y: 845, tilt: 6 },
    ];

    treeLayers.ownChildren.forEach((child, idx) => {
      const slot = ownSlots[idx % ownSlots.length];
      allLeaves.push({ ...child, ...slot, variant: 'own' });
    });

    treeLayers.extendedChildren.forEach((child, idx) => {
      const slot = extSlots[idx % extSlots.length];
      allLeaves.push({ ...child, ...slot, variant: 'ext' });
    });

    return allLeaves;
  }, [treeLayers]);

  const renderTreeToPngBlob = async (): Promise<Blob | null> => {
    if (!svgRef.current) return null;
    const svgEl = svgRef.current;
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgEl);
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    try {
      return await new Promise<Blob | null>((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = 2000;
          canvas.height = 2580;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            URL.revokeObjectURL(url);
            resolve(null);
            return;
          }
          ctx.fillStyle = '#FAF6EC';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          canvas.toBlob(
            (pngBlob) => {
              URL.revokeObjectURL(url);
              resolve(pngBlob);
            },
            'image/png',
            1.0
          );
        };
        img.onerror = (err) => {
          URL.revokeObjectURL(url);
          reject(err);
        };
        img.src = url;
      });
    } catch {
      URL.revokeObjectURL(url);
      return null;
    }
  };

  const triggerBlobDownload = (blob: Blob, filename: string) => {
    const dlUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = dlUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(dlUrl), 1200);
  };

  const handleDownloadPng = async () => {
    if (!svgRef.current || downloading) return;
    setDownloading(true);
    try {
      const pngBlob = await renderTreeToPngBlob();
      if (pngBlob) {
        triggerBlobDownload(pngBlob, 'al-zahid-family-tree.png');
        return;
      }
      // Fallback: download crisp SVG directly if browser restricts canvas export
      const svgStr = new XMLSerializer().serializeToString(svgRef.current);
      triggerBlobDownload(
        new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' }),
        'al-zahid-family-tree.svg'
      );
    } finally {
      setDownloading(false);
    }
  };

  const handleShareWhatsAppPng = async () => {
    if (!svgRef.current || sharing) return;
    setSharing(true);
    setShareFeedback(null);
    const isAr = locale === 'ar';
    const caption = isAr
      ? `🌿 ${state.familyTitle}\n${state.treeDedication}\n— صُمِّمت عبر «عالم الزاهد»`
      : `🌿 ${state.familyTitle}\n${state.treeDedication}\n— Created with Al-Zahid`;

    try {
      const pngBlob = await renderTreeToPngBlob();
      if (pngBlob) {
        const pngFile = new File([pngBlob], 'al-zahid-family-tree.png', { type: 'image/png' });
        if (
          typeof navigator !== 'undefined' &&
          typeof navigator.share === 'function' &&
          typeof navigator.canShare === 'function' &&
          navigator.canShare({ files: [pngFile] })
        ) {
          await navigator.share({
            title: state.familyTitle,
            text: caption,
            files: [pngFile],
          });
          setShareFeedback(isAr ? 'تمت المشاركة بنجاح ✓' : 'Shared ✓');
          window.setTimeout(() => setShareFeedback(null), 2600);
          return;
        }
        // Fallback when direct file-share isn't supported: save HD PNG + copy WhatsApp caption cleanly
        triggerBlobDownload(pngBlob, 'al-zahid-family-tree.png');
      }
      try {
        await navigator.clipboard.writeText(caption);
      } catch {
        // ignore clipboard failure
      }
      setShareFeedback(
        isAr
          ? 'تم حفظ الصورة عالية الجودة — أرفقها مباشرة في واتساب ✓'
          : 'HD image saved — ready to attach on WhatsApp ✓'
      );
      window.setTimeout(() => setShareFeedback(null), 4200);
    } catch {
      // User dismissed native share sheet
    } finally {
      setSharing(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const renderPlaque = (
    node: TreeNodeView,
    cx: number,
    cy: number,
    width: number,
    height: number,
    style: 'root' | 'trunk' | 'limb'
  ) => {
    const safeName = trimToLeafSafe(node.name, 16);
    const nameSize = fitFontSize(safeName, style === 'limb' ? 24 : 21, 14, 9);
    const fill =
      style === 'root'
        ? 'url(#goldMedallionGrad)'
        : style === 'limb'
          ? 'url(#woodPlaqueGrad)'
          : 'url(#darkWoodPlaqueGrad)';
    const stroke = style === 'root' ? '#8C621B' : '#E5C97B';
    const textFill = style === 'root' ? '#1E2A26' : '#FDF8EC';
    const subFill = style === 'root' ? '#4F3710' : '#E9D39A';

    return (
      <g key={node.id} transform={`translate(${cx}, ${cy})`}>
        <rect
          x={-width / 2}
          y={-height / 2}
          width={width}
          height={height}
          rx={height / 2}
          fill={fill}
          stroke={stroke}
          strokeWidth="2.8"
          filter="url(#softShadow)"
        />
        <text
          x="0"
          y={showDetails ? -4 : 6}
          textAnchor="middle"
          fill={textFill}
          fontSize={nameSize}
          fontWeight="700"
          fontFamily="Amiri, 'Noto Naskh Arabic', Georgia, serif"
        >
          {safeName}
        </text>
        {showDetails && (
          <text
            x="0"
            y={height / 2 - 12}
            textAnchor="middle"
            fill={subFill}
            fontSize="13.5"
            fontWeight="600"
            fontFamily="Cairo, 'Noto Sans Arabic', sans-serif"
          >
            {trimToLeafSafe(node.sub, 18)}
          </text>
        )}
      </g>
    );
  };

  const renderEmeraldGoldLeaf = (
    leaf: TreeNodeView & { x: number; y: number; tilt: number; variant: 'own' | 'ext' }
  ) => {
    const safeName = trimToLeafSafe(leaf.name, 14);
    const nameSize = fitFontSize(safeName, 22, 13, 8);
    return (
      <g key={leaf.id} transform={`translate(${leaf.x}, ${leaf.y})`}>
        {/* Gently tilted emerald & gold leaf shape */}
        <g transform={`rotate(${leaf.tilt})`}>
          <path
            d="M 0,-56 C 68,-52 104,-20 108,0 C 104,22 68,54 0,56 C -68,54 -104,22 -108,0 C -104,-20 -68,-52 0,-56 Z"
            fill={leaf.variant === 'own' ? 'url(#emeraldLeafGrad)' : 'url(#oliveLeafGrad)'}
            stroke="url(#goldBorderGrad)"
            strokeWidth="3.2"
            filter="url(#softShadow)"
          />
          {/* Inner delicate gold vein highlight */}
          <path
            d="M -86,0 Q 0,-8 86,0"
            fill="none"
            stroke="#F2DC9B"
            strokeOpacity="0.28"
            strokeWidth="1.5"
          />
        </g>
        {/* Upright, razor-sharp name safely centered INSIDE the leaf */}
        <text
          x="0"
          y={showDetails ? -4 : 7}
          textAnchor="middle"
          fill="#FFFDF6"
          fontSize={nameSize}
          fontWeight="700"
          fontFamily="Amiri, 'Noto Naskh Arabic', Georgia, serif"
        >
          {safeName}
        </text>
        {showDetails && (
          <text
            x="0"
            y="22"
            textAnchor="middle"
            fill="#F4DDA0"
            fontSize="12.5"
            fontWeight="600"
            fontFamily="Cairo, 'Noto Sans Arabic', sans-serif"
          >
            {trimToLeafSafe(leaf.sub, 16)}
          </text>
        )}
      </g>
    );
  };

  return (
    <div className="space-y-4">
      {/* Action Bar: Edit Before Print + HD Download + Print */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5">
        <button
          type="button"
          onClick={() => setShowEditor((v) => !v)}
          className={`min-h-[40px] px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
            showEditor
              ? 'border-[var(--accent-gold)] bg-[var(--zahed-gold)]/15 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
              : 'border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
          }`}
        >
          <Edit3 className="w-4 h-4 shrink-0" />
          <span>{showEditor ? copy.hideEditor : copy.editBeforePrint}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={sharing}
            onClick={handleShareWhatsAppPng}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-[#2D5A27] hover:bg-[#23471E] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60 transition-colors"
          >
            {shareFeedback ? (
              <Check className="w-4 h-4 shrink-0" />
            ) : (
              <Share2 className="w-4 h-4 shrink-0" />
            )}
            <span>
              {sharing
                ? locale === 'ar'
                  ? 'جاري تجهيز الصورة...'
                  : 'Preparing...'
                : locale === 'ar'
                  ? 'مشاركة صورة على واتساب'
                  : 'Share HD Image'}
            </span>
          </button>

          <button
            type="button"
            disabled={downloading}
            onClick={handleDownloadPng}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>{downloading ? copy.downloading : copy.downloadPng}</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-bold text-[var(--text-primary)] hover:border-[var(--accent-gold)] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4 shrink-0" />
            <span>{copy.printTree}</span>
          </button>
        </div>
      </div>

      {shareFeedback && (
        <div
          role="status"
          className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 text-xs font-bold text-[#2D5A27] dark:text-emerald-300"
        >
          {shareFeedback}
        </div>
      )}

      {/* Collapsible Edit-Before-Print Controls */}
      {showEditor && (
        <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-[var(--text-secondary)]">
              {copy.treeTitleLabel}
            </label>
            <input
              type="text"
              maxLength={80}
              value={state.familyTitle}
              onChange={(e) => onUpdateMeta({ familyTitle: e.target.value })}
              className="w-full min-h-[40px] px-3 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm font-bold text-[var(--text-primary)]"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-[var(--text-secondary)]">
              {copy.dedicationLabel}
            </label>
            <input
              type="text"
              maxLength={120}
              value={state.treeDedication}
              onChange={(e) => onUpdateMeta({ treeDedication: e.target.value })}
              className="w-full min-h-[40px] px-3 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
            />
          </div>
          <label className="sm:col-span-2 inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)] cursor-pointer">
            <input
              type="checkbox"
              checked={showDetails}
              onChange={(e) => setShowDetails(e.target.checked)}
              className="w-4 h-4 accent-[var(--zahed-petrol)]"
            />
            <span>{copy.showDetails}</span>
          </label>
        </div>
      )}

      {/* Museum-Grade Printable Heritage Tree SVG Poster */}
      <div className="rounded-3xl border-2 border-[var(--accent-gold-line)] bg-[#FAF6EC] p-2 sm:p-4 shadow-lg overflow-hidden">
        <svg
          ref={svgRef}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 1550"
          className="w-full h-auto block rounded-2xl"
          role="img"
          aria-label={state.familyTitle}
        >
          <defs>
            <linearGradient id="parchmentBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDFBF4" />
              <stop offset="65%" stopColor="#F7F1E2" />
              <stop offset="100%" stopColor="#EFE5CE" />
            </linearGradient>

            <radialGradient id="canopyGlow" cx="50%" cy="38%" r="48%">
              <stop offset="0%" stopColor="#1B6E4B" stopOpacity="0.22" />
              <stop offset="60%" stopColor="#134D38" stopOpacity="0.11" />
              <stop offset="100%" stopColor="#134D38" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="trunkWoodGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#4E2F16" />
              <stop offset="45%" stopColor="#7A4C25" />
              <stop offset="75%" stopColor="#653D1B" />
              <stop offset="100%" stopColor="#462912" />
            </linearGradient>

            <linearGradient id="goldRootGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9A6B21" />
              <stop offset="45%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#F0D47A" />
            </linearGradient>

            <linearGradient id="goldBorderGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F6DF98" />
              <stop offset="50%" stopColor="#C89B3C" />
              <stop offset="100%" stopColor="#F0D075" />
            </linearGradient>

            <linearGradient id="emeraldLeafGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1E7B52" />
              <stop offset="55%" stopColor="#114C37" />
              <stop offset="100%" stopColor="#0A3527" />
            </linearGradient>

            <linearGradient id="oliveLeafGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2A6F4E" />
              <stop offset="100%" stopColor="#154430" />
            </linearGradient>

            <linearGradient id="woodPlaqueGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6E421E" />
              <stop offset="100%" stopColor="#492A12" />
            </linearGradient>

            <linearGradient id="darkWoodPlaqueGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#134237" />
              <stop offset="100%" stopColor="#0C2C24" />
            </linearGradient>

            <linearGradient id="goldMedallionGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F8E4A6" />
              <stop offset="100%" stopColor="#D6AE4B" />
            </linearGradient>

            <filter id="softShadow" x="-15%" y="-15%" width="130%" height="130%">
              <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#1C140A" floodOpacity="0.2" />
            </filter>
          </defs>

          {/* Parchment Canvas & Double Golden Heritage Frame */}
          <rect x="0" y="0" width="1200" height="1550" fill="url(#parchmentBg)" />
          <rect
            x="28"
            y="28"
            width="1144"
            height="1494"
            rx="24"
            fill="none"
            stroke="url(#goldBorderGrad)"
            strokeWidth="4"
          />
          <rect
            x="42"
            y="42"
            width="1116"
            height="1466"
            rx="18"
            fill="none"
            stroke="#C8A24A"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />

          {/* Top Calligraphy Family Title Banner */}
          <g transform="translate(600, 118)">
            <rect
              x="-390"
              y="-54"
              width="780"
              height="108"
              rx="54"
              fill="#0F3B32"
              stroke="url(#goldBorderGrad)"
              strokeWidth="3.5"
              filter="url(#softShadow)"
            />
            <text
              x="0"
              y="-6"
              textAnchor="middle"
              fill="#F7E3A8"
              fontSize={fitFontSize(state.familyTitle, 38, 22, 20)}
              fontWeight="700"
              fontFamily="Amiri, 'Noto Naskh Arabic', Georgia, serif"
            >
              {state.familyTitle}
            </text>
            <text
              x="0"
              y="32"
              textAnchor="middle"
              fill="#E5F1EB"
              fontSize="18"
              fontWeight="500"
              fontFamily="Cairo, 'Noto Sans Arabic', sans-serif"
            >
              {trimToLeafSafe(state.treeDedication, 68)}
            </text>
          </g>

          {/* Soft Emerald-Gold Atmospheric Canopy Halo */}
          <ellipse cx="600" cy="540" rx="510" ry="340" fill="url(#canopyGlow)" />

          {/* Background Decorative Emerald & Gold Foliage Silhouette */}
          <g opacity="0.22">
            <ellipse cx="600" cy="490" rx="430" ry="270" fill="#176143" />
            <ellipse cx="340" cy="590" rx="220" ry="175" fill="#124E36" />
            <ellipse cx="860" cy="590" rx="220" ry="175" fill="#124E36" />
            <ellipse cx="600" cy="340" rx="260" ry="155" fill="#1E7B52" />
          </g>

          {/* Golden Earth Mound at the Base */}
          <path
            d="M 110,1360 Q 600,1270 1090,1360 L 1090,1465 L 110,1465 Z"
            fill="#E3CFA0"
            fillOpacity="0.45"
          />
          <path
            d="M 140,1345 Q 600,1260 1060,1345"
            fill="none"
            stroke="url(#goldRootGrad)"
            strokeWidth="4"
            strokeOpacity="0.7"
          />

          {/* ===============================================================
              GOLDEN ROOTS (Extending gracefully into the earth)
              =============================================================== */}
          <g fill="none" stroke="url(#goldRootGrad)" strokeLinecap="round">
            <path d="M 570,1200 C 520,1285 370,1315 200,1390" strokeWidth="26" />
            <path d="M 630,1200 C 680,1285 830,1315 1000,1390" strokeWidth="26" />
            <path d="M 588,1215 C 555,1315 470,1365 360,1435" strokeWidth="18" />
            <path d="M 612,1215 C 645,1315 730,1365 840,1435" strokeWidth="18" />
            <path d="M 600,1220 C 600,1325 600,1385 600,1455" strokeWidth="16" />
            <path d="M 430,1305 C 350,1350 280,1395 245,1445" strokeWidth="9" strokeOpacity="0.8" />
            <path d="M 770,1305 C 850,1350 920,1395 955,1445" strokeWidth="9" strokeOpacity="0.8" />
          </g>

          {/* ===============================================================
              STURDY WALNUT-BROWN TRUNK & SWEEPING BRANCHES
              =============================================================== */}
          <g>
            {/* Central Main Trunk */}
            <path
              d="M 538,1225 C 555,1090 562,980 558,860 C 555,790 535,740 480,680 L 530,665 C 570,715 588,750 600,770 C 612,750 630,715 670,665 L 720,680 C 665,740 645,790 642,860 C 638,980 645,1090 662,1225 Z"
              fill="url(#trunkWoodGrad)"
              stroke="#3B220F"
              strokeWidth="2.5"
            />

            {/* Primary Right & Left Boughs (Self/Spouse + Siblings) */}
            <path
              d="M 618,930 C 730,875 845,810 950,700"
              fill="none"
              stroke="url(#trunkWoodGrad)"
              strokeWidth="34"
              strokeLinecap="round"
            />
            <path
              d="M 582,930 C 470,875 355,810 250,700"
              fill="none"
              stroke="url(#trunkWoodGrad)"
              strokeWidth="34"
              strokeLinecap="round"
            />

            {/* Upper Canopy Branches reaching to the illuminated leaves */}
            <g fill="none" stroke="#6C4321" strokeLinecap="round">
              <path d="M 600,780 C 600,640 600,480 600,320" strokeWidth="20" />
              <path d="M 585,730 C 510,630 445,510 420,380" strokeWidth="16" />
              <path d="M 615,730 C 690,630 755,510 780,380" strokeWidth="16" />
              <path d="M 480,795 C 390,710 315,610 275,480" strokeWidth="14" />
              <path d="M 720,795 C 810,710 885,610 925,480" strokeWidth="14" />
              <path d="M 355,820 C 295,825 235,845 190,865" strokeWidth="11" />
              <path d="M 845,820 C 905,825 965,845 1010,865" strokeWidth="11" />
            </g>

            {/* Subtle golden bark veins along trunk */}
            <path
              d="M 588,1200 C 594,1070 598,950 598,820"
              fill="none"
              stroke="#D9B45A"
              strokeOpacity="0.35"
              strokeWidth="2.5"
            />
            <path
              d="M 614,1200 C 608,1070 604,950 604,820"
              fill="none"
              stroke="#D9B45A"
              strokeOpacity="0.35"
              strokeWidth="2.5"
            />
          </g>

          {/* Subtle Golden Dewdrops inside the Canopy */}
          {[
            [350, 290],
            [850, 290],
            [210, 530],
            [990, 530],
            [510, 385],
            [690, 385],
            [600, 240],
          ].map(([dx, dy], i) => (
            <circle key={i} cx={dx} cy={dy} r="5" fill="#E8C76A" opacity="0.7" />
          ))}

          {/* ===============================================================
              LAYER 1: GOLDEN ROOTS — GRANDPARENTS (OR PARENTS)
              =============================================================== */}
          {treeLayers.rootNodes.length > 0 ? (
            treeLayers.rootNodes.map((node, idx) => {
              const count = treeLayers.rootNodes.length;
              const spacing = Math.min(250, 880 / Math.max(1, count));
              const startX = 600 - ((count - 1) * spacing) / 2;
              const cx = startX + idx * spacing;
              const cy = idx % 2 === 0 ? 1350 : 1392;
              return renderPlaque(node, cx, cy, 215, 68, 'root');
            })
          ) : (
            <g transform="translate(600, 1375)">
              <rect
                x="-290"
                y="-26"
                width="580"
                height="52"
                rx="26"
                fill="#F4E5B8"
                stroke="#C8A24A"
                strokeDasharray="6 5"
                strokeWidth="2"
              />
              <text
                x="0"
                y="6"
                textAnchor="middle"
                fill="#5A4216"
                fontSize="17"
                fontWeight="600"
                fontFamily="Cairo, 'Noto Sans Arabic', sans-serif"
              >
                {copy.placeholderGrandparents}
              </text>
            </g>
          )}

          {/* ===============================================================
              LAYER 2: LOWER TRUNK — PARENTS (WHEN GRANDPARENTS FILL ROOTS)
              =============================================================== */}
          {treeLayers.trunkParentNodes.map((node, idx) => {
            const count = treeLayers.trunkParentNodes.length;
            const spacing = Math.min(240, 680 / Math.max(1, count));
            const startX = 600 - ((count - 1) * spacing) / 2;
            return renderPlaque(node, startX + idx * spacing, 1130, 215, 66, 'trunk');
          })}

          {/* ===============================================================
              LAYER 3: MAIN LIMBS — SELF + SPOUSE (RIGHT) & SIBLINGS (LEFT)
              =============================================================== */}
          {treeLayers.primaryLimbNodes.map((node, idx) => {
            const hasSiblings = treeLayers.siblingLimbNodes.length > 0;
            const baseX = hasSiblings ? 785 : 600;
            const offset =
              treeLayers.primaryLimbNodes.length === 1
                ? 0
                : idx === 0
                  ? -112
                  : idx === 1
                    ? 112
                    : 0;
            const cy = idx === 2 ? 1020 : 940;
            return renderPlaque(node, baseX + offset, cy, 210, 70, 'limb');
          })}

          {treeLayers.siblingLimbNodes.map((node, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            const cx = 240 + col * 212;
            const cy = 940 + row * 82;
            return renderPlaque(node, cx, cy, 198, 64, 'trunk');
          })}

          {/* ===============================================================
              LAYER 4: ILLUMINATED EMERALD & GOLD LEAVES — CHILDREN
              =============================================================== */}
          {leafPlacements.length > 0 ? (
            leafPlacements.map(renderEmeraldGoldLeaf)
          ) : (
            <g transform="translate(600, 495)">
              <path
                d="M 0,-70 C 170,-65 265,-26 275,0 C 265,28 170,68 0,70 C -170,68 -265,28 -275,0 C -265,-26 -170,-65 0,-70 Z"
                fill="url(#emeraldLeafGrad)"
                stroke="url(#goldBorderGrad)"
                strokeWidth="3.5"
                filter="url(#softShadow)"
              />
              <text
                x="0"
                y="7"
                textAnchor="middle"
                fill="#FBF2D5"
                fontSize="20"
                fontWeight="700"
                fontFamily="Cairo, 'Noto Sans Arabic', sans-serif"
              >
                {copy.placeholderChildren}
              </text>
            </g>
          )}

          {/* Footer Heritage Watermark */}
          <text
            x="600"
            y="1495"
            textAnchor="middle"
            fill="#6D5A36"
            fontSize="15"
            fontWeight="600"
            fontFamily="Amiri, 'Noto Naskh Arabic', serif"
          >
            الزاهد — موسوعة المعرفة الإسلامية · Al-Zahid Heritage Family Tree
          </text>
        </svg>
      </div>

      {/* Compact Legend */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] sm:text-xs font-semibold text-[var(--text-secondary)]">
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#D4AF37] shrink-0" />
          <span>{copy.rootsLegend}</span>
        </div>
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#6E421E] shrink-0" />
          <span>{copy.trunkLegend}</span>
        </div>
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#114C37] border border-[#D4AF37] shrink-0" />
          <span>{copy.leavesLegend}</span>
        </div>
      </div>
    </div>
  );
};
