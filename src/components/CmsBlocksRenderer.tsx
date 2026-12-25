import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Play,
  Search,
  ShieldCheck,
  Star,
  User,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type {
  CmsBlock,
  CmsButtonConfig,
  CmsButtonIcon,
  Language,
} from '../types/zahed';
import { SmartVideoPlayer } from './SmartVideoPlayer';

function sanitizeSafeImageUrl(raw?: string): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed;
  if (/^data:image\/(?:png|jpe?g|webp|gif|avif);base64,[a-z0-9+/=\s]+$/i.test(trimmed)) {
    return trimmed;
  }
  return '';
}

function renderButtonIcon(icon: CmsButtonIcon, lang: Language) {
  switch (icon) {
    case 'arrow':
      return lang === 'ar' ? (
        <ArrowLeft className="w-4 h-4 shrink-0" />
      ) : (
        <ArrowRight className="w-4 h-4 shrink-0" />
      );
    case 'book':
      return <BookOpen className="w-4 h-4 shrink-0" />;
    case 'search':
      return <Search className="w-4 h-4 shrink-0" />;
    case 'shield':
      return <ShieldCheck className="w-4 h-4 shrink-0" />;
    case 'sparkles':
      return <Star className="w-4 h-4 shrink-0" />;
    case 'play':
      return <Play className="w-4 h-4 shrink-0" />;
    case 'user':
      return <User className="w-4 h-4 shrink-0" />;
    default:
      return null;
  }
}

export function getCmsButtonClass(btn: CmsButtonConfig): string {
  const base =
    'min-h-[42px] px-5 py-2 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer';

  if (btn.variant === 'outline' || btn.color === 'outline') {
    return `${base} border border-[var(--border-strong)] bg-transparent text-[var(--text-primary)] hover:border-[var(--accent-gold)]`;
  }

  if (btn.variant === 'soft') {
    if (btn.color === 'gold') {
      return `${base} bg-[var(--zahed-gold)]/15 text-[var(--zahed-gold-deep)] dark:text-[var(--zahed-gold)] border border-[var(--accent-gold-line)] hover:bg-[var(--zahed-gold)]/25`;
    }
    if (btn.color === 'olive') {
      return `${base} bg-[var(--zahed-olive)]/15 text-[var(--zahed-olive)] dark:text-[var(--zahed-olive-soft)] hover:bg-[var(--zahed-olive)]/25`;
    }
    return `${base} bg-[var(--bg-surface-subtle)] text-[var(--text-primary)] hover:bg-[var(--border-hairline)]`;
  }

  // Solid variants
  if (btn.color === 'gold') {
    return `${base} bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] hover:opacity-90`;
  }
  if (btn.color === 'olive') {
    return `${base} bg-[var(--zahed-olive)] text-[var(--zahed-ivory)] hover:opacity-90`;
  }
  return `${base} bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] hover:bg-[var(--zahed-petrol-hover)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] dark:hover:opacity-90`;
}

export const CmsActionButton: React.FC<{ btn: CmsButtonConfig }> = ({ btn }) => {
  const { lang, navigateByHref } = useApp();
  const label = (lang === 'ar' ? btn.labelAr : btn.labelEn) || btn.labelAr || btn.labelEn;
  const href = (btn.href || '/').trim();

  const handleClick = () => {
    navigateByHref(href);
  };

  return (
    <button type="button" onClick={handleClick} className={getCmsButtonClass(btn)}>
      <span>{label}</span>
      {renderButtonIcon(btn.icon, lang)}
    </button>
  );
};

interface CmsBlocksRendererProps {
  blocks: CmsBlock[];
  previewLang?: Language;
}

