import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Camera,
  Check,
  Download,
  Move,
  Palette,
  Printer,
  RotateCcw,
  Share2,
  SlidersHorizontal,
  Trash2,
  Type,
  UserCheck,
  X,
  ZoomIn,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useContainedScroll } from '../../hooks/useContainedScroll';
import { GRANDPA_HEAD_ICON_URL } from '../../data/budsBedtimeTalesData';
import { formatDigits } from '../../lib/arabicDigits';
import { loadFamilyTreeState } from '../../lib/familyTreeService';
import {
  addHeroCertificateToAlbum,
  compressCertificateCanvas,
} from '../../lib/budsCertificateAlbumService';
import { getActiveBudsChild } from '../../lib/budsProfileService';

export interface BudsHeroCertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  storyTitle: string;
  storyMoral?: string;
  defaultChildName?: string;
  starsCount?: number;
  /** 'quick' focuses on immediate preview & save; 'designer' opens full customization controls immediately */
  initialMode?: 'quick' | 'designer';
}

type CertificateThemeId = 'classic' | 'garden' | 'royal' | 'starlight';
type CertificateAspect = '16:9' | '9:16';
type ParentRoleKey = 'dad' | 'mom' | 'grandpa' | 'grandma';
type FontScalePreset = 'sm' | 'md' | 'lg';

interface ThemePalette {
  id: CertificateThemeId;
  labelAr: string;
  labelEn: string;
  swatch: string;
  bgTop: string;
  bgBottom: string;
  outerBorder: string;
  innerBorder: string;
  titleColor: string;
  childNameColor: string;
  childAccentLine: string;
  bodyColor: string;
  mutedColor: string;
  badgeBg: string;
  badgeText: string;
  storyPillBg: string;
  storyPillBorder: string;
  grandpaSigColor: string;
  parentSigColor: string;
  isDark: boolean;
}

const CERTIFICATE_THEMES: ThemePalette[] = [
  {
    id: 'classic',
    labelAr: 'كلاسيكي زمردي',
    labelEn: 'Emerald Classic',
    swatch: '#1B5E3A',
    bgTop: '#FCF8EC',
    bgBottom: '#F1E7CB',
    outerBorder: '#1E4D2B',
    innerBorder: '#C9A24B',
    titleColor: '#173C27',
    childNameColor: '#0F6B46',
    childAccentLine: '#C9A24B',
    bodyColor: '#2B3A32',
    mutedColor: '#6E5A31',
    badgeBg: '#1E4D2B',
    badgeText: '#F6DE99',
    storyPillBg: 'rgba(255,255,255,0.72)',
    storyPillBorder: '#C9A24B',
    grandpaSigColor: '#166534',
    parentSigColor: '#1D4ED8',
    isDark: false,
  },
  {
    id: 'garden',
    labelAr: 'حديقة البراعم',
    labelEn: 'Sunlit Garden',
    swatch: '#3E7A38',
    bgTop: '#FFFCF2',
    bgBottom: '#E9F3E4',
    outerBorder: '#2D6A35',
    innerBorder: '#D4A53A',
    titleColor: '#1B4B24',
    childNameColor: '#B4690E',
    childAccentLine: '#2D6A35',
    bodyColor: '#243C29',
    mutedColor: '#4E6B47',
    badgeBg: '#2D6A35',
    badgeText: '#FFF8DF',
    storyPillBg: 'rgba(255,255,255,0.82)',
    storyPillBorder: '#3E7A38',
    grandpaSigColor: '#1B5E20',
    parentSigColor: '#1E40AF',
    isDark: false,
  },
  {
    id: 'royal',
    labelAr: 'الذهب الملكي',
    labelEn: 'Royal Gold',
    swatch: '#B88928',
    bgTop: '#FAF5E4',
    bgBottom: '#EDE0BA',
    outerBorder: '#9A6F1C',
    innerBorder: '#164532',
    titleColor: '#133A2C',
    childNameColor: '#14532D',
    childAccentLine: '#B88928',
    bodyColor: '#2D2920',
    mutedColor: '#6D5421',
    badgeBg: '#133A2C',
    badgeText: '#F4D582',
    storyPillBg: 'rgba(255,253,245,0.8)',
    storyPillBorder: '#9A6F1C',
    grandpaSigColor: '#14532D',
    parentSigColor: '#1D4ED8',
    isDark: false,
  },
  {
    id: 'starlight',
    labelAr: 'ليالي النجوم',
    labelEn: 'Starlit Night',
    swatch: '#0F2B24',
    bgTop: '#0E241E',
    bgBottom: '#081713',
    outerBorder: '#D7AF56',
    innerBorder: '#3C7A5D',
    titleColor: '#F6DE99',
    childNameColor: '#6EE7B7',
    childAccentLine: '#D7AF56',
    bodyColor: '#EBF3EE',
    mutedColor: '#C5B07C',
    badgeBg: '#C9A24B',
    badgeText: '#0C1E19',
    storyPillBg: 'rgba(20, 56, 44, 0.72)',
    storyPillBorder: '#D7AF56',
    grandpaSigColor: '#6EE7B7',
    parentSigColor: '#93C5FD',
    isDark: true,
  },
];

const CHILD_NAME_STORAGE_KEY = 'zahed_buds_cert_child_name_v2';
const PARENT_ROLE_STORAGE_KEY = 'zahed_buds_cert_parent_role_v2';
const PARENT_NAME_STORAGE_KEY = 'zahed_buds_cert_parent_name_v2';

function buildWarmGrandpaMessage(
  role: ParentRoleKey,
  parentName: string,
  isAr: boolean
): string {
  const cleanParent = parentName.trim();
  if (isAr) {
    if (role === 'dad') {
      const who = cleanParent ? `بابا (${cleanParent})` : 'بابا';
      return `${who} عرّفني إنك شاطر وبتسمع الكلام وإنه بيحبك أوي، وعشان كده جدّو حسام فرحان بيك أوي ويا رب تفضل دايماً كده!`;
    }
    if (role === 'mom') {
      const who = cleanParent ? `ماما (${cleanParent})` : 'ماما';
      return `${who} قالت لي إنك شاطر ومؤدب وبتسمع الكلام، وعشان كده جدّو حسام فرحان بيك أوي ويا رب تفضل دايماً كده!`;
    }
    if (role === 'grandma') {
      const who = cleanParent ? `تيتة (${cleanParent})` : 'تيتة';
      return `${who} قالت لي إنك عسل وشاطر وأخلاقك جميلة، وعشان كده جدّو حسام فرحان بيك أوي ويا رب تفضل دايماً منوّر!`;
    }
    const who = cleanParent ? `جدّو (${cleanParent})` : 'جدّو';
    return `${who} فخور بيك أوي وبشطارتك وحبك للحكايات الحلوة، وعشان كده جدّو حسام بيدعيلك تفضل دايماً متفوق!`;
  }
  if (role === 'dad') {
    const who = cleanParent ? `Dad (${cleanParent})` : 'Dad';
    return `${who} told me how smart, kind, and wonderful you are—Grandpa Hussam is so proud of you! Keep shining every day!`;
  }
  if (role === 'mom') {
    const who = cleanParent ? `Mom (${cleanParent})` : 'Mom';
    return `${who} told me how polite, bright, and loving you are—Grandpa Hussam is so happy with you! Keep growing with good manners!`;
  }
  if (role === 'grandma') {
    const who = cleanParent ? `Grandma (${cleanParent})` : 'Grandma';
    return `${who} shared how sweet and clever you are—Grandpa Hussam is cheering for you always!`;
  }
  const who = cleanParent ? `Grandpa (${cleanParent})` : 'Grandpa';
  return `${who} is so proud of your curiosity and beautiful character—may you always grow with knowledge and kindness!`;
}

