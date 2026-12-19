/**
 * Al-Zahid Cloud Family Tree Sync & Bidirectional Account Linking Service
 * -----------------------------------------------------------------------
 * 1. Syncs the signed-in user's private FamilyTreeState to `/users/{uid}/family_tree/main`.
 * 2. Creates verifiable bidirectional invitations in `/family_link_invites/{inviteId}`:
 *    - Direct email invite (appears automatically in the relative's incoming requests inbox!).
 *    - Open secret-link invite (`recipientEmailLower: ''`) embedded in `?familyInvite=...`.
 * 3. When User B accepts User A's invite:
 *    - Updates the invite status to `'accepted'` with `acceptedByUid` + `acceptedByName`.
 *    - Automatically adds User A onto User B's own tree with the exact reciprocal relation.
 *    - Automatically marks the card on User A's tree as linked ("مرتبط بحساب الزاهد ✓") on sync!
 */

import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { auth, db } from './firebase';
import {
  addFamilyMemberToState,
  getReciprocalRelation,
  inferOwnerGenderFromRole,
  saveFamilyTreeState,
  type FamilyMemberGender,
  type FamilyRelation,
  type FamilyTreeMember,
  type FamilyTreeState,
  type OwnerRoleKey,
} from './familyTreeService';

export interface CloudFamilyLinkInvite {
  id: string;
  senderUid: string;
  senderName: string;
  senderGender: FamilyMemberGender;
  senderRoleKey: OwnerRoleKey;
  recipientName: string;
  recipientEmailLower: string;
  relationFromSender: FamilyRelation;
  reciprocalRelation: FamilyRelation;
  memberCardId: string;
  familyTitle: string;
  status: 'pending' | 'accepted' | 'declined';
  acceptedByUid?: string;
  acceptedByName?: string;
}

function generateCloudInviteId(): string {
  const alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let randomPart = '';
  const buf = new Uint8Array(14);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(buf);
    for (let i = 0; i < buf.length; i += 1) {
      randomPart += alphabet[buf[i] % alphabet.length];
    }
  } else {
    for (let i = 0; i < 14; i += 1) {
      randomPart += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
  }
  return `fli_${randomPart}`;
}

/** Saves the current signed-in user's FamilyTreeState privately to Firestore. */
export async function syncFamilyTreeToCloud(state: FamilyTreeState): Promise<boolean> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return false;
  try {
    const serialized = JSON.stringify(state);
    if (serialized.length > 118_000) return false;
    const ref = doc(db, 'users', user.uid, 'family_tree', 'main');
    await setDoc(ref, {
      id: 'main',
      ownerId: user.uid,
      familyTitle: (state.familyTitle || 'شجرة عائلتي').slice(0, 100),
      treeDedication: (state.treeDedication || '').slice(0, 160),
      ownerName: (state.ownerName || user.displayName || 'مستخدم الزاهد').slice(0, 80),
      ownerRoleKey: state.ownerRoleKey || 'dad',
      stateJson: serialized,
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch {
    return false;
  }
}

/** Loads the signed-in user's cloud FamilyTreeState if newer than local. */
export async function loadFamilyTreeFromCloud(): Promise<FamilyTreeState | null> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return null;
  try {
    const ref = doc(db, 'users', user.uid, 'family_tree', 'main');
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    const data = snap.data() as { stateJson?: string };
    if (typeof data.stateJson !== 'string') return null;
    const parsed = JSON.parse(data.stateJson) as FamilyTreeState;
    if (!parsed || !Array.isArray(parsed.members)) return null;
    return parsed;
  } catch {
    return null;
  }
}

/**
 * Creates a real Firestore bidirectional family invite (either targeted to an email or open secret link).
 */
export async function createCloudFamilyLinkInvite(opts: {
  treeState: FamilyTreeState;
  member: FamilyTreeMember;
  recipientEmail?: string;
}): Promise<{ inviteId: string } | { error: string }> {
  const user = auth.currentUser;
  if (!user) return { error: 'not_signed_in' };
  if (!user.emailVerified) return { error: 'email_not_verified' };

  const cleanEmail = (opts.recipientEmail || '').trim().toLowerCase();
  if (cleanEmail && cleanEmail === (user.email || '').trim().toLowerCase()) {
    return { error: 'self_invite' };
  }

  const senderGender = inferOwnerGenderFromRole(opts.treeState.ownerRoleKey);
  const reciprocal = getReciprocalRelation(opts.member.relation, senderGender);
  const inviteId = generateCloudInviteId();

  try {
    await setDoc(doc(db, 'family_link_invites', inviteId), {
      id: inviteId,
      senderUid: user.uid,
      senderName: (opts.treeState.ownerName || user.displayName || 'عضو الزاهد').slice(0, 80),
      senderGender,
      senderRoleKey: opts.treeState.ownerRoleKey,
      recipientName: opts.member.name.slice(0, 80),
      recipientEmailLower: cleanEmail.slice(0, 254),
      relationFromSender: opts.member.relation,
      reciprocalRelation: reciprocal,
      memberCardId: opts.member.id.slice(0, 80),
      familyTitle: (opts.treeState.familyTitle || '').slice(0, 100),
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { inviteId };
  } catch {
    return { error: 'write_failed' };
  }
}

/** Fetches pending incoming family link invitations addressed to the signed-in user's email. */
export async function fetchIncomingFamilyInvites(): Promise<CloudFamilyLinkInvite[]> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified || !user.email) return [];
  try {
    const emailLower = user.email.trim().toLowerCase();
    const q = query(
      collection(db, 'family_link_invites'),
      where('recipientEmailLower', '==', emailLower)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => d.data() as CloudFamilyLinkInvite)
      .filter((inv) => inv.status === 'pending' && inv.senderUid !== user.uid);
  } catch {
    return [];
  }
}

/** Fetches invitations sent by the signed-in user so accepted relatives auto-sync onto their cards. */
export async function fetchSentFamilyInvites(): Promise<CloudFamilyLinkInvite[]> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return [];
  try {
    const q = query(
      collection(db, 'family_link_invites'),
      where('senderUid', '==', user.uid)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as CloudFamilyLinkInvite);
  } catch {
    return [];
  }
}

