import React, { useEffect, useRef } from 'react';
import type { AppLocale } from '../../i18n/languages';
import { translateTextsForLocale } from '../../lib/liveTranslateClient';

const ARABIC_CHAR_RE = /[\u0600-\u06FF]/;

function shouldSkipElement(el: Element | null): boolean {
  let curr: Element | null = el;
  while (curr) {
    if (
      curr.hasAttribute('data-no-translate') ||
      curr.classList.contains('quran-text-render') ||
      curr.tagName === 'SCRIPT' ||
      curr.tagName === 'STYLE' ||
      curr.tagName === 'CODE'
    ) {
      return true;
    }
    curr = curr.parentElement;
  }
  return false;
}

interface MushafLocaleWrapperProps {
  locale: AppLocale;
  children: React.ReactNode;
}

/**
 * Automatically translates any remaining Arabic UI strings inside Mushaf modals,
 * drawers, and Verse Studio into the active AppLocale (all 9 languages) using
 * Al-Zahid's cached batch translation client, while strictly preserving all
 * Quranic Arabic text (.quran-text-render and [data-no-translate]).
 */
export const MushafLocaleWrapper: React.FC<MushafLocaleWrapperProps> = ({
  locale,
  children,
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (locale === 'ar' || !hostRef.current) return;
    const root = hostRef.current;
    let disposed = false;
    let rafTimer: number | null = null;
    const originalMap = new WeakMap<Text, string>();
    const originalAttrMap = new WeakMap<Element, Map<string, string>>();

    const translateDom = async () => {
      if (disposed) return;

      const textNodes: Text[] = [];
      const textSources: string[] = [];

      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node = walker.nextNode();
      while (node) {
        const textNode = node as Text;
        const parent = textNode.parentElement;
        if (parent && !shouldSkipElement(parent)) {
          const orig = originalMap.get(textNode) ?? textNode.nodeValue ?? '';
          const trimmed = orig.trim();
          if (trimmed.length > 0 && ARABIC_CHAR_RE.test(trimmed)) {
            if (!originalMap.has(textNode)) {
              originalMap.set(textNode, orig);
            }
            // Only enqueue if still showing the original Arabic
            if (textNode.nodeValue === orig) {
              textNodes.push(textNode);
              textSources.push(trimmed);
            }
          }
        }
        node = walker.nextNode();
      }

      // Also translate Arabic placeholder / title / aria-label attributes
      const attrTargets: Array<{ el: Element; attr: string; orig: string }> = [];
      const attrSources: string[] = [];
      const elements = root.querySelectorAll('[placeholder],[title],[aria-label]');
      elements.forEach((el) => {
        if (shouldSkipElement(el)) return;
        let map = originalAttrMap.get(el);
        for (const attr of ['placeholder', 'title', 'aria-label']) {
          const current = el.getAttribute(attr);
          if (!current) continue;
          const orig = map?.get(attr) ?? current;
          if (ARABIC_CHAR_RE.test(orig) && current === orig) {
            if (!map) {
              map = new Map<string, string>();
              originalAttrMap.set(el, map);
            }
            map.set(attr, orig);
            attrTargets.push({ el, attr, orig });
            attrSources.push(orig.trim());
          }
        }
      });

      const allSources = [...textSources, ...attrSources];
      if (allSources.length === 0) return;

      const translated = await translateTextsForLocale(allSources, locale);
      if (disposed) return;

      for (let i = 0; i < textNodes.length; i++) {
        const tn = textNodes[i];
        const orig = originalMap.get(tn) ?? tn.nodeValue ?? '';
        const tr = translated[i];
        if (tr && tr !== textSources[i] && tn.nodeValue === orig) {
          const lead = orig.match(/^\s*/)?.[0] || '';
          const trail = orig.match(/\s*$/)?.[0] || '';
          tn.nodeValue = `${lead}${tr}${trail}`;
        }
      }

      const offset = textNodes.length;
      for (let j = 0; j < attrTargets.length; j++) {
        const item = attrTargets[j];
        const tr = translated[offset + j];
        if (tr && tr !== attrSources[j]) {
          item.el.setAttribute(item.attr, tr);
        }
      }
    };

    const schedule = () => {
      if (rafTimer !== null) window.clearTimeout(rafTimer);
      rafTimer = window.setTimeout(() => {
        void translateDom();
      }, 40);
    };

    void translateDom();
    const observer = new MutationObserver(() => schedule());
    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: false,
    });

    return () => {
      disposed = true;
      if (rafTimer !== null) window.clearTimeout(rafTimer);
      observer.disconnect();
    };
  }, [locale]);

  return (
    <div ref={hostRef} dir={locale === 'ar' ? 'rtl' : 'ltr'} className="contents">
      {children}
    </div>
  );
};
