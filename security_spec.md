# Al-Zahid Phase 2 — Security Specification & Dirty Dozen Invariants

## 1. Data Invariants
1. **Default Deny:** Any path not explicitly matched is denied (`allow read, write: if false`).
2. **Bootstrapped Super Admins:** Verified emails `hmb.top.tube@gmail.com` and `sambasuony@gmail.com` (`request.auth.token.email_verified == true`) always hold `super_admin` authority.
3. **Zero Self-Privilege Escalation:** Users cannot create or update `/roles/{uid}` unless they are already a verified Super Admin, and `/users/{uid}` rejects any `role` or `isAdmin` shadow field via strict `.keys().hasOnly(...)`.
4. **PII Isolation:** `/users/{uid}` (containing email) is readable only by `isOwner(uid)` or `isSuperAdmin()`. Never blanket-readable by other signed-in users.
5. **Owner Subcollection Isolation:** `/users/{uid}/bookmarks/{id}` and `/users/{uid}/reminders/{id}` require verified owner identity matching both path `{uid}` and `ownerId`.
6. **Public Publication & Rights Gate:** Guests and members may read `/content_entries/{id}` ONLY when `status == 'published'` AND `rightsStatus != 'needs_permission'`. No one may publish an entry whose `rightsStatus == 'needs_permission'`.
7. **Immutable Audit Trail:** `/audit_logs/{id}` allows create only by verified staff (`super_admin`, `editor`, `reviewer`, `moderator`) with `actorUid == request.auth.uid` and `createdAt == request.time`; updates and deletes are strictly forbidden (`if false`).
8. **Temporal & ID Integrity:** All `createdAt`/`updatedAt` timestamps must match `request.time`; all document IDs must pass `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, `<= 128` chars).

## 2. The "Dirty Dozen" Attack Payloads (Must All Return PERMISSION_DENIED)
1. **Guest content write:** Unauthenticated `create` to `/content_entries/fake-1` -> DENIED.
2. **Member content write:** Regular member `create` to `/content_entries/member-entry` -> DENIED.
3. **Self-promotion via `/roles`:** Member writes `{ uid, email, role: "super_admin", ... }` to `/roles/{ownUid}` -> DENIED.
4. **Shadow field on `/users`:** Member creates `/users/{ownUid}` with extra ghost field `role: "super_admin"` -> DENIED by `hasOnly`.
5. **Unverified email spoof of Super Admin:** Token with `email: "hmb.top.tube@gmail.com"` and `email_verified: false` attempts `/roles` write -> DENIED.
6. **Cross-user PII read:** Authenticated User A reads `/users/{userB}` -> DENIED.
7. **Cross-user reminder write:** User A writes `/users/{userB}/reminders/r1` -> DENIED.
8. **Rights violation publish:** Super Admin or Editor sets `status: "published"` with `rightsStatus: "needs_permission"` on `/content_entries/e1` -> DENIED.
9. **Draft leak to guest:** Guest attempts `get` or `list` on `/content_entries` where `status == "draft"` -> DENIED.
10. **Audit log tampering:** Even Super Admin attempts `update` or `delete` on `/audit_logs/{logId}` -> DENIED.
11. **Backdated timestamp forgery:** User creates reminder with client timestamp instead of `request.time` -> DENIED.
12. **ID poisoning / oversized payload:** User creates reminder with 200-char title or invalid doc ID `../hack` -> DENIED.
