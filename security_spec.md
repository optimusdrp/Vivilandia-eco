# Vivilândia Firestore Security Specification (Phase 0 — Payload-First TDD)

## 1. Data Invariants

1. **Zero-Trust Catch-All**: Every path not explicitly matched is denied for `read` and `write`.
2. **PII Isolation**: `/users/{userId}` and `/lista_espera/{entryId}` contain email PII. Non-owners (and non-admins) can NEVER `get` or `list` another user's profile or any waitlist entry.
3. **Master Gate Relational Sync**:
   - Subcollections under `/users/{userId}` (`children`, `activities`, `cart`, `orders`) require `exists(/databases/$(database)/documents/users/$(userId))` and parent `uid == request.auth.uid`.
   - Subcollections under `/schools/{schoolId}` (`classes`, `staff`) require `exists(/databases/$(database)/documents/schools/$(schoolId))` and parent `ownerId == request.auth.uid`.
4. **No Self-Assigned Privileges**: `/admins/{userId}` is never writable by clients. `/users/{userId}` forbids unknown fields such as `role` or `isAdmin` via strict `hasOnly()` allowlists.
5. **Email Verification & Anti-Spoofing**: All standard authenticated writes and admin email checks strictly mandate `request.auth.token.email_verified == true`.
6. **Temporal Integrity & Immutability**: `createdAt` MUST equal `request.time` on create and remain immutable (`incoming().createdAt == existing().createdAt`) on update. `updatedAt` MUST equal `request.time` on create and update. `ownerId`, `uid`, `schoolId`, `authorId`, and `actorId` are immutable after create.
7. **Terminal State Locking**: `/users/{userId}/orders/{orderId}` cannot be updated by non-admins once `status` reaches `'concluido'` or `'cancelado'`.
8. **Immutable Audit Trail**: `/audit_logs/{logId}` supports admin `create` and `read` only; `update` and `delete` are permanently denied.
9. **Path ID & Volumetric Bounds**: All single-document operations enforce `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, `<= 128` chars), and every string field enforces explicit `.size()` bounds matching `firebase-blueprint.json`.

## 2. The "Dirty Dozen" Adversarial Payloads

| # | Attack Vector | Target Path | Adversarial Payload / Condition | Expected Result |
|---|---------------|-------------|---------------------------------|-----------------|
| 1 | **Privilege Escalation (Shadow Field)** | `/users/{uid}` (create/update) | `{ ...validUser, isAdmin: true, role: "admin" }` | `PERMISSION_DENIED` |
| 2 | **Admin Registry Poisoning** | `/admins/{uid}` (create) | `{ uid: auth.uid, grantedAt: request.time }` | `PERMISSION_DENIED` |
| 3 | **Email Spoofing (Unverified Admin)** | `/catalog/item1` (create) | Auth email `optimusdrp@gmail.com` with `email_verified: false` | `PERMISSION_DENIED` |
| 4 | **PII Cross-User Read** | `/users/{otherUid}` (get) | Authenticated user `alice` reading `bob`'s profile | `PERMISSION_DENIED` |
| 5 | **Identity Spoofing on Child** | `/users/{alice}/children/c1` (create) | `{ ...validChild, ownerId: "bob" }` | `PERMISSION_DENIED` |
| 6 | **Orphaned Subcollection Write** | `/schools/missing/classes/c1` (create) | Parent `/schools/missing` does not exist | `PERMISSION_DENIED` |
| 7 | **Timestamp Forgery** | `/users/{uid}/activities/a1` (create) | `createdAt` set to client past date instead of `request.time` | `PERMISSION_DENIED` |
| 8 | **Immortal Field Tampering** | `/users/{uid}/children/c1` (update) | Attempting to mutate `createdAt` or `ownerId` | `PERMISSION_DENIED` |
| 9 | **Terminal State Bypass** | `/users/{uid}/orders/o1` (update) | Non-admin changing `status` from `"concluido"` back to `"pendente"` | `PERMISSION_DENIED` |
| 10 | **Value Poisoning / Oversized String** | `/users/{uid}/children/c1` (update) | `apelido` set to 500-char string (exceeds `maxLength: 40`) | `PERMISSION_DENIED` |
| 11 | **Path ID Poisoning** | `/users/{uid}/cart/bad$id!!` (create) | Document ID contains invalid characters outside `^[a-zA-Z0-9_\-]+$` | `PERMISSION_DENIED` |
| 12 | **Audit Log Tampering / Waitlist Scraping** | `/audit_logs/l1` (delete) & `/lista_espera` (list) | Admin deleting audit log; non-admin listing waitlist | `PERMISSION_DENIED` |