function getRoleLabel(role: ParentRoleKey, isAr: boolean): string {
  if (isAr) {
    if (role === 'dad') return 'بابا';
    if (role === 'mom') return 'ماما';
    if (role === 'grandpa') return 'جدّو';
    return 'تيتة';
  }
  if (role === 'dad') return 'Dad';
  if (role === 'mom') return 'Mom';
  if (role === 'grandpa') return 'Grandpa';
  return 'Grandma';
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 4
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    const candidate = current ? `${current} ${w}` : w;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = w;
      if (lines.length >= maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  return lines;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawCornerOrnament(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  sx: number,
  sy: number,
  color: string,
  size = 56
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sx, sy);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, size);
  ctx.lineTo(0, 0);
  ctx.lineTo(size, 0);
  ctx.stroke();

  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(10, size - 10);
  ctx.quadraticCurveTo(10, 10, size - 10, 10);
  ctx.stroke();

  // Small diamond accent
  ctx.beginPath();
  ctx.moveTo(18, 12);
  ctx.lineTo(24, 18);
  ctx.lineTo(18, 24);
  ctx.lineTo(12, 18);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawStarShape(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  color: string
): void {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function compressUploadedPhoto(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
      img.onload = () => {
        const maxSide = 440;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const off = document.createElement('canvas');
        off.width = w;
        off.height = h;
        const c = off.getContext('2d');
        if (!c) {
          resolve(String(reader.result || ''));
          return;
        }
        c.drawImage(img, 0, 0, w, h);
        resolve(off.toDataURL('image/jpeg', 0.86));
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  });
}

export const BudsHeroCertificateModal: React.FC<BudsHeroCertificateModalProps> = ({
  isOpen,
  onClose,
  storyTitle,
  storyMoral,
  defaultChildName = '',
  starsCount = 0,
  initialMode = 'quick',
}) => {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const bodyScrollRef = useRef<HTMLDivElement | null>(null);
  useBodyScrollLock(isOpen);
  useContainedScroll(bodyScrollRef, isOpen);

  // Read saved Family Tree children & parents for 1-tap selection (never traps to account owner!)
  const familySnapshot = useMemo(() => {
    if (!isOpen) return { children: [] as { id: string; name: string }[], dadName: '', momName: '' };
    const tree = loadFamilyTreeState('', isAr ? 'ar' : 'en');
    const children = tree.members
      .filter(
        (m) =>
          m.relation === 'son' ||
          m.relation === 'daughter' ||
          m.relation === 'grandchild'
      )
      .map((m) => ({ id: m.id, name: m.name }));

    let dadName = '';
    let momName = '';
    if (tree.ownerRoleKey === 'dad' && tree.ownerName && tree.ownerName !== 'ولي الأمر') {
      dadName = tree.ownerName;
    } else if (tree.ownerRoleKey === 'mom' && tree.ownerName && tree.ownerName !== 'ولي الأمر') {
      momName = tree.ownerName;
    }
    const dadMember = tree.members.find((m) => m.relation === 'father');
    const momMember = tree.members.find((m) => m.relation === 'mother');
    if (!dadName && dadMember) dadName = dadMember.name;
    if (!momName && momMember) momName = momMember.name;
    if (tree.ownerSpouses && tree.ownerSpouses.length > 0) {
      const spouseName = tree.ownerSpouses[0]?.name || '';
      if (spouseName) {
        if (tree.ownerGender === 'male' && !momName) momName = spouseName;
        if (tree.ownerGender === 'female' && !dadName) dadName = spouseName;
      }
    }
    return { children, dadName, momName };
  }, [isOpen, isAr]);

  const [activeTab, setActiveTab] = useState<'quick' | 'designer'>(initialMode);
  const [themeId, setThemeId] = useState<CertificateThemeId>('classic');
  const [aspect, setAspect] = useState<CertificateAspect>('16:9');
  const [fontScale, setFontScale] = useState<FontScalePreset>('md');

  const [childName, setChildName] = useState(() => {
    try {
      const saved = localStorage.getItem(CHILD_NAME_STORAGE_KEY);
      if (saved && saved.trim()) return saved.trim();
    } catch {
      // ignore
    }
    return defaultChildName.trim();
  });

  const [parentRole, setParentRole] = useState<ParentRoleKey>(() => {
    try {
      const saved = localStorage.getItem(PARENT_ROLE_STORAGE_KEY) as ParentRoleKey | null;
      if (saved && ['dad', 'mom', 'grandpa', 'grandma'].includes(saved)) return saved;
    } catch {
      // ignore
    }
    return 'dad';
  });

  const [parentName, setParentName] = useState(() => {
    try {
      const saved = localStorage.getItem(PARENT_NAME_STORAGE_KEY);
      if (saved && saved.trim()) return saved.trim();
    } catch {
      // ignore
    }
    return '';
  });

  const [customMessage, setCustomMessage] = useState<string>('');
  const [messageTouched, setMessageTouched] = useState(false);

  // Child photo + interactive circle framing state
  const [childPhotoUrl, setChildPhotoUrl] = useState<string | null>(null);
  const [photoZoom, setPhotoZoom] = useState(1.15);
  const [photoOffsetX, setPhotoOffsetX] = useState(0); // -1..1
  const [photoOffsetY, setPhotoOffsetY] = useState(0); // -1..1
  const [draggingPhoto, setDraggingPhoto] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);

  const [grandpaImg, setGrandpaImg] = useState<HTMLImageElement | null>(null);
  const [childImg, setChildImg] = useState<HTMLImageElement | null>(null);
  const [fontsReadyTick, setFontsReadyTick] = useState(0);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Sync initial tab and smart defaults when modal opens (prioritizing active child profile!)
  useEffect(() => {
    if (!isOpen) return;
    setActiveTab(initialMode);
    setFeedback(null);
    const activeProfile = getActiveBudsChild();
    if (activeProfile?.name) {
      setChildName(activeProfile.name);
    } else if (!childName.trim() && familySnapshot.children.length > 0) {
      setChildName(familySnapshot.children[0].name);
    }
    if (!parentName.trim()) {
      if (parentRole === 'dad' && familySnapshot.dadName) {
        setParentName(familySnapshot.dadName);
      } else if (parentRole === 'mom' && familySnapshot.momName) {
        setParentName(familySnapshot.momName);
      }
    }
  }, [isOpen, initialMode, familySnapshot]);

  // Ensure calligraphy & Kufi Google fonts are actively loaded before Canvas draws
  useEffect(() => {
    if (!isOpen || typeof document === 'undefined' || !('fonts' in document)) return;
    let active = true;
    Promise.allSettled([
      document.fonts.load('700 56px "Reem Kufi"'),
      document.fonts.load('700 44px "Aref Ruqaa"'),
      document.fonts.load('700 44px "Dancing Script"'),
      document.fonts.load('800 42px "Cairo"'),
      document.fonts.ready,
    ]).then(() => {
      if (active) setFontsReadyTick((t) => t + 1);
    });
    return () => {
      active = false;
    };
  }, [isOpen]);

  // Load default Grandpa portrait
  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (active) setGrandpaImg(img);
    };
    img.src = GRANDPA_HEAD_ICON_URL;
    return () => {
      active = false;
    };
  }, [isOpen]);

  // Load uploaded child photo into Image object
  useEffect(() => {
    if (!childPhotoUrl) {
      setChildImg(null);
      return;
    }
    let active = true;
    const img = new Image();
    img.onload = () => {
      if (active) setChildImg(img);
    };
    img.src = childPhotoUrl;
    return () => {
      active = false;
    };
  }, [childPhotoUrl]);

  // Persist handy child & parent details
  useEffect(() => {
    if (!isOpen) return;
    try {
      if (childName.trim()) localStorage.setItem(CHILD_NAME_STORAGE_KEY, childName.trim());
      localStorage.setItem(PARENT_ROLE_STORAGE_KEY, parentRole);
      if (parentName.trim()) localStorage.setItem(PARENT_NAME_STORAGE_KEY, parentName.trim());
    } catch {
      // ignore
    }
  }, [isOpen, childName, parentRole, parentName]);

  const activeMessage = useMemo(() => {
    if (messageTouched && customMessage.trim()) return customMessage.trim();
    return buildWarmGrandpaMessage(parentRole, parentName, isAr);
  }, [messageTouched, customMessage, parentRole, parentName, isAr]);

  const activeTheme = useMemo(
    () => CERTIFICATE_THEMES.find((t) => t.id === themeId) || CERTIFICATE_THEMES[0],
    [themeId]
  );

  const fontMultiplier = fontScale === 'sm' ? 0.88 : fontScale === 'lg' ? 1.13 : 1.0;

  const drawCertificate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isPortrait = aspect === '9:16';
    const W = isPortrait ? 1080 : 1600;
    const H = isPortrait ? 1920 : 960;
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }

    const theme = activeTheme;
    const safeChild =
      childName.trim() || (isAr ? 'بطل براعم الزاهد' : 'Al-Zahid Buds Hero');
    const safeParent = parentName.trim();
    const roleLabel = getRoleLabel(parentRole, isAr);
    const today = new Date().toLocaleDateString(isAr ? 'ar-EG' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    // 1. Background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, theme.bgTop);
    bgGrad.addColorStop(1, theme.bgBottom);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle radial spotlight behind medallion
    const spotX = W / 2;
    const spotY = isPortrait ? 330 : 210;
    const spot = ctx.createRadialGradient(spotX, spotY, 30, spotX, spotY, isPortrait ? 520 : 620);
    spot.addColorStop(0, theme.isDark ? 'rgba(215, 175, 86, 0.14)' : 'rgba(201, 162, 75, 0.16)');
    spot.addColorStop(1, 'rgba(201, 162, 75, 0)');
    ctx.fillStyle = spot;
    ctx.fillRect(0, 0, W, H);

    // Starlight subtle stars for dark theme
    if (theme.isDark) {
      const starCoords = [
        [140, 170, 8],
        [W - 150, 185, 9],
        [190, H - 220, 7],
        [W - 190, H - 210, 8],
        [W * 0.22, isPortrait ? 430 : 270, 5],
        [W * 0.78, isPortrait ? 430 : 270, 5],
      ];
      starCoords.forEach(([sx, sy, sr]) => {
        drawStarShape(ctx, sx, sy, sr, sr * 0.45, 'rgba(246, 222, 153, 0.45)');
      });
    }

    // 2. Ornamental double borders + corner flourishes
    const pad = isPortrait ? 42 : 40;
    ctx.strokeStyle = theme.outerBorder;
    ctx.lineWidth = isPortrait ? 12 : 13;
    drawRoundedRectPath(ctx, pad, pad, W - pad * 2, H - pad * 2, 26);
    ctx.stroke();

    ctx.strokeStyle = theme.innerBorder;
    ctx.lineWidth = 4;
    drawRoundedRectPath(ctx, pad + 20, pad + 20, W - (pad + 20) * 2, H - (pad + 20) * 2, 18);
    ctx.stroke();

    const cOff = pad + 34;
    const cSize = isPortrait ? 64 : 58;
    drawCornerOrnament(ctx, cOff, cOff, 1, 1, theme.innerBorder, cSize);
    drawCornerOrnament(ctx, W - cOff, cOff, -1, 1, theme.innerBorder, cSize);
    drawCornerOrnament(ctx, cOff, H - cOff, 1, -1, theme.innerBorder, cSize);
    drawCornerOrnament(ctx, W - cOff, H - cOff, -1, -1, theme.innerBorder, cSize);

    // 3. Top Ribbon Brand Pill
    const ribbonW = isPortrait ? 520 : 470;
    const ribbonH = 54;
    const ribbonY = pad + 42;
    ctx.fillStyle = theme.badgeBg;
    drawRoundedRectPath(ctx, W / 2 - ribbonW / 2, ribbonY, ribbonW, ribbonH, 27);
    ctx.fill();

    ctx.fillStyle = theme.badgeText;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `800 ${Math.round(24 * fontMultiplier)}px Cairo, system-ui, sans-serif`;
    ctx.fillText(
      isAr ? 'براعم الزاهد  •  نكبر بالعلم ونحلو بالأخلاق' : 'Al-Zahid Buds  •  Knowledge & Character',
      W / 2,
      ribbonY + ribbonH / 2 + 1
    );

    // 4. Portrait Medallion Circle (Child Photo with interactive Pan/Zoom, or Grandpa Portrait)
    const medR = isPortrait ? 132 : 84;
    const medCx = W / 2;
    const medCy = isPortrait ? ribbonY + ribbonH + 172 : ribbonY + ribbonH + 114;

    // Outer halo ring
    ctx.save();
    ctx.beginPath();
    ctx.arc(medCx, medCy, medR + 12, 0, Math.PI * 2);
    ctx.strokeStyle = theme.innerBorder;
    ctx.lineWidth = 4;
    ctx.stroke();

    // Decorative flanking stars beside medallion
    drawStarShape(ctx, medCx - medR - 36, medCy, 14, 6, theme.innerBorder);
    drawStarShape(ctx, medCx + medR + 36, medCy, 14, 6, theme.innerBorder);

    // Clip to circle
    ctx.beginPath();
    ctx.arc(medCx, medCy, medR, 0, Math.PI * 2);
    ctx.closePath();
    ctx.fillStyle = theme.isDark ? '#14382C' : '#FFFFFF';
    ctx.fill();
    ctx.clip();

    const activePortrait = childImg || grandpaImg;
    if (activePortrait && activePortrait.width > 0 && activePortrait.height > 0) {
      const baseScale = Math.max(
        (medR * 2) / activePortrait.width,
        (medR * 2) / activePortrait.height
      );
      const effectiveZoom = childImg ? photoZoom : 1.05;
      const drawW = activePortrait.width * baseScale * effectiveZoom;
      const drawH = activePortrait.height * baseScale * effectiveZoom;
      const maxShiftX = Math.max(0, (drawW - medR * 2) / 2) + medR * 0.45;
      const maxShiftY = Math.max(0, (drawH - medR * 2) / 2) + medR * 0.45;
      const dx = childImg ? photoOffsetX * maxShiftX : 0;
      const dy = childImg ? photoOffsetY * maxShiftY : 0;
      ctx.drawImage(activePortrait, medCx - drawW / 2 + dx, medCy - drawH / 2 + dy, drawW, drawH);
    }
    ctx.restore();

    // Crisp gold circle stroke
    ctx.beginPath();
    ctx.arc(medCx, medCy, medR, 0, Math.PI * 2);
    ctx.strokeStyle = theme.innerBorder;
    ctx.lineWidth = 6;
    ctx.stroke();

    // 5. Main Certificate Title
    let cursorY = medCy + medR + (isPortrait ? 84 : 52);
    ctx.fillStyle = theme.titleColor;
    ctx.font = `900 ${Math.round((isPortrait ? 58 : 48) * fontMultiplier)}px "Reem Kufi", "Noto Kufi Arabic", Cairo, sans-serif`;
    ctx.fillText(
      isAr ? 'شهادة بطل براعم الزاهد' : 'Al-Zahid Buds Hero Certificate',
      W / 2,
      cursorY
    );

    cursorY += isPortrait ? 62 : 44;
    ctx.fillStyle = theme.mutedColor;
    ctx.font = `700 ${Math.round((isPortrait ? 28 : 22) * fontMultiplier)}px Cairo, system-ui, sans-serif`;
    ctx.fillText(
      isAr ? 'تُمنح هذه الشهادة بكل فخر ومحبة إلى البطل / البطلة' : 'Proudly presented with love and joy to',
      W / 2,
      cursorY
    );

    // 6. Child's Name in Distinctive Kufi Display Font & Accent Color
    cursorY += isPortrait ? 92 : 66;
    ctx.fillStyle = theme.childNameColor;
    ctx.font = isAr
      ? `700 ${Math.round((isPortrait ? 78 : 66) * fontMultiplier)}px "Reem Kufi", "Noto Kufi Arabic", Cairo, sans-serif`
      : `700 ${Math.round((isPortrait ? 66 : 56) * fontMultiplier)}px Georgia, serif`;
    ctx.fillText(safeChild, W / 2, cursorY);

    // Elegant gold divider beneath Child Name
    const nameWidth = Math.min(W - 220, Math.max(300, ctx.measureText(safeChild).width + 90));
    cursorY += isPortrait ? 44 : 34;
    ctx.strokeStyle = theme.childAccentLine;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(W / 2 - nameWidth / 2, cursorY);
    ctx.lineTo(W / 2 + nameWidth / 2, cursorY);
    ctx.stroke();

    // 7. Story Achievement Pill
    cursorY += isPortrait ? 66 : 46;
    const storyBannerText = isAr
      ? `لإتمامه الرائع لـ «${storyTitle}»${starsCount > 0 ? `  ★  ${formatDigits(starsCount, true)} نجمة` : ''}`
      : `For completing "${storyTitle}"${starsCount > 0 ? `  ★  ${starsCount} Stars` : ''}`;
    ctx.font = `800 ${Math.round((isPortrait ? 27 : 23) * fontMultiplier)}px Cairo, system-ui, sans-serif`;
    const pillMaxW = W - (isPortrait ? 150 : 260);
    const pillW = Math.min(pillMaxW, ctx.measureText(storyBannerText).width + 76);
    const pillH = isPortrait ? 66 : 52;
    ctx.fillStyle = theme.storyPillBg;
    drawRoundedRectPath(ctx, W / 2 - pillW / 2, cursorY - pillH / 2, pillW, pillH, 18);
    ctx.fill();
    ctx.strokeStyle = theme.storyPillBorder;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = theme.titleColor;
    const clippedStory =
      ctx.measureText(storyBannerText).width > pillW - 32
        ? `${storyBannerText.slice(0, 56)}…`
        : storyBannerText;
    ctx.fillText(clippedStory, W / 2, cursorY + 1);

    // 8. Warm Personalized Grandpa + Parent Message Card
    cursorY += isPortrait ? 92 : 66;
    ctx.fillStyle = theme.bodyColor;
    const msgFontSize = Math.round((isPortrait ? 31 : 25) * fontMultiplier);
    ctx.font = `700 ${msgFontSize}px Cairo, system-ui, sans-serif`;
    const msgMaxW = W - (isPortrait ? 170 : 320);
    const msgLines = wrapLines(ctx, activeMessage, msgMaxW, isPortrait ? 5 : 3);
    const lineStep = Math.round(msgFontSize * 1.62);

    msgLines.forEach((line, idx) => {
      ctx.fillText(line, W / 2, cursorY + idx * lineStep);
    });

    if (storyMoral && isPortrait) {
      const moralY = cursorY + msgLines.length * lineStep + 46;
      ctx.fillStyle = theme.mutedColor;
      ctx.font = `700 ${Math.round(24 * fontMultiplier)}px Cairo, system-ui, sans-serif`;
      const moralLines = wrapLines(ctx, `«${storyMoral}»`, msgMaxW, 2);
      moralLines.forEach((ml, i) => {
        ctx.fillText(ml, W / 2, moralY + i * 38);
      });
    }

    // 9. Dual Handwritten Calligraphic Signatures Section
    const sigBaseY = H - (isPortrait ? 235 : 152);
    const leftX = isPortrait ? W * 0.28 : W * 0.25;
    const rightX = isPortrait ? W * 0.72 : W * 0.75;
    // In Arabic RTL: Grandpa on Right, Parent on Left (or Grandpa centered if no parent name)
    const grandpaX = safeParent ? (isAr ? rightX : leftX) : W / 2;
    const parentX = isAr ? leftX : rightX;

    // Subtle divider line above signatures
    ctx.strokeStyle = theme.isDark ? 'rgba(215,175,86,0.28)' : 'rgba(154,111,28,0.28)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pad + 110, sigBaseY - 68);
    ctx.lineTo(W - pad - 110, sigBaseY - 68);
    ctx.stroke();

    // Grandpa Hussam Al-Zahid Signature (LARGER, RICH EMERALD GREEN, HANDWRITTEN CALLIGRAPHY)
    ctx.textAlign = 'center';
    ctx.fillStyle = theme.mutedColor;
    ctx.font = `700 ${Math.round((isPortrait ? 22 : 18) * fontMultiplier)}px Cairo, system-ui, sans-serif`;
    ctx.fillText(isAr ? 'توقيع الجدّ بكل محبة' : 'Signed with love by', grandpaX, sigBaseY - 36);

    ctx.fillStyle = theme.grandpaSigColor;
    ctx.font = isAr
      ? `700 ${Math.round((isPortrait ? 52 : 46) * fontMultiplier)}px "Aref Ruqaa", serif`
      : `700 ${Math.round((isPortrait ? 48 : 42) * fontMultiplier)}px "Dancing Script", cursive`;
    ctx.fillText(isAr ? 'جدّو حسام الزاهد' : 'Grandpa Hussam Al-Zahid', grandpaX, sigBaseY + 18);

    // Delicate ink underline flourish under Grandpa's signature
    ctx.strokeStyle = theme.grandpaSigColor;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(grandpaX - 110, sigBaseY + 42);
    ctx.quadraticCurveTo(grandpaX, sigBaseY + 52, grandpaX + 110, sigBaseY + 40);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Parent / Guardian Signature (SLIGHTLY SMALLER, ROYAL INK BLUE, HANDWRITTEN CALLIGRAPHY)
    if (safeParent) {
      ctx.fillStyle = theme.mutedColor;
      ctx.font = `700 ${Math.round((isPortrait ? 21 : 17) * fontMultiplier)}px Cairo, system-ui, sans-serif`;
      ctx.fillText(
        isAr ? `توقيع ${roleLabel} الفخور بك` : `Proudly signed by ${roleLabel}`,
        parentX,
        sigBaseY - 36
      );

      ctx.fillStyle = theme.parentSigColor;
      ctx.font = isAr
        ? `700 ${Math.round((isPortrait ? 41 : 36) * fontMultiplier)}px "Aref Ruqaa", serif`
        : `700 ${Math.round((isPortrait ? 38 : 34) * fontMultiplier)}px "Dancing Script", cursive`;
      ctx.fillText(safeParent, parentX, sigBaseY + 16);

      ctx.strokeStyle = theme.parentSigColor;
      ctx.globalAlpha = 0.4;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(parentX - 88, sigBaseY + 38);
      ctx.quadraticCurveTo(parentX, sigBaseY + 46, parentX + 88, sigBaseY + 37);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // Center Date Stamp at Bottom
    ctx.fillStyle = theme.mutedColor;
    ctx.font = `700 ${Math.round((isPortrait ? 21 : 17) * fontMultiplier)}px Cairo, system-ui, sans-serif`;
    ctx.fillText(
      isAr ? `تاريخ الإصدار: ${today}` : `Issued on: ${today}`,
      W / 2,
      H - pad - 48
    );
  }, [
    activeTheme,
    aspect,
    childName,
    parentName,
    parentRole,
    activeMessage,
    storyTitle,
    storyMoral,
    starsCount,
    isAr,
    grandpaImg,
    childImg,
    photoZoom,
    photoOffsetX,
    photoOffsetY,
    fontMultiplier,
    fontsReadyTick,
  ]);

  useEffect(() => {
    if (!isOpen) return;
    drawCertificate();
  }, [isOpen, drawCertificate]);

  if (!isOpen) return null;

  const handlePhotoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressUploadedPhoto(file);
      setChildPhotoUrl(compressed);
      setPhotoZoom(1.15);
      setPhotoOffsetX(0);
      setPhotoOffsetY(0);
      setFeedback(
        isAr
          ? 'تم تحميل الصورة وضغطها بنجاح — اسحب الدائرة لتوسيط وجه البطل!'
          : 'Photo added & compressed — drag inside the circle to center the face!'
      );
    } catch {
      setFeedback(isAr ? 'تعذر قراءة الصورة المختارة' : 'Could not read selected image');
    } finally {
      e.target.value = '';
    }
  };

  const handleCirclePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!childPhotoUrl) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDraggingPhoto(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      ox: photoOffsetX,
      oy: photoOffsetY,
    };
  };

  const handleCirclePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingPhoto || !dragStartRef.current) return;
    const dx = (e.clientX - dragStartRef.current.x) / 72;
    const dy = (e.clientY - dragStartRef.current.y) / 72;
    setPhotoOffsetX(Math.max(-1, Math.min(1, dragStartRef.current.ox + dx)));
    setPhotoOffsetY(Math.max(-1, Math.min(1, dragStartRef.current.oy + dy)));
  };

  const handleCirclePointerUp = () => {
    setDraggingPhoto(false);
    dragStartRef.current = null;
  };

  const archiveToChildAlbum = (canvas: HTMLCanvasElement) => {
    try {
      const thumb = compressCertificateCanvas(canvas);
      const roleLabel = getRoleLabel(parentRole, isAr);
      addHeroCertificateToAlbum({
        childName: childName.trim() || (isAr ? 'بطل براعم الزاهد' : 'Al-Zahid Buds Hero'),
        storyTitle: storyTitle || (isAr ? 'براعم الزاهد' : 'Al-Zahid Buds'),
        parentSignature: parentName.trim() ? `${roleLabel} ${parentName.trim()}` : undefined,
        starsCount,
        imageDataUrl: thumb,
        aspect,
      });
    } catch {
      // non-blocking archive
    }
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setBusy(true);
    try {
      archiveToChildAlbum(canvas);
      const link = document.createElement('a');
      const slug = (childName.trim() || 'hero').replace(/\s+/g, '_');
      link.download = `Braaem_AlZahed_Certificate_${slug}_${aspect.replace(':', 'x')}.png`;
      link.href = canvas.toDataURL('image/png', 1.0);
      link.click();
      setFeedback(
        isAr
          ? 'تم حفظ الشهادة على جهازك وفي ألبوم الشهادات بنجاح!'
          : 'Certificate saved to your device & Hero Album!'
      );
    } finally {
      setBusy(false);
    }
  };

  const handleShare = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setBusy(true);
    try {
      archiveToChildAlbum(canvas);
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((b) => resolve(b), 'image/png', 1.0)
      );
      if (blob && typeof navigator !== 'undefined' && navigator.share) {
        const file = new File([blob], 'Braaem_AlZahed_Hero_Certificate.png', {
          type: 'image/png',
        });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: isAr ? 'شهادة بطل براعم الزاهد' : 'Al-Zahid Buds Hero Certificate',
            text: isAr
              ? `شهادة تقدير للبطل ${childName.trim() || 'بطل براعم الزاهد'} من جدّو حسام الزاهد!`
              : `Hero Certificate for ${childName.trim() || 'Al-Zahid Buds Hero'} from Grandpa Hussam Al-Zahid!`,
            files: [file],
          });
          setFeedback(isAr ? 'تمت مشاركة الشهادة وحفظها في الألبوم!' : 'Certificate shared & saved to Album!');
          return;
        }
      }
      handleDownload();
    } catch {
      // user cancelled share
    } finally {
      setBusy(false);
    }
  };

  const handlePrint = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    archiveToChildAlbum(canvas);
    const dataUrl = canvas.toDataURL('image/png', 1.0);
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);
    const doc = iframe.contentWindow?.document;
    if (!doc) {
      document.body.removeChild(iframe);
      return;
    }
    const pageRule = aspect === '9:16' ? 'portrait' : 'landscape';
    doc.open();
    doc.write(`<!doctype html><html><head><title>Braaem Al-Zahid Certificate</title>
      <style>
        @page { size: ${pageRule}; margin: 0.4cm; }
        body { margin: 0; display: flex; align-items: center; justify-content: center; min-height: 100vh; background: #fff; }
        img { max-width: 100%; max-height: 98vh; object-fit: contain; }
      </style></head><body><img src="${dataUrl}" /></body></html>`);
    doc.close();
    window.setTimeout(() => {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
      window.setTimeout(() => {
        if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
      }, 1500);
    }, 260);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? 'استوديو شهادة بطل براعم الزاهد' : 'Al-Zahid Buds Hero Certificate Studio'}
    >
      <div className="w-full max-w-4xl rounded-3xl border border-[#C9A24B]/60 bg-[var(--bg-surface)] shadow-2xl overflow-hidden my-auto max-h-[94vh] flex flex-col">
        {/* Top Modal Header */}
        <div className="px-4 sm:px-5 py-3.5 bg-gradient-to-r from-[#133A2C] via-[#1B4A37] to-[#133A2C] text-white flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-[#C9A24B]/20 border border-[#C9A24B]/60 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-[#F2D58B]" />
            </span>
            <div className="min-w-0">
              <h3 className="font-editorial text-sm sm:text-base font-extrabold break-words leading-snug">
                {isAr ? 'استوديو شهادة بطل براعم الزاهد' : 'Al-Zahid Buds Hero Certificate Studio'}
              </h3>
              <p className="text-[11px] text-white/80 break-words leading-snug">
                {isAr
                  ? 'مخصص وآمن للأطفال — باسم البطل وتوقيع جدّو حسام والوالدين'
                  : '100% kid-safe designer with child photo & dual signatures'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="w-9 h-9 rounded-xl bg-white/15 hover:bg-white/25 inline-flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Switcher Tabs: Quick Certificate vs Full Designer */}
        <div className="px-4 sm:px-5 pt-3 pb-2 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 flex items-center justify-between gap-2 shrink-0 flex-wrap">
          <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
            <button
              type="button"
              onClick={() => setActiveTab('quick')}
              className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                activeTab === 'quick'
                  ? 'bg-[#2D5A27] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>{isAr ? 'شهادة سريعة' : 'Quick Certificate'}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('designer')}
              className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                activeTab === 'designer'
                  ? 'bg-[#2D5A27] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{isAr ? 'تخصيص وتصميم الشهادة' : 'Customize & Design'}</span>
            </button>
          </div>

          {/* Aspect Ratio Toggle (16:9 Landscape vs 9:16 Mobile Story) */}
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
            <button
              type="button"
              onClick={() => setAspect('16:9')}
              className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-extrabold cursor-pointer ${
                aspect === '16:9'
                  ? 'bg-[#133A2C] text-[#F2D58B]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              {isAr ? 'أفقي 16:9' : '16:9 Landscape'}
            </button>
            <button
              type="button"
              onClick={() => setAspect('9:16')}
              className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-extrabold cursor-pointer ${
                aspect === '9:16'
                  ? 'bg-[#133A2C] text-[#F2D58B]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              {isAr ? 'طولي 9:16' : '9:16 Portrait'}
            </button>
          </div>
        </div>

        {/* Scrollable Workspace */}
        <div ref={bodyScrollRef} className="p-4 sm:p-5 overflow-y-auto zahed-scroll-contain flex-1 space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            {/* LEFT / TOP: Live Canvas Preview */}
            <div className={`${activeTab === 'designer' ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-3`}>
              <div className="rounded-2xl border border-[#C9A24B]/45 overflow-hidden bg-[#0E1E18]/10 dark:bg-black/30 p-2 sm:p-3 flex items-center justify-center">
                <canvas
                  ref={canvasRef}
                  className={`${
                    aspect === '9:16'
                      ? 'max-h-[460px] w-auto'
                      : 'w-full h-auto max-h-[440px]'
                  } rounded-xl shadow-md block object-contain`}
                />
              </div>

              {/* Quick Name Bar (visible in Quick Mode for ultra-fast generation) */}
              {activeTab === 'quick' && (
                <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/80 p-3.5 space-y-3">
                  {familySnapshot.children.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-bold text-[var(--text-secondary)]">
                        {isAr ? 'اختر من أبناء العائلة:' : 'Pick from family:'}
                      </span>
                      {familySnapshot.children.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setChildName(c.name)}
                          className={`min-h-[30px] px-2.5 py-1 rounded-lg border text-xs font-extrabold cursor-pointer transition-colors ${
                            childName.trim() === c.name
                              ? 'bg-[#2D5A27] border-[#2D5A27] text-white'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[#C9A24B]'
                          }`}
                        >
                          {c.name}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <label className="space-y-1">
                      <span className="text-[11px] font-extrabold text-[var(--text-secondary)]">
                        {isAr ? 'اسم البطل أو البطلة' : "Child's Name"}
                      </span>
                      <input
                        type="text"
                        value={childName}
                        onChange={(e) => setChildName(e.target.value)}
                        maxLength={40}
                        placeholder={isAr ? 'اكتب اسم الطفل هنا...' : 'Enter child name...'}
                        className="w-full min-h-[40px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-sm font-bold text-[var(--text-primary)] focus:outline-none focus:border-[#C9A24B]"
                      />
                    </label>

                    <label className="space-y-1">
                      <span className="text-[11px] font-extrabold text-[var(--text-secondary)]">
                        {isAr ? `اسم ${getRoleLabel(parentRole, true)} (اختياري للتوقيع)` : `${getRoleLabel(parentRole, false)}'s Name (optional)`}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <select
                          value={parentRole}
                          onChange={(e) => setParentRole(e.target.value as ParentRoleKey)}
                          aria-label={isAr ? 'صفة ولي الأمر' : 'Parent role'}
                          className="min-h-[40px] px-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-extrabold text-[var(--text-primary)]"
                        >
                          <option value="dad">{isAr ? 'بابا' : 'Dad'}</option>
                          <option value="mom">{isAr ? 'ماما' : 'Mom'}</option>
                          <option value="grandpa">{isAr ? 'جدّو' : 'Grandpa'}</option>
                          <option value="grandma">{isAr ? 'تيتة' : 'Grandma'}</option>
                        </select>
                        <input
                          type="text"
                          value={parentName}
                          onChange={(e) => setParentName(e.target.value)}
                          maxLength={36}
                          placeholder={isAr ? 'اسم الأب أو الأم...' : 'Parent name...'}
                          className="flex-1 min-w-0 min-h-[40px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-sm font-bold text-[var(--text-primary)] focus:outline-none focus:border-[#C9A24B]"
                        />
                      </div>
                    </label>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveTab('designer')}
                      className="text-xs font-extrabold text-[#2D5A27] dark:text-[#F0CB75] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Palette className="w-3.5 h-3.5" />
                      <span>
                        {isAr
                          ? 'أضف صورة الطفل وعدّل الإطار والرسالة وحجم الخط ←'
                          : 'Add child photo, frame style, message & font size →'}
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT / DESIGNER PANEL */}
            {activeTab === 'designer' && (
              <div className="lg:col-span-5 space-y-3.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 p-3.5">
                {/* 1. Child & Family Picker */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-[var(--text-primary)]">
                    <UserCheck className="w-4 h-4 text-[#2D5A27] dark:text-[#F0CB75]" />
                    <span>{isAr ? '١. اسم البطل والوالدين' : '1. Child & Parent Names'}</span>
                  </div>

                  {familySnapshot.children.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {familySnapshot.children.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setChildName(c.name)}
                          className={`min-h-[28px] px-2.5 py-0.5 rounded-lg border text-[11px] font-extrabold cursor-pointer ${
                            childName.trim() === c.name
                              ? 'bg-[#2D5A27] border-[#2D5A27] text-white'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                          }`}
                        >
                          {c.name}
                        </button>
                      ))}
                    </div>
                  )}

                  <input
                    type="text"
                    value={childName}
                    onChange={(e) => setChildName(e.target.value)}
                    maxLength={40}
                    placeholder={isAr ? 'اكتب اسم البطل أو البطلة (يُكتب بخط كوفي مميز)' : "Enter child's name..."}
                    className="w-full min-h-[40px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-sm font-bold text-[var(--text-primary)] focus:outline-none focus:border-[#C9A24B]"
                  />

                  <div className="grid grid-cols-4 gap-1">
                    {(['dad', 'mom', 'grandpa', 'grandma'] as ParentRoleKey[]).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => {
                          setParentRole(r);
                          if (r === 'dad' && familySnapshot.dadName && !parentName.trim()) {
                            setParentName(familySnapshot.dadName);
                          } else if (r === 'mom' && familySnapshot.momName && !parentName.trim()) {
                            setParentName(familySnapshot.momName);
                          }
                        }}
                        className={`min-h-[32px] rounded-lg border text-[11px] font-extrabold cursor-pointer ${
                          parentRole === r
                            ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                        }`}
                      >
                        {getRoleLabel(r, isAr)}
                      </button>
                    ))}
                  </div>

                  <input
                    type="text"
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    maxLength={36}
                    placeholder={
                      isAr
                        ? `اسم ${getRoleLabel(parentRole, true)} (يظهر كتوقيع أزرق أنيق)`
                        : `${getRoleLabel(parentRole, false)}'s name (blue ink signature)`
                    }
                    className="w-full min-h-[38px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] focus:outline-none focus:border-[#C9A24B]"
                  />
                </div>

                {/* 2. Child Photo Upload + Interactive Circle Face Framing */}
                <div className="space-y-2 pt-2 border-t border-[var(--border-hairline)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--text-primary)]">
                      <Camera className="w-4 h-4 text-[#2D5A27] dark:text-[#F0CB75]" />
                      <span>{isAr ? '٢. صورة البطل داخل الدائرة' : '2. Child Photo in Circle'}</span>
                    </span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoSelect}
                      className="hidden"
                    />
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="min-h-[30px] px-2.5 py-1 rounded-lg bg-[#2D5A27] text-white text-[11px] font-extrabold cursor-pointer"
                      >
                        {childPhotoUrl
                          ? isAr
                            ? 'تغيير الصورة'
                            : 'Change'
                          : isAr
                            ? 'إضافة صورة'
                            : 'Upload Photo'}
                      </button>
                      {childPhotoUrl && (
                        <button
                          type="button"
                          onClick={() => {
                            setChildPhotoUrl(null);
                            setPhotoZoom(1.15);
                            setPhotoOffsetX(0);
                            setPhotoOffsetY(0);
                          }}
                          aria-label={isAr ? 'إزالة الصورة' : 'Remove photo'}
                          className="min-h-[30px] px-2 rounded-lg border border-rose-500/40 text-rose-600 dark:text-rose-400 text-[11px] font-bold cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {childPhotoUrl && (
                    <div className="rounded-xl border border-[#C9A24B]/45 bg-[var(--bg-surface)] p-2.5 flex items-center gap-3">
                      {/* Interactive drag-to-frame circular pad */}
                      <div
                        onPointerDown={handleCirclePointerDown}
                        onPointerMove={handleCirclePointerMove}
                        onPointerUp={handleCirclePointerUp}
                        onPointerCancel={handleCirclePointerUp}
                        className="relative w-20 h-20 rounded-full border-2 border-[#C9A24B] overflow-hidden shrink-0 cursor-grab active:cursor-grabbing touch-none bg-black/10 select-none"
                        title={isAr ? 'اسحب لتوسيط الوجه' : 'Drag to center face'}
                      >
                        <img
                          src={childPhotoUrl}
                          alt=""
                          draggable={false}
                          className="w-full h-full object-cover pointer-events-none"
                          style={{
                            transform: `translate(${photoOffsetX * 35}%, ${photoOffsetY * 35}%) scale(${photoZoom})`,
                          }}
                        />
                        <span className="absolute bottom-0.5 inset-x-0 flex justify-center pointer-events-none">
                          <span className="px-1.5 py-0.5 rounded-full bg-black/55 text-white text-[9px] font-bold inline-flex items-center gap-0.5">
                            <Move className="w-2.5 h-2.5" />
                            {isAr ? 'اسحب' : 'Drag'}
                          </span>
                        </span>
                      </div>

                      <div className="flex-1 space-y-1.5 min-w-0">
                        <div className="flex items-center justify-between text-[11px] font-bold text-[var(--text-secondary)]">
                          <span className="inline-flex items-center gap-1">
                            <ZoomIn className="w-3 h-3" />
                            {isAr ? 'تكبير وتوسيط الوجه' : 'Zoom & Center'}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setPhotoZoom(1.15);
                              setPhotoOffsetX(0);
                              setPhotoOffsetY(0);
                            }}
                            className="text-[10px] font-extrabold text-[#2D5A27] dark:text-[#F0CB75] hover:underline inline-flex items-center gap-0.5 cursor-pointer"
                          >
                            <RotateCcw className="w-2.5 h-2.5" />
                            {isAr ? 'ضبط' : 'Reset'}
                          </button>
                        </div>
                        <input
                          type="range"
                          min={1}
                          max={2.4}
                          step={0.05}
                          value={photoZoom}
                          onChange={(e) => setPhotoZoom(Number(e.target.value))}
                          className="w-full accent-[#2D5A27] dark:accent-[#C9A24B]"
                        />
                        <p className="text-[10px] text-[var(--text-secondary)] leading-tight">
                          {isAr
                            ? 'اسحب داخل الدائرة لوضع وجه الطفل في المنتصف تماماً'
                            : 'Drag inside the circle to frame the face cleanly'}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* 3. Certificate Frame Designs & Font Scale */}
                <div className="space-y-2 pt-2 border-t border-[var(--border-hairline)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--text-primary)]">
                      <Palette className="w-4 h-4 text-[#2D5A27] dark:text-[#F0CB75]" />
                      <span>{isAr ? '٣. تصميم الإطار والخط' : '3. Frame & Font Size'}</span>
                    </span>

                    <div className="inline-flex items-center gap-1">
                      <Type className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
                      {(['sm', 'md', 'lg'] as FontScalePreset[]).map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setFontScale(sz)}
                          className={`min-h-[26px] px-2 rounded-md border text-[10px] font-extrabold cursor-pointer ${
                            fontScale === sz
                              ? 'bg-[#2D5A27] border-[#2D5A27] text-white'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                          }`}
                        >
                          {sz === 'sm'
                            ? isAr
                              ? 'صغير'
                              : 'S'
                            : sz === 'md'
                              ? isAr
                                ? 'وسط'
                                : 'M'
                              : isAr
                                ? 'كبير'
                                : 'L'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5">
                    {CERTIFICATE_THEMES.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setThemeId(t.id)}
                        className={`min-h-[36px] px-2.5 py-1.5 rounded-xl border text-xs font-extrabold flex items-center gap-2 cursor-pointer transition-colors ${
                          themeId === t.id
                            ? 'border-[#C9A24B] bg-[#C9A24B]/15 text-[var(--text-primary)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-white/60 shrink-0"
                          style={{ backgroundColor: t.swatch }}
                        />
                        <span className="break-words leading-snug">{isAr ? t.labelAr : t.labelEn}</span>
                        {themeId === t.id && (
                          <Check className="w-3.5 h-3.5 ms-auto text-[#2D5A27] dark:text-[#F0CB75] shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4. Warm Personalized Message from Grandpa Hussam */}
                <div className="space-y-1.5 pt-2 border-t border-[var(--border-hairline)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--text-primary)]">
                      <Award className="w-4 h-4 text-[#C9A24B]" />
                      <span>{isAr ? '٤. رسالة جدّو حسام للبطل' : "4. Grandpa's Message"}</span>
                    </span>
                    {messageTouched && (
                      <button
                        type="button"
                        onClick={() => {
                          setMessageTouched(false);
                          setCustomMessage('');
                        }}
                        className="text-[11px] font-extrabold text-[#2D5A27] dark:text-[#F0CB75] hover:underline cursor-pointer"
                      >
                        {isAr ? 'استعادة التلقائي' : 'Reset Auto'}
                      </button>
                    )}
                  </div>
                  <textarea
                    rows={3}
                    value={messageTouched ? customMessage : activeMessage}
                    onChange={(e) => {
                      setMessageTouched(true);
                      setCustomMessage(e.target.value);
                    }}
                    maxLength={220}
                    className="w-full p-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-primary)] leading-relaxed focus:outline-none focus:border-[#C9A24B] resize-none"
                  />
                </div>
              </div>
            )}
          </div>

          {feedback && (
            <div className="px-3.5 py-2 rounded-xl bg-emerald-600/12 border border-emerald-600/35 text-xs font-extrabold text-emerald-700 dark:text-emerald-300 text-center">
              {feedback}
            </div>
          )}
        </div>

        {/* Bottom Action Footer: Save to Device / Share / Print */}
        <div className="px-4 sm:px-5 py-3.5 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/85 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={busy}
              onClick={handleDownload}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-[#2D5A27] hover:bg-[#23471E] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-white text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>{isAr ? 'حفظ الشهادة على الجهاز' : 'Save to Device'}</span>
            </button>

            <button
              type="button"
              disabled={busy}
              onClick={handleShare}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-[#C9A24B] bg-[var(--bg-surface)] text-[var(--text-primary)] text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer hover:bg-[#C9A24B]/12 disabled:opacity-50"
            >
              <Share2 className="w-4 h-4 shrink-0 text-[#9A6F1C] dark:text-[#F0CB75]" />
              <span>{isAr ? 'مشاركة الشهادة' : 'Share'}</span>
            </button>

            <button
              type="button"
              disabled={busy}
              onClick={handlePrint}
              className="min-h-[42px] px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer hover:border-[#C9A24B] disabled:opacity-50"
            >
              <Printer className="w-4 h-4 shrink-0" />
              <span>{isAr ? 'طباعة' : 'Print'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            {isAr ? 'إغلاق' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
