/**
 * Active Child Profile Switcher Service for Al-Zahid Buds (براعم الزاهد)
 * ----------------------------------------------------------------------
 * Lets families sharing a single phone pick which child is currently reading
 * so stars, favorites, completed stories, and Hero Certificates belong to that child!
 * Syncs automatically with children registered in familyTreeService.ts.
 */

import { useEffect, useState } from 'react';
import { loadFamilyTreeState, type FamilyTreeMember } from './familyTreeService';

export interface BudsChildProfile {
  id: string;
  name: string;
  relation: 'son' | 'daughter' | 'grandchild';
  birthDate?: string;
}

const ACTIVE_CHILD_KEY = 'zahed_buds_active_child_v1';
export const BUDS_ACTIVE_CHILD_EVENT = 'zahed:buds-active-child-changed';

export function getRegisteredBudsChildren(): BudsChildProfile[] {
  const tree = loadFamilyTreeState('', 'ar');
  return tree.members
    .filter(
      (m: FamilyTreeMember) =>
        m.relation === 'son' || m.relation === 'daughter' || m.relation === 'grandchild'
    )
    .map((m) => ({
      id: m.id,
      name: m.name.trim(),
      relation: m.relation as 'son' | 'daughter' | 'grandchild',
      birthDate: m.birthDate,
    }))
    .filter((c) => c.name.length > 0);
}

export function getActiveBudsChildId(): string | null {
  try {
    const raw = localStorage.getItem(ACTIVE_CHILD_KEY);
    const children = getRegisteredBudsChildren();
    if (raw && children.some((c) => c.id === raw)) return raw;
    return children[0]?.id ?? null;
  } catch {
    return null;
  }
}

export function getActiveBudsChild(): BudsChildProfile | null {
  const children = getRegisteredBudsChildren();
  if (children.length === 0) return null;
  const activeId = getActiveBudsChildId();
  return children.find((c) => c.id === activeId) ?? children[0] ?? null;
}

export function setActiveBudsChildId(childId: string | null): void {
  try {
    if (childId) localStorage.setItem(ACTIVE_CHILD_KEY, childId);
    else localStorage.removeItem(ACTIVE_CHILD_KEY);
  } catch {
    // ignore storage quota errors
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(BUDS_ACTIVE_CHILD_EVENT, { detail: { childId } }));
  }
}

/**
 * Helper to scope a Buds localStorage key per child (falls back to baseKey when no child is selected
 * so existing single-child progress is preserved seamlessly).
 */
export function scopedBudsKey(baseKey: string, childId?: string | null): string {
  const resolved = childId === undefined ? getActiveBudsChildId() : childId;
  return resolved ? `${baseKey}::${resolved}` : baseKey;
}

export function useBudsChildProfiles() {
  const [children, setChildren] = useState<BudsChildProfile[]>(() => getRegisteredBudsChildren());
  const [activeChildId, setActiveId] = useState<string | null>(() => getActiveBudsChildId());

  useEffect(() => {
    const sync = () => {
      const nextChildren = getRegisteredBudsChildren();
      setChildren(nextChildren);
      const savedId = getActiveBudsChildId();
      if (savedId && nextChildren.some((c) => c.id === savedId)) {
        setActiveId(savedId);
      } else {
        setActiveId(nextChildren[0]?.id ?? null);
      }
    };
    window.addEventListener('zahed:family-tree-updated', sync);
    window.addEventListener(BUDS_ACTIVE_CHILD_EVENT, sync);
    return () => {
      window.removeEventListener('zahed:family-tree-updated', sync);
      window.removeEventListener(BUDS_ACTIVE_CHILD_EVENT, sync);
    };
  }, []);

  const activeChild = children.find((c) => c.id === activeChildId) ?? children[0] ?? null;

  const selectChild = (childId: string) => {
    setActiveBudsChildId(childId);
    setActiveId(childId);
  };

  return { children, activeChild, activeChildId: activeChild?.id ?? null, selectChild };
}