export const CmsBlocksRenderer: React.FC<CmsBlocksRendererProps> = ({
  blocks,
  previewLang,
}) => {
  const { lang: activeLang, navigateByHref } = useApp();
  const lang = previewLang || activeLang;
  const [openFaqIds, setOpenFaqIds] = useState<Set<string>>(() => new Set());

  const visibleBlocks = blocks.filter((b) => b.visible !== false);
  if (visibleBlocks.length === 0) return null;

  const pick = (ar?: string, en?: string) => (lang === 'ar' ? ar || en || '' : en || ar || '');

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-8">
      {visibleBlocks.map((block) => {
        const heading = pick(block.headingAr, block.headingEn);
        const kicker = pick(block.kickerAr, block.kickerEn);
        const body = pick(block.bodyAr, block.bodyEn);

        switch (block.type) {
          case 'hero':
            return (
              <section
                key={block.id}
                className="zahed-geo-surface rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-10 space-y-5"
              >
                {kicker && (
                  <p className="text-xs font-semibold text-[var(--accent-secondary)]">
                    {kicker}
                  </p>
                )}
                {heading && (
                  <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
                    {heading}
                  </h2>
                )}
                {body && (
                  <p className="text-base text-[var(--text-secondary)] max-w-3xl leading-relaxed whitespace-pre-line">
                    {body}
                  </p>
                )}
                {sanitizeSafeImageUrl(block.imageUrl) && (
                  <img
                    src={sanitizeSafeImageUrl(block.imageUrl)}
                    alt={pick(block.imageAltAr, block.imageAltEn) || heading}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-80 object-cover rounded-xl border border-[var(--border-hairline)]"
                  />
                )}
                {block.buttons && block.buttons.length > 0 && (
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {block.buttons.map((btn) => (
                      <CmsActionButton key={btn.id} btn={btn} />
                    ))}
                  </div>
                )}
              </section>
            );

          case 'text':
            return (
              <section
                key={block.id}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-3"
              >
                {kicker && (
                  <p className="text-xs font-semibold text-[var(--accent-secondary)]">{kicker}</p>
                )}
                {heading && (
                  <h3 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
                    {heading}
                  </h3>
                )}
                {body && (
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">
                    {body}
                  </p>
                )}
              </section>
            );

          case 'image': {
            const sizeClass =
              block.imageSize === 'sm'
                ? 'max-w-sm'
                : block.imageSize === 'md'
                  ? 'max-w-xl'
                  : block.imageSize === 'lg'
                    ? 'max-w-3xl'
                    : 'w-full';
            const alignClass =
              block.imageAlign === 'start'
                ? 'me-auto'
                : block.imageAlign === 'end'
                  ? 'ms-auto'
                  : 'mx-auto';

            return (
              <figure
                key={block.id}
                className={`rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-3 ${sizeClass} ${alignClass}`}
              >
                {sanitizeSafeImageUrl(block.imageUrl) ? (
                  <img
                    src={sanitizeSafeImageUrl(block.imageUrl)}
                    alt={pick(block.imageAltAr, block.imageAltEn) || heading}
                    referrerPolicy="no-referrer"
                    className="w-full rounded-xl object-cover max-h-[520px]"
                  />
                ) : (
                  <div className="h-44 rounded-xl bg-[var(--bg-canvas)] border border-dashed border-[var(--border-strong)] flex items-center justify-center text-xs text-[var(--text-muted)]">
                    {lang === 'ar' ? 'لم تُختَر صورة بعد' : 'No image selected yet'}
                  </div>
                )}
                {(heading || body) && (
                  <figcaption className="space-y-1 text-center">
                    {heading && (
                      <div className="text-sm font-bold text-[var(--text-primary)]">{heading}</div>
                    )}
                    {body && (
                      <div className="text-xs text-[var(--text-secondary)]">{body}</div>
                    )}
                  </figcaption>
                )}
              </figure>
            );
          }

          case 'gallery':
            return (
              <section key={block.id} className="space-y-4">
                {heading && (
                  <h3 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
                    {heading}
                  </h3>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {(block.gallery || []).map((item) => (
                    <figure
                      key={item.id}
                      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden"
                    >
                      {sanitizeSafeImageUrl(item.url) && (
                        <img
                          src={sanitizeSafeImageUrl(item.url)}
                          alt={pick(item.captionAr, item.captionEn)}
                          referrerPolicy="no-referrer"
                          className="w-full h-48 object-cover"
                        />
                      )}
                      {(item.captionAr || item.captionEn) && (
                        <figcaption className="p-3 text-xs text-[var(--text-secondary)]">
                          {pick(item.captionAr, item.captionEn)}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </section>
            );

          case 'buttons':
            return (
              <section
                key={block.id}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4"
              >
                {heading && (
                  <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
                    {heading}
                  </h3>
                )}
                <div className="flex flex-wrap items-center gap-3">
                  {(block.buttons || []).map((btn) => (
                    <CmsActionButton key={btn.id} btn={btn} />
                  ))}
                </div>
              </section>
            );

          case 'cards':
            return (
              <section key={block.id} className="space-y-4">
                {heading && (
                  <h3 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
                    {heading}
                  </h3>
                )}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {(block.cards || []).map((card) => (
                    <div
                      key={card.id}
                      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 flex flex-col justify-between space-y-3"
                    >
                      <div className="space-y-2">
                        <h4 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                          {pick(card.titleAr, card.titleEn)}
                        </h4>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {pick(card.bodyAr, card.bodyEn)}
                        </p>
                      </div>
                      {card.link && (
                        <button
                          type="button"
                          onClick={() => {
                            if (card.link) {
                              navigateByHref(card.link);
                            }
                          }}
                          className="text-xs font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline self-start cursor-pointer"
                        >
                          {lang === 'ar' ? 'اطّلع على التفاصيل' : 'Explore'}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );

          case 'faq':
            return (
              <section
                key={block.id}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-4"
              >
                {heading && (
                  <h3 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
                    {heading}
                  </h3>
                )}
                <div className="space-y-2.5">
                  {(block.faqs || []).map((faq) => {
                    const isOpen = openFaqIds.has(faq.id);
                    return (
                      <div
                        key={faq.id}
                        className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
                      >
                        <button
                          type="button"
                          onClick={() => toggleFaq(faq.id)}
                          aria-expanded={isOpen}
                          className="w-full px-4 py-3.5 text-start flex items-center justify-between gap-3 cursor-pointer"
                        >
                          <span className="text-sm font-bold text-[var(--text-primary)]">
                            {pick(faq.questionAr, faq.questionEn)}
                          </span>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-4 pt-1 text-sm text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-hairline)]">
                            {pick(faq.answerAr, faq.answerEn)}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            );

          case 'video':
            return (
              <section key={block.id} className="space-y-3">
                {heading && (
                  <h3 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
                    {heading}
                  </h3>
                )}
                <SmartVideoPlayer
                  url={block.videoUrl || ''}
                  title={heading}
                  caption={pick(block.videoCaptionAr, block.videoCaptionEn)}
                />
              </section>
            );

          case 'highlight': {
            const toneStyle =
              block.tone === 'petrol'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-[var(--zahed-petrol)]'
                : block.tone === 'olive'
                  ? 'bg-[var(--zahed-olive)] text-[var(--zahed-ivory)] border-[var(--zahed-olive)]'
                  : block.tone === 'gold'
                    ? 'bg-[var(--zahed-gold)]/20 text-[var(--text-primary)] border-[var(--accent-gold)]'
                    : 'bg-[var(--bg-surface-subtle)] text-[var(--text-primary)] border-[var(--accent-gold-line)]';

            return (
              <section
                key={block.id}
                className={`rounded-2xl border p-6 sm:p-7 space-y-2 ${toneStyle}`}
              >
                {heading && (
                  <h3 className="font-editorial text-xl sm:text-2xl font-bold">{heading}</h3>
                )}
                {body && <p className="text-sm sm:text-base opacity-90 leading-relaxed">{body}</p>}
              </section>
            );
          }

          case 'counter':
            return (
              <section
                key={block.id}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5"
              >
                {heading && (
                  <h3 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
                    {heading}
                  </h3>
                )}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {(block.counters || []).map((c) => (
                    <div
                      key={c.id}
                      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 text-center space-y-1"
                    >
                      <div className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                        {c.value}
                      </div>
                      <div className="text-xs font-medium text-[var(--text-secondary)]">
                        {pick(c.labelAr, c.labelEn)}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );

          case 'cta':
            return (
              <section
                key={block.id}
                className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-6 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2 max-w-2xl">
                  {kicker && (
                    <p className="text-xs font-semibold text-[var(--zahed-gold)]">{kicker}</p>
                  )}
                  {heading && (
                    <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-ivory)]">
                      {heading}
                    </h3>
                  )}
                  {body && (
                    <p className="text-sm text-[var(--zahed-ivory)]/85 leading-relaxed">{body}</p>
                  )}
                </div>
                {block.buttons && block.buttons.length > 0 && (
                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    {block.buttons.map((btn) => (
                      <CmsActionButton key={btn.id} btn={btn} />
                    ))}
                  </div>
                )}
              </section>
            );

          default:
            return null;
        }
      })}
    </div>
  );
};
