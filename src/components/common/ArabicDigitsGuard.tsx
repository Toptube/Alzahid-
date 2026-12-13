import React, { useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { formatDigits } from '../../lib/arabicDigits';

const SKIP_TAGS = new Set([
  'SCRIPT',
  'STYLE',
  'NOSCRIPT',
  'TEXTAREA',
  'INPUT',
  'SELECT',
  'OPTION',
  'CODE',
  'PRE',
  'SVG',
  'CANVAS',
  'IFRAME',
]);

const SKIP_TEXT_PATTERN =
  /@|https?:\/\/|www\.|#[0-9a-fA-F]{3,8}\b|[A-Za-z]{2,}\d|\d[A-Za-z]{2,}/;

function shouldSkipElement(el: Element | null): boolean {
  let curr: Element | null = el;
  while (curr) {
    if (SKIP_TAGS.has(curr.tagName)) return true;
    if (
      curr.getAttribute('data-keep-latin-digits') === 'true' ||
      curr.getAttribute('dir') === 'ltr' ||
      curr.getAttribute('contenteditable') === 'true'
    ) {
      return true;
    }
    curr = curr.parentElement;
  }
  return false;
}

function convertTextNodeToArabicDigits(node: Text): void {
  const val = node.nodeValue;
  if (!val || !/[0-9]/.test(val)) return;
  if (SKIP_TEXT_PATTERN.test(val)) return;
  if (shouldSkipElement(node.parentElement)) return;
  const converted = formatDigits(val, true);
  if (converted !== val) {
    node.nodeValue = converted;
  }
}

function walkAndConvert(root: Node): void {
  if (root.nodeType === Node.TEXT_NODE) {
    convertTextNodeToArabicDigits(root as Text);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  const el = root as Element;
  if (shouldSkipElement(el)) return;

  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let current = walker.nextNode();
  while (current) {
    convertTextNodeToArabicDigits(current as Text);
    current = walker.nextNode();
  }
}

/**
 * Permanent app-wide guard ensuring that whenever Arabic UI is active,
 * rendered ASCII digits (0-9) are converted to Eastern Arabic-Indic digits (٠-٩)
 * so English "0" never resembles Arabic five "٥" anywhere in the interface.
 */
export const ArabicDigitsGuard: React.FC = () => {
  const { lang } = useApp();

  useEffect(() => {
    if (lang !== 'ar' || typeof document === 'undefined') return;
    const root = document.getElementById('root') || document.body;
    if (!root) return;

    const pendingNodes = new Set<Node>();
    let rafId: number | null = null;

    const flush = () => {
      rafId = null;
      pendingNodes.forEach((n) => walkAndConvert(n));
      pendingNodes.clear();
    };

    const schedule = (node: Node) => {
      pendingNodes.add(node);
      if (rafId === null) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    // Initial full pass
    walkAndConvert(root);

    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === 'characterData' && m.target) {
          schedule(m.target);
        } else if (m.type === 'childList') {
          m.addedNodes.forEach((n) => schedule(n));
        }
      }
    });

    observer.observe(root, {
      subtree: true,
      childList: true,
      characterData: true,
    });

    return () => {
      observer.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [lang]);

  return null;
};
