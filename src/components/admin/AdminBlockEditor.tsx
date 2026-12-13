import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Copy,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useCms } from '../../context/CmsContext';
import { ENCYCLOPEDIAS } from '../../data/encyclopedias';
import { SCHOLARS_ENCYCLOPEDIAS } from '../../data/scholarsRegistry';
import { SmartVideoPlayer } from '../SmartVideoPlayer';
import type {
  CmsBlock,
  CmsBlockType,
  CmsButtonColor,
  CmsButtonConfig,
  CmsButtonIcon,
  CmsButtonVariant,
  Language,
} from '../../types/zahed';

const BLOCK_CATALOG: { type: CmsBlockType; ar: string; en: string }[] = [
  { type: 'hero', ar: 'بانر رئيسي', en: 'Hero Banner' },
  { type: 'text', ar: 'نص تحريري', en: 'Editorial Text' },
  { type: 'image', ar: 'صورة مضغوطة', en: 'Image' },
  { type: 'gallery', ar: 'معرض صور', en: 'Image Gallery' },
  { type: 'buttons', ar: 'مجموعة أزرار', en: 'Button Group' },
  { type: 'cards', ar: 'بطاقات', en: 'Cards Grid' },
  { type: 'faq', ar: 'أسئلة شائعة', en: 'FAQ Accordion' },
  { type: 'video', ar: 'فيديو مضمّن', en: 'Smart Video' },
  { type: 'highlight', ar: 'شريط مميز', en: 'Highlight Strip' },
  { type: 'counter', ar: 'عدّاد أرقام', en: 'Stats Counter' },
  { type: 'cta', ar: 'دعوة للاشتراك / إجراء', en: 'Call to Action' },
];

