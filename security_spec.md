# RiderHub Firestore Security Specification

## 1. Data Invariants
- Every document in `/users/{userId}` MUST have a valid ID (`^[a-zA-Z0-9_\-]+$`, <= 128 chars) matching `request.auth.uid`.
- All write operations require `request.auth != null` and `request.auth.token.email_verified == true`.
- User profiles contain PII (`email`) and MUST ONLY be readable (`get`) by the owning authenticated user (`request.auth.uid == userId`). Blanket `list` queries on `/users` are strictly denied.
- Users can ONLY self-register with `role == 'user'`; privilege escalation (e.g., setting `role: 'admin'`) on create or update is strictly forbidden.
- `uid`, `createdAt`, and `role` are immutable after document creation.
- `createdAt` on create and `updatedAt` on create/update MUST equal `request.time`.

## 2. Dirty Dozen Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated Read**: `GET /users/uid123` with `auth == null`.
2. **Cross-User PII Leak**: `GET /users/victimUid` as authenticated `attackerUid`.
3. **Collection Scraping**: `LIST /users` as any authenticated user.
4. **UID Spoofing on Create**: `CREATE /users/attackerUid` with `{ uid: "victimUid", ... }`.
5. **Unverified Email Write**: `CREATE /users/uid123` with `email_verified: false`.
6. **Privilege Escalation (Create)**: `CREATE /users/uid123` with `{ role: "admin", ... }`.
7. **Privilege Escalation (Update)**: `UPDATE /users/uid123` modifying `role` to `"admin"`.
8. **Shadow Field Injection**: `CREATE /users/uid123` including extra field `isVerified: true`.
9. **Client Timestamp Forgery**: `CREATE /users/uid123` with forged `createdAt` != `request.time`.
10. **Immutable Field Tampering**: `UPDATE /users/uid123` altering `createdAt` or `uid`.
11. **Denial-of-Wallet Oversized String**: `UPDATE /users/uid123` with 50KB `username` (> 80 chars).
12. **ID Poisoning**: `CREATE /users/invalid$id!with..dots` violating `isValidId()`.