/**
 * Accepts or declines an incoming family link invitation by ID.
 * When accepted, automatically adds the inviter to the acceptor's own FamilyTreeState with the exact reciprocal relation!
 */
export async function respondToCloudFamilyInvite(opts: {
  inviteId: string;
  decision: 'accepted' | 'declined';
  currentTreeState: FamilyTreeState;
}): Promise<{ ok: boolean; updatedTree?: FamilyTreeState; invite?: CloudFamilyLinkInvite }> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return { ok: false };

  try {
    const ref = doc(db, 'family_link_invites', opts.inviteId);
    const snap = await getDoc(ref);
    if (!snap.exists()) return { ok: false };
    const inv = snap.data() as CloudFamilyLinkInvite;
    if (inv.status !== 'pending' || inv.senderUid === user.uid) {
      return { ok: false };
    }

    const myName = (opts.currentTreeState.ownerName || user.displayName || 'عضو الزاهد').slice(0, 80);
    await updateDoc(ref, {
      status: opts.decision,
      acceptedByUid: user.uid,
      acceptedByName: myName,
      updatedAt: serverTimestamp(),
    });

    if (opts.decision === 'accepted') {
      const alreadyExists = opts.currentTreeState.members.some(
        (m) => m.linkedUid === inv.senderUid || m.linkedInviteId === inv.id
      );
      let nextState = opts.currentTreeState;
      if (!alreadyExists) {
        const added = addFamilyMemberToState(opts.currentTreeState, {
          name: inv.senderName,
          relation: inv.reciprocalRelation,
          gender: inv.senderGender,
          joined: true,
          linkedUid: inv.senderUid,
          linkedDisplayName: inv.senderName,
          linkedInviteId: inv.id,
        });
        nextState = added.state;
      } else {
        nextState = saveFamilyTreeState({
          ...opts.currentTreeState,
          members: opts.currentTreeState.members.map((m) =>
            m.linkedUid === inv.senderUid || m.linkedInviteId === inv.id
              ? { ...m, joined: true, linkedUid: inv.senderUid, linkedDisplayName: inv.senderName }
              : m
          ),
        });
      }
      void syncFamilyTreeToCloud(nextState);
      return { ok: true, updatedTree: nextState, invite: { ...inv, status: 'accepted' } };
    }

    return { ok: true, invite: { ...inv, status: 'declined' } };
  } catch {
    return { ok: false };
  }
}

/** Allows the sender to cancel/delete an outgoing pending invitation. */
export async function cancelSentFamilyInvite(inviteId: string): Promise<boolean> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return false;
  try {
    await deleteDoc(doc(db, 'family_link_invites', inviteId));
    return true;
  } catch {
    return false;
  }
}