export function createEmptyBlock(type: CmsBlockType): CmsBlock {
  const id = `blk_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  switch (type) {
    case 'hero':
      return {
        id,
        type,
        visible: true,
        kickerAr: 'عنوان فرعي مميز',
        kickerEn: 'Featured Kicker',
        headingAr: 'عنوان البانر الرئيسي',
        headingEn: 'Hero Banner Title',
        bodyAr: 'وصف قصير وواضح يرحّب بالقارئ ويدعوه للاستكشاف.',
        bodyEn: 'A warm, concise introduction inviting readers to explore.',
        buttons: [
          {
            id: `btn_${Date.now()}`,
            labelAr: 'استكشف الآن',
            labelEn: 'Explore Now',
            href: '#/search',
            color: 'petrol',
            variant: 'solid',
            icon: 'arrow',
          },
        ],
      };
    case 'text':
      return {
        id,
        type,
        visible: true,
        headingAr: 'عنوان القسم النصي',
        headingEn: 'Section Heading',
        bodyAr: 'اكتب النص التعريفي هنا بالعربية...',
        bodyEn: 'Write the editorial text in English here...',
      };
    case 'image':
      return {
        id,
        type,
        visible: true,
        headingAr: 'عنوان الصورة (اختياري)',
        headingEn: 'Image Caption (optional)',
        imageUrl: '',
        imageAltAr: '',
        imageAltEn: '',
        imageSize: 'lg',
        imageAlign: 'center',
      };
    case 'gallery':
      return {
        id,
        type,
        visible: true,
        headingAr: 'معرض الصور',
        headingEn: 'Photo Gallery',
        gallery: [],
      };
    case 'buttons':
      return {
        id,
        type,
        visible: true,
        headingAr: 'روابط سريعة',
        headingEn: 'Quick Actions',
        buttons: [
          {
            id: `btn_${Date.now()}`,
            labelAr: 'افتح البحث الشامل',
            labelEn: 'Open Global Search',
            href: '#/search',
            color: 'petrol',
            variant: 'solid',
            icon: 'search',
          },
        ],
      };
    case 'cards':
      return {
        id,
        type,
        visible: true,
        headingAr: 'أبرز المحاور',
        headingEn: 'Key Highlights',
        cards: [
          {
            id: `crd_${Date.now()}_1`,
            titleAr: 'البطاقة الأولى',
            titleEn: 'First Card',
            bodyAr: 'وصف مختصر وواضح للفكرة أو القسم.',
            bodyEn: 'Brief description for this highlight.',
            link: '#/search',
          },
          {
            id: `crd_${Date.now()}_2`,
            titleAr: 'البطاقة الثانية',
            titleEn: 'Second Card',
            bodyAr: 'وصف مختصر وواضح للفكرة أو القسم.',
            bodyEn: 'Brief description for this highlight.',
            link: '#/methodology',
          },
        ],
      };
    case 'faq':
      return {
        id,
        type,
        visible: true,
        headingAr: 'الأسئلة الشائعة',
        headingEn: 'Frequently Asked Questions',
        faqs: [
          {
            id: `faq_${Date.now()}`,
            questionAr: 'كيف تُوثَّق المواد في موسوعة الزاهد؟',
            questionEn: 'How are materials verified in Al-Zahid?',
            answerAr: 'كل مادة تمر بمراجعة علمية وتُعرض مع مصدرها الأصلي الواضح.',
            answerEn: 'Every entry undergoes scholarly review and cites its primary source.',
          },
        ],
      };
    case 'video':
      return {
        id,
        type,
        visible: true,
        headingAr: 'فيديو تعريفي',
        headingEn: 'Featured Video',
        videoUrl: '',
        videoCaptionAr: 'الصق رابط يوتيوب عادي أو Shorts أو Vimeo ليُعرض داخل الصفحة مباشرة.',
        videoCaptionEn: 'Paste a YouTube, YouTube Shorts, or Vimeo link to embed directly in-page.',
      };
    case 'highlight':
      return {
        id,
        type,
        visible: true,
        tone: 'gold',
        headingAr: 'تنبيه أو رسالة مميزة',
        headingEn: 'Featured Notice',
        bodyAr: 'نص موجز يبرز فكرة مهمة أو إعلاناً هادئاً للقارئ.',
        bodyEn: 'A short notice highlighting an important announcement.',
      };
    case 'counter':
      return {
        id,
        type,
        visible: true,
        headingAr: 'أرقام من الموسوعة',
        headingEn: 'Encyclopedia at a Glance',
        counters: [
          {
            id: `cnt_${Date.now()}_1`,
            value: String(ENCYCLOPEDIAS.length + SCHOLARS_ENCYCLOPEDIAS.length),
            labelAr: 'موسوعة متخصصة',
            labelEn: 'Encyclopedias',
          },
          { id: `cnt_${Date.now()}_2`, value: '100+', labelAr: 'قسماً وفرعاً', labelEn: 'Branches' },
          { id: `cnt_${Date.now()}_3`, value: '5', labelAr: 'طبقات توثيق', labelEn: 'Knowledge Layers' },
          { id: `cnt_${Date.now()}_4`, value: '9', labelAr: 'لغات عالمية', labelEn: 'Languages' },
        ],
      };
    case 'cta':
      return {
        id,
        type,
        visible: true,
        kickerAr: 'انضم إلينا',
        kickerEn: 'Join Al-Zahid',
        headingAr: 'احفظ مكتبتك وتذكيراتك الشخصية في حسابك',
        headingEn: 'Save your library and study reminders in your account',
        bodyAr: 'أنشئ حساباً مجانياً لمزامنة مفضلاتك ومهامك عبر جميع أجهزتك.',
        bodyEn: 'Create a free account to sync bookmarks and study tasks across devices.',
        buttons: [
          {
            id: `btn_${Date.now()}`,
            labelAr: 'أنشئ حسابك الآن',
            labelEn: 'Create Account',
            href: '#/account',
            color: 'gold',
            variant: 'solid',
            icon: 'user',
          },
        ],
      };
  }
}

interface AdminBlockEditorProps {
  blocks: CmsBlock[];
  onChange: (nextBlocks: CmsBlock[]) => void;
  editLang: Language;
}

export const AdminBlockEditor: React.FC<AdminBlockEditorProps> = ({
  blocks,
  onChange,
  editLang,
}) => {
  const { lang } = useApp();
  const { mediaLibrary, uploadCompressedMedia } = useCms();
  const isAr = lang === 'ar';
  const [uploadingBlockId, setUploadingBlockId] = useState<string | null>(null);
  const [mediaPickerForBlockId, setMediaPickerForBlockId] = useState<string | null>(null);

  const addBlock = (type: CmsBlockType) => {
    onChange([...blocks, createEmptyBlock(type)]);
  };

  const updateBlock = (id: string, patch: Partial<CmsBlock>) => {
    onChange(blocks.map((b) => (b.id === id ? { ...b, ...patch } : b)));
  };

  const moveBlock = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= blocks.length) return;
    const copy = [...blocks];
    const [item] = copy.splice(index, 1);
    copy.splice(target, 0, item);
    onChange(copy);
  };

  const duplicateBlock = (block: CmsBlock) => {
    const cloned: CmsBlock = {
      ...JSON.parse(JSON.stringify(block)),
      id: `blk_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    };
    onChange([...blocks, cloned]);
  };

  const deleteBlock = (id: string) => {
    onChange(blocks.filter((b) => b.id !== id));
  };

  const handleQuickImageUpload = async (
    block: CmsBlock,
    file: File,
    appendToGallery = false
  ) => {
    setUploadingBlockId(block.id);
    try {
      const saved = await uploadCompressedMedia(file, block.headingAr || '', block.headingEn || '');
      if (appendToGallery) {
        const nextGallery = [
          ...(block.gallery || []),
          {
            id: `gal_${Date.now()}`,
            url: saved.url,
            captionAr: saved.name,
            captionEn: saved.name,
          },
        ];
        updateBlock(block.id, { gallery: nextGallery });
      } else {
        updateBlock(block.id, { imageUrl: saved.url });
      }
    } finally {
      setUploadingBlockId(null);
    }
  };

  const updateButtons = (block: CmsBlock, nextButtons: CmsButtonConfig[]) => {
    updateBlock(block.id, { buttons: nextButtons });
  };

  return (
    <div className="space-y-5">
      {/* Add Block Palette */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2.5">
        <div className="text-xs font-bold text-[var(--text-primary)]">
          {isAr ? 'أضف كتلة جديدة إلى الصفحة (١١ نوعاً جاهزاً):' : 'Add a new block (11 types):'}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {BLOCK_CATALOG.map((item) => (
            <button
              key={item.type}
              type="button"
              onClick={() => addBlock(item.type)}
              className="min-h-[34px] px-2.5 py-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] text-xs font-medium text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
              <span>{isAr ? item.ar : item.en}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Blocks List */}
      {blocks.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--border-strong)] p-6 text-center text-xs text-[var(--text-muted)]">
          {isAr
            ? 'لا توجد كتل مضافة لهذه الصفحة بعد. اختر أي كتلة من الأعلى للبدء.'
            : 'No blocks added yet. Pick any block type above to start building.'}
        </div>
      ) : (
        <div className="space-y-4">
          {blocks.map((block, index) => {
            const meta = BLOCK_CATALOG.find((c) => c.type === block.type);
            return (
              <div
                key={block.id}
                className={`rounded-xl border p-4 space-y-4 ${
                  block.visible
                    ? 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
                    : 'border-dashed border-[var(--border-strong)] bg-[var(--bg-canvas)]/50 opacity-75'
                }`}
              >
                {/* Block Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-hairline)]">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    <span className="tabular-nums text-[var(--text-muted)]">#{index + 1}</span>
                    <span>{isAr ? meta?.ar : meta?.en}</span>
                    <span className="text-[11px] font-normal text-[var(--text-muted)]">
                      ({editLang === 'ar' ? 'تحرير العربية' : 'Editing English'})
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveBlock(index, -1)}
                      disabled={index === 0}
                      title={isAr ? 'تحريك لأعلى' : 'Move up'}
                      className="p-1.5 rounded-md border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-35 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveBlock(index, 1)}
                      disabled={index === blocks.length - 1}
                      title={isAr ? 'تحريك لأسفل' : 'Move down'}
                      className="p-1.5 rounded-md border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-35 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => updateBlock(block.id, { visible: !block.visible })}
                      title={block.visible ? (isAr ? 'إخفاء' : 'Hide') : isAr ? 'إظهار' : 'Show'}
                      className="p-1.5 rounded-md border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      {block.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => duplicateBlock(block)}
                      title={isAr ? 'تكرار الكتلة' : 'Duplicate'}
                      className="p-1.5 rounded-md border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteBlock(block.id)}
                      title={isAr ? 'حذف الكتلة' : 'Delete'}
                      className="p-1.5 rounded-md border border-[var(--border-hairline)] text-[var(--status-alert)] hover:bg-[var(--bg-surface)] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Common Heading / Kicker / Body Fields for active editLang */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {(block.type === 'hero' || block.type === 'text' || block.type === 'cta') && (
                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-[var(--text-muted)]">
                        {editLang === 'ar' ? 'عنوان فرعي صغير (عربي)' : 'Kicker (English)'}
                      </label>
                      <input
                        type="text"
                        value={editLang === 'ar' ? block.kickerAr || '' : block.kickerEn || ''}
                        onChange={(e) =>
                          updateBlock(
                            block.id,
                            editLang === 'ar'
                              ? { kickerAr: e.target.value }
                              : { kickerEn: e.target.value }
                          )
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs text-[var(--text-primary)]"
                      />
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-[var(--text-muted)]">
                      {editLang === 'ar' ? 'العنوان (عربي)' : 'Heading (English)'}
                    </label>
                    <input
                      type="text"
                      value={editLang === 'ar' ? block.headingAr || '' : block.headingEn || ''}
                      onChange={(e) =>
                        updateBlock(
                          block.id,
                          editLang === 'ar'
                            ? { headingAr: e.target.value }
                            : { headingEn: e.target.value }
                        )
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs text-[var(--text-primary)]"
                    />
                  </div>
                </div>

                {(block.type === 'hero' ||
                  block.type === 'text' ||
                  block.type === 'image' ||
                  block.type === 'highlight' ||
                  block.type === 'cta') && (
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-[var(--text-muted)]">
                      {editLang === 'ar' ? 'النص / الوصف (عربي)' : 'Body / Description (English)'}
                    </label>
                    <textarea
                      rows={2}
                      value={editLang === 'ar' ? block.bodyAr || '' : block.bodyEn || ''}
                      onChange={(e) =>
                        updateBlock(
                          block.id,
                          editLang === 'ar' ? { bodyAr: e.target.value } : { bodyEn: e.target.value }
                        )
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs text-[var(--text-primary)]"
                    />
                  </div>
                )}

                {/* Highlight Tone */}
                {block.type === 'highlight' && (
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-[var(--text-muted)]">
                      {isAr ? 'لون الشريط:' : 'Strip Tone:'}
                    </span>
                    {(['petrol', 'gold', 'olive', 'sand'] as const).map((tone) => (
                      <button
                        key={tone}
                        type="button"
                        onClick={() => updateBlock(block.id, { tone })}
                        className={`px-2.5 py-1 rounded-md border text-xs cursor-pointer ${
                          block.tone === tone
                            ? 'border-[var(--accent-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                        }`}
                      >
                        {tone}
                      </button>
                    ))}
                  </div>
                )}

                {/* Image Controls (image or hero) */}
                {(block.type === 'image' || block.type === 'hero') && (
                  <div className="space-y-3 pt-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        dir="ltr"
                        placeholder="https://... or pick from Media Library"
                        value={block.imageUrl || ''}
                        onChange={(e) => updateBlock(block.id, { imageUrl: e.target.value })}
                        className="flex-1 min-w-[200px] px-3 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs text-[var(--text-primary)]"
                      />
                      <label className="min-h-[34px] px-3 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        <span>
                          {uploadingBlockId === block.id
                            ? isAr
                              ? 'جاري الضغط...'
                              : 'Compressing...'
                            : isAr
                              ? 'رفع مضغوط'
                              : 'Upload'}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleQuickImageUpload(block, f, false);
                            e.target.value = '';
                          }}
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setMediaPickerForBlockId(
                            mediaPickerForBlockId === block.id ? null : block.id
                          )
                        }
                        className="min-h-[34px] px-3 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <ImageIcon className="w-3.5 h-3.5" />
                        <span>{isAr ? 'مكتبة الوسائط' : 'Media Library'}</span>
                      </button>
                    </div>

                    {mediaPickerForBlockId === block.id && (
                      <div className="rounded-lg border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-3 space-y-2">
                        <div className="text-[11px] font-semibold text-[var(--text-muted)]">
                          {isAr ? 'اختر صورة من مكتبة الوسائط:' : 'Pick from Media Library:'}
                        </div>
                        {mediaLibrary.length === 0 ? (
                          <p className="text-xs text-[var(--text-muted)]">
                            {isAr ? 'مكتبة الوسائط فارغة بعد.' : 'Media library is empty.'}
                          </p>
                        ) : (
                          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                            {mediaLibrary.map((m) => (
                              <button
                                key={m.id}
                                type="button"
                                onClick={() => {
                                  updateBlock(block.id, { imageUrl: m.url });
                                  setMediaPickerForBlockId(null);
                                }}
                                className="rounded-lg overflow-hidden border border-[var(--border-hairline)] hover:border-[var(--accent-gold)] cursor-pointer"
                              >
                                <img
                                  src={m.url}
                                  alt={m.name}
                                  className="w-full h-14 object-cover"
                                />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {block.type === 'image' && (
                      <div className="flex flex-wrap items-center gap-4 text-xs">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[var(--text-muted)]">{isAr ? 'الحجم:' : 'Size:'}</span>
                          {(['sm', 'md', 'lg', 'full'] as const).map((sz) => (
                            <button
                              key={sz}
                              type="button"
                              onClick={() => updateBlock(block.id, { imageSize: sz })}
                              className={`px-2 py-0.5 rounded border cursor-pointer ${
                                (block.imageSize || 'lg') === sz
                                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-[var(--zahed-petrol)]'
                                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
                              }`}
                            >
                              {sz.toUpperCase()}
                            </button>
                          ))}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[var(--text-muted)]">{isAr ? 'الموضع:' : 'Align:'}</span>
                          {(['start', 'center', 'end'] as const).map((al) => (
                            <button
                              key={al}
                              type="button"
                              onClick={() => updateBlock(block.id, { imageAlign: al })}
                              className={`px-2 py-0.5 rounded border cursor-pointer ${
                                (block.imageAlign || 'center') === al
                                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-[var(--zahed-petrol)]'
                                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
                              }`}
                            >
                              {al}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Gallery Items */}
                {block.type === 'gallery' && (
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="min-h-[34px] px-3 py-1.5 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        <span>
                          {uploadingBlockId === block.id
                            ? isAr
                              ? 'جاري الضغط والإضافة...'
                              : 'Compressing...'
                            : isAr
                              ? 'رفع صورة مضغوطة للمعرض'
                              : 'Add Compressed Image'}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleQuickImageUpload(block, f, true);
                            e.target.value = '';
                          }}
                        />
                      </label>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {(block.gallery || []).map((g) => (
                        <div
                          key={g.id}
                          className="flex items-center gap-2 p-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                        >
                          <img src={g.url} alt="" className="w-12 h-12 rounded object-cover shrink-0" />
                          <input
                            type="text"
                            value={editLang === 'ar' ? g.captionAr : g.captionEn}
                            onChange={(e) => {
                              const next = (block.gallery || []).map((item) =>
                                item.id === g.id
                                  ? editLang === 'ar'
                                    ? { ...item, captionAr: e.target.value }
                                    : { ...item, captionEn: e.target.value }
                                  : item
                              );
                              updateBlock(block.id, { gallery: next });
                            }}
                            className="flex-1 px-2 py-1 rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateBlock(block.id, {
                                gallery: (block.gallery || []).filter((x) => x.id !== g.id),
                              })
                            }
                            className="p-1 text-[var(--status-alert)] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Smart Video Embed Input + Live Preview */}
                {block.type === 'video' && (
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-[var(--text-muted)]">
                        {isAr
                          ? 'رابط الفيديو (YouTube أو YouTube Shorts أو Vimeo أو MP4):'
                          : 'Video URL (YouTube, YouTube Shorts, Vimeo, or MP4):'}
                      </label>
                      <input
                        type="url"
                        dir="ltr"
                        placeholder="https://www.youtube.com/watch?v=... or https://youtube.com/shorts/..."
                        value={block.videoUrl || ''}
                        onChange={(e) => updateBlock(block.id, { videoUrl: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs text-[var(--text-primary)]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-[var(--text-muted)]">
                        {editLang === 'ar' ? 'تعليق أسفل الفيديو (عربي)' : 'Video Caption (English)'}
                      </label>
                      <input
                        type="text"
                        value={editLang === 'ar' ? block.videoCaptionAr || '' : block.videoCaptionEn || ''}
                        onChange={(e) =>
                          updateBlock(
                            block.id,
                            editLang === 'ar'
                              ? { videoCaptionAr: e.target.value }
                              : { videoCaptionEn: e.target.value }
                          )
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs text-[var(--text-primary)]"
                      />
                    </div>
                    {block.videoUrl && (
                      <SmartVideoPlayer
                        url={block.videoUrl}
                        title={editLang === 'ar' ? block.headingAr : block.headingEn}
                        caption={editLang === 'ar' ? block.videoCaptionAr : block.videoCaptionEn}
                      />
                    )}
                  </div>
                )}

                {/* Buttons Editor (hero, buttons, cta) */}
                {(block.type === 'hero' || block.type === 'buttons' || block.type === 'cta') && (
                  <div className="space-y-2.5 pt-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--text-secondary)]">
                        {isAr ? 'أزرار الكتلة:' : 'Block Buttons:'}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateButtons(block, [
                            ...(block.buttons || []),
                            {
                              id: `btn_${Date.now()}`,
                              labelAr: 'زر جديد',
                              labelEn: 'New Button',
                              href: '#/search',
                              color: 'petrol',
                              variant: 'solid',
                              icon: 'arrow',
                            },
                          ])
                        }
                        className="text-xs font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{isAr ? 'إضافة زر' : 'Add Button'}</span>
                      </button>
                    </div>
                    {(block.buttons || []).map((btn) => (
                      <div
                        key={btn.id}
                        className="p-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] grid grid-cols-1 sm:grid-cols-6 gap-2 items-center"
                      >
                        <input
                          type="text"
                          placeholder={editLang === 'ar' ? 'نص الزر' : 'Button label'}
                          value={editLang === 'ar' ? btn.labelAr : btn.labelEn}
                          onChange={(e) =>
                            updateButtons(
                              block,
                              (block.buttons || []).map((x) =>
                                x.id === btn.id
                                  ? editLang === 'ar'
                                    ? { ...x, labelAr: e.target.value }
                                    : { ...x, labelEn: e.target.value }
                                  : x
                              )
                            )
                          }
                          className="sm:col-span-2 px-2.5 py-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs"
                        />
                        <input
                          type="text"
                          dir="ltr"
                          placeholder="#/encyclopedia/quran"
                          value={btn.href}
                          onChange={(e) =>
                            updateButtons(
                              block,
                              (block.buttons || []).map((x) =>
                                x.id === btn.id ? { ...x, href: e.target.value } : x
                              )
                            )
                          }
                          className="px-2.5 py-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs"
                        />
                        <select
                          value={btn.color}
                          onChange={(e) =>
                            updateButtons(
                              block,
                              (block.buttons || []).map((x) =>
                                x.id === btn.id
                                  ? { ...x, color: e.target.value as CmsButtonColor }
                                  : x
                              )
                            )
                          }
                          className="px-2 py-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs"
                        >
                          <option value="petrol">Petrol</option>
                          <option value="gold">Gold</option>
                          <option value="olive">Olive</option>
                          <option value="outline">Outline</option>
                        </select>
                        <select
                          value={btn.variant}
                          onChange={(e) =>
                            updateButtons(
                              block,
                              (block.buttons || []).map((x) =>
                                x.id === btn.id
                                  ? { ...x, variant: e.target.value as CmsButtonVariant }
                                  : x
                              )
                            )
                          }
                          className="px-2 py-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs"
                        >
                          <option value="solid">Solid</option>
                          <option value="outline">Outline</option>
                          <option value="soft">Soft</option>
                        </select>
                        <div className="flex items-center gap-1">
                          <select
                            value={btn.icon}
                            onChange={(e) =>
                              updateButtons(
                                block,
                                (block.buttons || []).map((x) =>
                                  x.id === btn.id
                                    ? { ...x, icon: e.target.value as CmsButtonIcon }
                                    : x
                                )
                              )
                            }
                            className="flex-1 px-2 py-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs"
                          >
                            <option value="none">No Icon</option>
                            <option value="arrow">Arrow</option>
                            <option value="book">Book</option>
                            <option value="search">Search</option>
                            <option value="shield">Shield</option>
                            <option value="sparkles">Star / Highlight</option>
                            <option value="play">Play</option>
                            <option value="user">User</option>
                          </select>
                          <button
                            type="button"
                            onClick={() =>
                              updateButtons(
                                block,
                                (block.buttons || []).filter((x) => x.id !== btn.id)
                              )
                            }
                            className="p-1.5 text-[var(--status-alert)] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Cards Editor */}
                {block.type === 'cards' && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--text-secondary)]">
                        {isAr ? 'البطاقات:' : 'Cards:'}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateBlock(block.id, {
                            cards: [
                              ...(block.cards || []),
                              {
                                id: `crd_${Date.now()}`,
                                titleAr: 'بطاقة جديدة',
                                titleEn: 'New Card',
                                bodyAr: 'وصف البطاقة...',
                                bodyEn: 'Card description...',
                                link: '',
                              },
                            ],
                          })
                        }
                        className="text-xs font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{isAr ? 'إضافة بطاقة' : 'Add Card'}</span>
                      </button>
                    </div>
                    {(block.cards || []).map((card) => (
                      <div
                        key={card.id}
                        className="p-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-2"
                      >
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={editLang === 'ar' ? card.titleAr : card.titleEn}
                            onChange={(e) =>
                              updateBlock(block.id, {
                                cards: (block.cards || []).map((c) =>
                                  c.id === card.id
                                    ? editLang === 'ar'
                                      ? { ...c, titleAr: e.target.value }
                                      : { ...c, titleEn: e.target.value }
                                    : c
                                ),
                              })
                            }
                            placeholder={editLang === 'ar' ? 'عنوان البطاقة' : 'Card title'}
                            className="flex-1 px-2.5 py-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs"
                          />
                          <input
                            type="text"
                            dir="ltr"
                            value={card.link || ''}
                            onChange={(e) =>
                              updateBlock(block.id, {
                                cards: (block.cards || []).map((c) =>
                                  c.id === card.id ? { ...c, link: e.target.value } : c
                                ),
                              })
                            }
                            placeholder="#/encyclopedia/..."
                            className="w-40 px-2.5 py-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateBlock(block.id, {
                                cards: (block.cards || []).filter((c) => c.id !== card.id),
                              })
                            }
                            className="p-1 text-[var(--status-alert)] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <textarea
                          rows={2}
                          value={editLang === 'ar' ? card.bodyAr : card.bodyEn}
                          onChange={(e) =>
                            updateBlock(block.id, {
                              cards: (block.cards || []).map((c) =>
                                c.id === card.id
                                  ? editLang === 'ar'
                                    ? { ...c, bodyAr: e.target.value }
                                    : { ...c, bodyEn: e.target.value }
                                  : c
                              ),
                            })
                          }
                          className="w-full px-2.5 py-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {/* FAQ Editor */}
                {block.type === 'faq' && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--text-secondary)]">
                        {isAr ? 'الأسئلة والأجوبة:' : 'FAQ Items:'}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateBlock(block.id, {
                            faqs: [
                              ...(block.faqs || []),
                              {
                                id: `faq_${Date.now()}`,
                                questionAr: 'سؤال جديد؟',
                                questionEn: 'New question?',
                                answerAr: 'إجابة مختصرة وواضحة.',
                                answerEn: 'Clear, concise answer.',
                              },
                            ],
                          })
                        }
                        className="text-xs font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{isAr ? 'إضافة سؤال' : 'Add FAQ'}</span>
                      </button>
                    </div>
                    {(block.faqs || []).map((faq) => (
                      <div
                        key={faq.id}
                        className="p-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-2"
                      >
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={editLang === 'ar' ? faq.questionAr : faq.questionEn}
                            onChange={(e) =>
                              updateBlock(block.id, {
                                faqs: (block.faqs || []).map((f) =>
                                  f.id === faq.id
                                    ? editLang === 'ar'
                                      ? { ...f, questionAr: e.target.value }
                                      : { ...f, questionEn: e.target.value }
                                    : f
                                ),
                              })
                            }
                            className="flex-1 px-2.5 py-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-semibold"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateBlock(block.id, {
                                faqs: (block.faqs || []).filter((f) => f.id !== faq.id),
                              })
                            }
                            className="p-1 text-[var(--status-alert)] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <textarea
                          rows={2}
                          value={editLang === 'ar' ? faq.answerAr : faq.answerEn}
                          onChange={(e) =>
                            updateBlock(block.id, {
                              faqs: (block.faqs || []).map((f) =>
                                f.id === faq.id
                                  ? editLang === 'ar'
                                    ? { ...f, answerAr: e.target.value }
                                    : { ...f, answerEn: e.target.value }
                                  : f
                              ),
                            })
                          }
                          className="w-full px-2.5 py-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {/* Counter Editor */}
                {block.type === 'counter' && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[var(--text-secondary)]">
                        {isAr ? 'الأرقام والإحصاءات:' : 'Counter Items:'}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateBlock(block.id, {
                            counters: [
                              ...(block.counters || []),
                              {
                                id: `cnt_${Date.now()}`,
                                value: '100+',
                                labelAr: 'وصف الرقم',
                                labelEn: 'Stat Label',
                              },
                            ],
                          })
                        }
                        className="text-xs font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{isAr ? 'إضافة عدّاد' : 'Add Counter'}</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {(block.counters || []).map((c) => (
                        <div
                          key={c.id}
                          className="flex items-center gap-2 p-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                        >
                          <input
                            type="text"
                            value={c.value}
                            onChange={(e) =>
                              updateBlock(block.id, {
                                counters: (block.counters || []).map((x) =>
                                  x.id === c.id ? { ...x, value: e.target.value } : x
                                ),
                              })
                            }
                            className="w-20 px-2 py-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-center"
                          />
                          <input
                            type="text"
                            value={editLang === 'ar' ? c.labelAr : c.labelEn}
                            onChange={(e) =>
                              updateBlock(block.id, {
                                counters: (block.counters || []).map((x) =>
                                  x.id === c.id
                                    ? editLang === 'ar'
                                      ? { ...x, labelAr: e.target.value }
                                      : { ...x, labelEn: e.target.value }
                                    : x
                                ),
                              })
                            }
                            className="flex-1 px-2 py-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateBlock(block.id, {
                                counters: (block.counters || []).filter((x) => x.id !== c.id),
                              })
                            }
                            className="p-1 text-[var(--status-alert)] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
