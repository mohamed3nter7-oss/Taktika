# CLAUDE.md — Kooora Network API

Rules for working in this repository. These are decisions already made and audited — implement them, don't relitigate them. If something here genuinely blocks a task, stop and ask before deviating. Do not silently do something different.

## 1. Project

Kooora Network: a professional networking platform for the football industry (Egypt first, then MENA). LinkedIn-style: role-based profiles, feed, posts (text + images), likes/comments/saves, follows, search, real-time messaging, notifications. **Solo developer, ~12-week runway.** Optimise for shipping correct code fast; every abstraction must pay for itself inside this timeline. Bilingual product (English + Arabic). Not e-commerce, not booking, no video uploads in v1.

Authoritative references (read before implementing a feature, never contradict):
- `docs/Kooora-Network-PRD-v1.2.md` — requirements, acceptance criteria, edge cases (**v1.2 is current**; adjust path to wherever the PRD lives in this repo)
- `prisma/schema.prisma` — the finalized data model: **27 models, machine-validated against Prisma 7**. Do not restructure it.

Anything tagged **[V1.1]** or **[V2]** in the PRD is out of scope now. Do not build it "while we're here."

## 2. Stack

- **NestJS 10+** (TypeScript strict, CommonJS build) · **PostgreSQL 16** · **Prisma 7** · Redis · Socket.IO — deployed on Railway
- Next.js frontend on Vercel (`Frontend/` in this monorepo)
- Cloudflare R2 for media (presigned uploads) · REST under `/api/v1` · OpenAPI via `@nestjs/swagger`

### Prisma 7 specifics (differs from most tutorials — do NOT "fix" it back to v6 patterns)
- Pin `prisma`, `@prisma/client`, `@prisma/adapter-pg` to the same `^7.9`. Also install `pg` and `dotenv`.
- The datasource **URL lives in `prisma.config.ts`**, not in `schema.prisma`. v7 removed `url` from the schema block — do not add it back.
- Generator is `prisma-client` with `output = "../src/generated/prisma"` and `moduleFormat = "cjs"`.
- **Import the client from `src/generated/prisma/client`** (or the entry file the generator actually emits — check the folder after the first generate). Never from `@prisma/client`.
- Add `src/generated/` to `.gitignore`; run `prisma generate` in the Railway build step.
- Runtime connects through a **driver adapter** (§7), not a connection URL on the client.

## 3. Architecture — Pragmatic Modular Monolith

Layering per feature module: **Controller → Service → Prisma.** No repositories, no use-case classes, no mappers, no 4-layer ceremony. The service IS the business-logic layer and calls `PrismaService` directly.

Hard boundary rules:
1. **A module only touches its own tables.** The posts service never queries `users` directly — it calls a method exported by the profiles module, or selects relations through its own aggregate root.
2. **Cross-module communication is explicit:** import the other module and inject its exported service, or emit an event via `@nestjs/event-emitter` (e.g. `post.liked` → notifications listens). Side-effect chains go through events so the origin module stays ignorant of its consumers.

Also:
- Controllers are thin: validate input (DTO), call one service method, return. No business logic, no Prisma, no try/catch theater.
- `class-validator` DTOs on every input. Global `ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true })`.
- No `shared/services` dumping ground. `src/common/` holds only cross-cutting infrastructure: exception filter, interceptors, decorators (`@Public`, `@CurrentUser`), guards, pipes. Never business logic.
- Escalate abstraction only on concrete pain, with approval. No interfaces/ports "for testability" preemptively.

### Module anatomy
```
src/
  common/            # filter, interceptors, decorators, guards, pipes
  prisma/            # PrismaService (@Global module)
  auth/
    auth.module.ts
    auth.controller.ts
    auth.service.ts
    dto/
    guards/          # JwtAuthGuard etc. live with their module
  profiles/ posts/ media/ feed/ likes/ saves/ comments/ follows/
  search/ messaging/ notifications/ admin/
  generated/prisma/  # generator output — gitignored
```

## 4. Prisma workflow

`schema.prisma` is the **only** source of truth for structure. Change flow: edit schema → `npx prisma migrate dev --name <descriptive_name>` → review generated SQL → commit schema + migration together.

First-time setup (exact sequence):
```bash
npx prisma migrate dev --name init
npx prisma migrate dev --create-only --name constraints_triggers_indexes
# paste the ENTIRE SQL block from §6 into the generated empty migration.sql
npx prisma migrate dev
npx prisma generate
```

Rules:
- Hand-written SQL (CHECKs, partial indexes, triggers, extensions) goes in **`--create-only` migrations**. Applying it outside the migration system means production will not have it.
- **NEVER run `prisma migrate reset`** without explicit user confirmation in that session. It drops the database.
- **NEVER edit a migration that has already been applied** anywhere. Fix forward with a new migration.
- **NEVER use `prisma db push`** — it bypasses migration history.
- Production (Railway) runs `npx prisma migrate deploy` in the release step. Never `migrate dev` against production.
- Schema changes beyond what the PRD specifies require asking first.

## 5. Database access rules

- **Counters are trigger-maintained.** Never `likes_count + 1` in application code — like/unlike only inserts/deletes the `post_likes` row; triggers do the rest. Same for `comments_count`, `followers_count`, `following_count`, `last_message_at`.
- **Soft deletes:** every read of `posts`, `comments`, `messages` filters `deletedAt: null` (except admin surfaces). "Delete" endpoints set `deletedAt`, never `.delete()`.
- **Select whitelists on `users`:** any query returning user data uses an explicit `select`. `passwordHash` and `phone` never leave the API, `email` only to its owner via `/auth/me`. There is no "return the whole user row" anywhere.
- **BigInt trap:** `Message.id`, `ProfileView.id`, `AdminAction.id` are `BigInt`. `JSON.stringify` throws on BigInt — serialize with `.toString()` in response mapping. Do it in the message DTO from day one, not after the first 500.
- Likes/saves/follows are **idempotent by constraint**: attempt the insert, catch Prisma `P2002`, return success. No check-then-insert (race).
- Conversations: **services MUST sort the two participant UUIDs** (`a < b`) before insert — the DB CHECK will reject unordered pairs.
- Keyset pagination everywhere (`created_at,id` for posts; `id` for messages). **No OFFSET** on unbounded lists. Every list endpoint returns `{ "items": [...], "nextCursor": "..." | null }`.

## 6. Raw SQL migration — paste verbatim into the `--create-only` migration

```sql
-- ============ EXTENSIONS ============
-- Trigram similarity, chosen over tsvector for names: stemming does nothing for
-- proper nouns, and Egyptian names arrive as Mohamed / Mohammed / Muhammad.
CREATE EXTENSION IF NOT EXISTS pg_trgm;
-- Normalises Arabic diacritics and Latin accents so أحمد and احمد match.
CREATE EXTENSION IF NOT EXISTS unaccent;

-- ============ CHECK CONSTRAINTS ============
-- The app layer ALSO validates these (for good error messages); the database is
-- the last line that a second write path cannot bypass.
ALTER TABLE follows
  ADD CONSTRAINT chk_no_self_follow CHECK (follower_id <> following_id);

-- Canonical participant ordering; with the unique (a,b) index this makes
-- duplicate conversations structurally impossible in either insertion order.
ALTER TABLE conversations
  ADD CONSTRAINT chk_participant_order CHECK (participant_a_id < participant_b_id);

ALTER TABLE club_affiliations
  ADD CONSTRAINT chk_affiliation_dates CHECK (end_date IS NULL OR end_date > start_date);

ALTER TABLE certifications
  ADD CONSTRAINT chk_certification_dates
  CHECK (expiry_date IS NULL OR issue_date IS NULL OR expiry_date > issue_date);

-- 4 positional slots. Combined with UNIQUE (post_id, position) from the Prisma
-- schema, this caps a post at 4 images STRUCTURALLY — no counting trigger needed.
ALTER TABLE post_images
  ADD CONSTRAINT chk_post_image_position CHECK (position >= 0 AND position <= 8);

-- Content must be non-empty after trimming.
ALTER TABLE posts
  ADD CONSTRAINT chk_post_content_not_blank CHECK (length(btrim(content)) > 0);
ALTER TABLE comments
  ADD CONSTRAINT chk_comment_content_not_blank CHECK (length(btrim(content)) > 0);
ALTER TABLE messages
  ADD CONSTRAINT chk_message_content_not_blank CHECK (length(btrim(content)) > 0);

-- Catches any write path that forgets to lowercase the email.
ALTER TABLE users
  ADD CONSTRAINT chk_users_email_lowercase CHECK (email = lower(email));

-- ============ PARTIAL INDEXES ============
-- THE feed index: newest first, live posts only — soft-deleted rows should not
-- occupy the index at all. Supports keyset pagination on (created_at, id).
CREATE INDEX idx_posts_feed ON posts (created_at DESC, id DESC)
  WHERE deleted_at IS NULL;

-- "Current" affiliation lookups = rows where end_date IS NULL.
CREATE INDEX idx_affiliations_current ON club_affiliations (club_id)
  WHERE end_date IS NULL;
CREATE INDEX idx_affiliations_current_user ON club_affiliations (user_id)
  WHERE end_date IS NULL;

-- A user may hold only ONE open affiliation per club at a time.
CREATE UNIQUE INDEX uq_affiliation_one_current_per_club
  ON club_affiliations (user_id, club_id) WHERE end_date IS NULL;

-- Unread notification badge — runs on every page load.
CREATE INDEX idx_notifications_unread ON notifications (user_id, created_at DESC)
  WHERE read_at IS NULL;

-- Unread message count per conversation.
CREATE INDEX idx_messages_unread ON messages (conversation_id, sender_id)
  WHERE read_at IS NULL AND deleted_at IS NULL;

-- Live refresh tokens only.
CREATE INDEX idx_refresh_tokens_active ON refresh_tokens (user_id)
  WHERE revoked_at IS NULL;

-- Open moderation queue.
CREATE INDEX idx_reports_open ON reports (created_at)
  WHERE status = 'PENDING';

-- ============ TRIGRAM SEARCH INDEXES ============
CREATE INDEX idx_users_full_name_trgm ON users USING GIN (full_name gin_trgm_ops);
-- "Ahly" and "الأهلي" must both resolve to the club.
CREATE INDEX idx_clubs_name_en_trgm ON clubs USING GIN (name_en gin_trgm_ops);
CREATE INDEX idx_clubs_name_ar_trgm ON clubs USING GIN (name_ar gin_trgm_ops);

-- ============ COUNTER TRIGGERS ============
-- Triggers, not application code: a trigger cannot be bypassed by a second
-- write path, a manual SQL fix, or a seed script.

-- Likes are hard-deleted rows: INSERT/DELETE only.
CREATE OR REPLACE FUNCTION sync_post_likes_count() RETURNS trigger AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE posts SET likes_count = likes_count + 1 WHERE id = NEW.post_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE posts SET likes_count = GREATEST(likes_count - 1, 0) WHERE id = OLD.post_id;
  END IF;
  RETURN NULL;
END $$ LANGUAGE plpgsql;

CREATE TRIGGER trg_post_likes_count
AFTER INSERT OR DELETE ON post_likes
FOR EACH ROW EXECUTE FUNCTION sync_post_likes_count();

-- Comments are SOFT deleted: the counter reflects VISIBLE comments, so the
-- deleted_at transition must move it in both directions.
CREATE OR REPLACE FUNCTION sync_post_comments_count() RETURNS trigger AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.deleted_at IS NULL THEN
      UPDATE posts SET comments_count = comments_count + 1 WHERE id = NEW.post_id;
    END IF;
  ELSIF TG_OP = 'DELETE' THEN
    IF OLD.deleted_at IS NULL THEN
      UPDATE posts SET comments_count = GREATEST(comments_count - 1, 0) WHERE id = OLD.post_id;
    END IF;
  ELSIF TG_OP = 'UPDATE' THEN
    IF OLD.deleted_at IS NULL AND NEW.deleted_at IS NOT NULL THEN
      UPDATE posts SET comments_count = GREATEST(comments_count - 1, 0) WHERE id = NEW.post_id;
    ELSIF OLD.deleted_at IS NOT NULL AND NEW.deleted_at IS NULL THEN
      UPDATE posts SET comments_count = comments_count + 1 WHERE id = NEW.post_id;
    END IF;
  END IF;
  RETURN NULL;
END $$ LANGUAGE plpgsql;

CREATE TRIGGER trg_post_comments_count
AFTER INSERT OR UPDATE OF deleted_at OR DELETE ON comments
FOR EACH ROW EXECUTE FUNCTION sync_post_comments_count();

-- Follow counts: both directions, same transaction as the follow row.
CREATE OR REPLACE FUNCTION sync_follow_counts() RETURNS trigger AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE users SET followers_count = followers_count + 1 WHERE id = NEW.following_id;
    UPDATE users SET following_count = following_count + 1 WHERE id = NEW.follower_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE users SET followers_count = GREATEST(followers_count - 1, 0) WHERE id = OLD.following_id;
    UPDATE users SET following_count = GREATEST(following_count - 1, 0) WHERE id = OLD.follower_id;
  END IF;
  RETURN NULL;
END $$ LANGUAGE plpgsql;

CREATE TRIGGER trg_follow_counts
AFTER INSERT OR DELETE ON follows
FOR EACH ROW EXECUTE FUNCTION sync_follow_counts();

-- Inbox ordering. Monotonic guard: an out-of-order insert can never move
-- last_message_at backwards.
CREATE OR REPLACE FUNCTION sync_conversation_last_message() RETURNS trigger AS $$
BEGIN
  UPDATE conversations
     SET last_message_at = NEW.created_at
   WHERE id = NEW.conversation_id
     AND (last_message_at IS NULL OR last_message_at < NEW.created_at);
  RETURN NULL;
END $$ LANGUAGE plpgsql;

CREATE TRIGGER trg_conversation_last_message
AFTER INSERT ON messages
FOR EACH ROW EXECUTE FUNCTION sync_conversation_last_message();

-- ============ STRUCTURAL RULE TRIGGERS ============
-- Single-level replies: a reply may not have a parent that itself has a
-- parent, and must belong to the same post. Requires a lookup, so not a CHECK.
CREATE OR REPLACE FUNCTION enforce_single_level_replies() RETURNS trigger AS $$
DECLARE
  grandparent UUID;
  parent_post UUID;
BEGIN
  IF NEW.parent_comment_id IS NULL THEN
    RETURN NEW;
  END IF;
  SELECT parent_comment_id, post_id INTO grandparent, parent_post
    FROM comments WHERE id = NEW.parent_comment_id;
  IF grandparent IS NOT NULL THEN
    RAISE EXCEPTION 'Comment replies are limited to one level'
      USING ERRCODE = 'check_violation';
  END IF;
  IF parent_post <> NEW.post_id THEN
    RAISE EXCEPTION 'Reply must belong to the same post as its parent'
      USING ERRCODE = 'check_violation';
  END IF;
  RETURN NEW;
END $$ LANGUAGE plpgsql;

CREATE TRIGGER trg_single_level_replies
BEFORE INSERT OR UPDATE OF parent_comment_id ON comments
FOR EACH ROW EXECUTE FUNCTION enforce_single_level_replies();

-- ============ RECONCILIATION HELPERS ============
-- Counters can drift after a manual fix or a restore. Call from a scheduled
-- job (@nestjs/schedule) — weekly is enough at this scale. Triggers are the
-- write path; reconciliation is the safety net.
CREATE OR REPLACE FUNCTION reconcile_post_counters() RETURNS void AS $$
BEGIN
  UPDATE posts p SET
    likes_count    = COALESCE((SELECT count(*) FROM post_likes l WHERE l.post_id = p.id), 0),
    comments_count = COALESCE((SELECT count(*) FROM comments c
                                WHERE c.post_id = p.id AND c.deleted_at IS NULL), 0);
END $$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION reconcile_user_follow_counts() RETURNS void AS $$
BEGIN
  UPDATE users u SET
    followers_count = COALESCE((SELECT count(*) FROM follows f WHERE f.following_id = u.id), 0),
    following_count = COALESCE((SELECT count(*) FROM follows f WHERE f.follower_id = u.id), 0);
END $$ LANGUAGE plpgsql;
```

## 7. PrismaService (reference implementation)

```typescript
// src/prisma/prisma.service.ts
import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    super({
      adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }),
    });
  }
  async onModuleInit() {
    await this.$connect();
  }
  async onModuleDestroy() {
    await this.$disconnect();
  }
}
```
Expose from a `@Global()` `PrismaModule`. If the generated client's entry file differs (check `src/generated/prisma/` after the first generate), adjust the import path — do not fight the generator.

## 8. API conventions

- Error envelope, always:
```json
{ "success": false, "error": { "code": "VALIDATION_ERROR", "message": "...", "details": [], "correlationId": "..." } }
```
- One global `AllExceptionsFilter` produces it. Map Prisma errors there: `P2002` → 409, `P2025` → 404. Prisma error codes never reach clients.
- `code` is a stable machine string — the frontend translates it; the English `message` is a dev fallback and is never rendered by the UI.
- **404, not 403**, for resources the caller cannot see — don't leak existence.
- Success responses are the resource itself or `{ items, nextCursor }` — no `{ success: true }` wrapper.
- Every response carries `X-Correlation-Id` (interceptor-assigned UUID, logged with every error).
- Status discipline: 400 validation / 401 unauthenticated / 403 authenticated-but-forbidden (only where existence isn't secret) / 404 / 409 conflict / 429 rate-limited.

## 9. Auth invariants

- Access token: JWT, **15 min**, returned in body, held in memory client-side. Refresh token: opaque random, **30 days**, `httpOnly` + `Secure` + `SameSite=Strict` cookie, `Path=/api/v1/auth`.
- Refresh tokens stored **hashed** (SHA-256) in `refresh_tokens`; rotated on every use; reuse of a rotated token ⇒ revoke the entire `familyId`. This is the breach tripwire — implement it, test it.
- Passwords: bcrypt cost **12**. Login failures are a uniform 401 `INVALID_CREDENTIALS` — never reveal which field was wrong. Rate-limit login/register/refresh hard (`@nestjs/throttler` + tighter per-route overrides).
- **The SameSite trap:** cookies require API and frontend on the same site — `api.kooora.com` + `kooora.com` (custom domains) before auth is testable in staging/prod. `*.vercel.app` → `*.railway.app` is cross-site: the cookie will silently never arrive. Local dev works same-origin via the Next.js proxy. Do not "fix" a missing cookie by weakening SameSite or CORS.
- Frontend contract: the app boots with `POST /auth/refresh` to obtain the first access token; the HTTP client performs **exactly one** silent refresh-and-retry on 401, then logs out.
- JWT payload: `sub` (userId), `role`, `status`. Guards read identity **only** from the verified token — never from a body/query/header field.
- `JwtAuthGuard` is **global** (`APP_GUARD`). Public routes opt out with `@Public()`. Never the reverse.
- Registration can never create an `AdminProfile`, and `role` in a JWT is never trusted for admin routes — `AdminGuard` checks `admin_profiles` in the DB.
- `PENDING_PROFILE` users may only call profile-completion and auth endpoints; everything else returns 403 `PROFILE_INCOMPLETE`.
- Never log tokens, password hashes, or cookies. Correlation id + userId is enough.

## 10. Media (Cloudflare R2)

Binary data never passes through the API. Presigned PUT only:
```
client → POST /media/presign  → { uploadUrl, key, publicUrl }
client → PUT  <uploadUrl>     → R2 directly
client → POST /posts { imageKeys: [...] }
API    → verify each key BEFORE persisting
```
Server-side verification is mandatory before any key is written to the database:
1. Key prefix must be `posts/{userId}/` or `avatars/{userId}/` — this is how ownership is proven.
2. `HeadObject` must succeed and report ≤ 5 MB.
3. **Magic-byte check** via a 16-byte ranged GET. Client-declared `contentType` is untrustworthy — an HTML file served from the media domain is a stored-XSS vector.

Object keys: `{purpose}/{userId}/{uuid}.{ext}`. Presign TTL: 300 s. Allowed types: JPEG, PNG, WebP only.

## 11. Real-time (Socket.IO)

- Redis adapter wired from the first commit; `transports: ['websocket']` only (no long-poll upgrade ⇒ no sticky sessions).
- Authenticate on handshake via `handshake.auth.token`; disconnect on failure. Socket.IO CORS lists exact origins, never `*`. Payload cap 64 KB.
- **Every socket joins a `user:{userId}` room on connect.** Emit to rooms, never socket IDs — users have multiple tabs/devices; rooms survive reconnects.
- **The gateway never touches Prisma.** It calls `MessagesService`, exactly as a controller would. Gateways are transport, not logic.
- **Persist, then emit.** Never emit first — a failed emit must still leave a durable message.
- Every socket event handler verifies the caller is a participant — a `WsParticipantGuard` on the gateway, not inline checks.
- Socket events are rate-limited server-side (`message:send` 30/min, `typing:*` 10/min). The HTTP throttler does not cover sockets.
- Reconnect gap-fill is mandatory: `GET /conversations/:id/messages?after=<id>`. Socket.IO does not buffer across a real disconnect.

## 12. Security invariants

- Ownership checks in the service layer from `sub`: update/delete of posts, comments, profiles verifies the row belongs to the caller (or caller is admin). Foreign resources return 404 (§8).
- No string-interpolated SQL. Where raw SQL is unavoidable (trigram search), parameterized `$queryRaw` tagged templates only.
- `helmet`, strict CORS (exact origins + credentials), and body-size limits configured in `main.ts` from day one.

## 13. Testing

e2e entry point is npm run test:e2e only. npx jest --config ./test/jest-e2e.json bypasses the required --experimental-vm-modules node flag and will fail.

Priority order (test what would be catastrophic, not what is easy):
1. **Authorization matrix** (e2e): every mutating endpoint × {anonymous, wrong user, right user, admin}. Written alongside each feature, not later. This suite must exist before launch.
2. Auth flows: register → verify → login → refresh rotation → reuse-detection revokes the family.
3. Business invariants: like idempotency, no self-follow, conversation uniqueness, soft-delete visibility, counter correctness after like/unlike/comment/delete-comment.
4. **Integration tests against real Postgres in Docker** over mocking PrismaService — higher confidence per hour. Mock only at module seams (mail, R2). Unit tests only for genuinely complex pure logic (token rotation, cursor encoding). Mocking Prisma to assert Prisma was called is not a test — skip it.

## 14. Commands

### Cold start — from a powered-off machine to a working stack

Three commands, in this order. Each runs in its own shell and stays running;
none of them daemonise. Repo layout is `backend/` and `Frontend/` — note the
casing, it is lowercase `backend` in git and must stay that way (§14, "Casing").

```bash
# 1. Database — from backend/
docker compose up -d
```
Occupies **host port 5433** (container 5432).
Succeeded when `docker ps` lists `postgres_db` as `Up`, and
`docker exec postgres_db psql -U myuser -d mydatabase -c "select version();"`
prints **PostgreSQL 16**.
⚠ Port **5432 belongs to the native `postgresql-x64-18` Windows service** — a
different server with none of this schema in it. If `DATABASE_URL` ever says
5432, the API talks to the wrong database and tables appear to vanish. It must
say **5433**.

```bash
# 2. API — from backend/, second shell
npm run start:dev
```
Occupies **port 3000**, all routes under the `/api/v1` prefix.
Succeeded when the log ends with `Nest application successfully started`.
Verify: `curl -o /dev/null -w "%{http_code}" http://localhost:3000/api/v1` → `200`.
Swagger is at <http://localhost:3000/api/v1/docs>.
`EADDRINUSE ... :::3000` means a previous run is still alive — find it with
`netstat -ano | grep ":3000 "` and kill that PID. Nest logs
`successfully started` *before* it binds the port, so that line alone does not
mean the server is listening; the `curl` is the real check.

```bash
# 3. Web — from Frontend/, third shell
npm run dev
```
Occupies **port 3001**.
Succeeded when it prints `✓ Ready in <n>ms`.
Verify: <http://localhost:3001/register> renders the form (and `/ar/register`
renders it right-to-left).
The browser never calls port 3000 directly — `next.config.ts` rewrites
`/api/v1/*` to `API_PROXY_TARGET` so the refresh cookie stays first-party (§9).
So the frontend starts fine with the API down, and only fails on submit.

### Casing

The directory is `backend/`, lowercase, in git and on disk. Windows is
case-insensitive so `cd Backend` works locally and hides a mismatch that breaks
on Linux at deploy time. Check with `git ls-files | grep -oE '^[^/]+/' | sort -u`
— it must print exactly `Frontend/` and `backend/`, never both spellings.

### Everything else

```bash
npm run build && npm run start:prod
npx prisma migrate dev --name <name>
npx prisma migrate deploy        # production only
npx prisma generate
npx prisma studio
npm run test / npm run test:e2e
```

Frontend checks run as one attributed suite: `npm run check` in `Frontend/`
prints `✓ [n/4] <step>` per step and names the step that failed. Never chain
these with bare `&&` — a failing step then reads as a broken project instead of
a broken step. Next 16 removed `next lint`; lint is plain `eslint`.

## 15. Ask before doing

- `prisma migrate reset`, dropping/recreating the database, deleting migration files
- Editing any already-applied migration
- Schema changes not specified in the PRD; new enum values; changing id types
- Adding dependencies beyond the established stack
- Changing error codes already in use, token lifetimes, cookie attributes
- Anything tagged [V1.1]/[V2] in the PRD

## 16. Build order & definition of done

Order: **`common/` (filter, correlation, ValidationPipe, `@Public`, `@CurrentUser`) → `prisma/` → `auth` → `profiles` (+ reference-data seed) → `posts` + `media` → `feed`/`likes`/`saves`/`comments` → `follows` → `search` → `notifications` → `messaging` + realtime last.**

A module is done when: DTOs validate all inputs · service enforces ownership + soft-delete filters + select whitelists · errors flow through the global filter with stable codes · list endpoints use keyset pagination · authorization-matrix tests pass · OpenAPI annotations present.

## 17. Build log

- Auth module: complete, verified against real Postgres 16 (66/66 e2e). Migrations `init` + `constraints_triggers_indexes` applied.
- Validation parity closed between auth and profiles: `register.dto.ts` now uses PRD 9.2's headline 120 / bio 1000 (was 160/2000), and registration validates city-belongs-to-country via `ReferenceService.assertCityInCountry` (AuthModule imports ReferenceModule) — the FKs prove existence only. Both are regression-tested in `auth-flow.e2e-spec.ts`, verified failing without the fix.
- Profiles + reference modules: complete (121/121 e2e total, also proven with `--maxWorkers=4`). Completion at `POST /auth/register/profile`; public profiles expose computed `age`, never DOB. Reference seed (`npm run db:seed` / `npx prisma db seed`, ts-node) is idempotent: EG+SA countries, 4 leagues, 18 Egyptian Premier League clubs. Role→table map in `src/profiles/role-profile.map.ts` — `CLUB_ADMIN` → `club_admin_profiles`; `admin_profiles` is unreachable from any registration/completion path. Build note: `prisma/` and `prisma.config.ts` are excluded in `tsconfig.build.json` so dist keeps the `dist/main.js` layout `start:prod` needs — do not re-include them.
- Career module: complete (156/156 e2e total, also proven with `--maxWorkers=4`). Certifications + club affiliations (FR-PROF-4/5), exactly the eight routes PRD 9.2 lists — no `GET /users/:id/certifications`, because FR-PROF-1 already embeds them in `GET /users/:id`, which is the additive slot profiles reserved. Role-agnostic: no role switch anywhere. Select/order constants live in `src/career/career.map.ts` and are shared with the profile embed so the two shapes cannot drift; the dependency runs career → profiles (`ProfilesService.assertUserVisible`) and clubs go through `ReferenceService.assertClubExists` — **ProfilesModule must never import CareerModule back.** `isCurrent` is derived from `endDate IS NULL` in `mapAffiliation`, never stored. Date rules are compared at **UTC-day granularity** on purpose: the `@db.Date` CHECKs compare DATEs, so an instant-level app check would let a same-day-later-clock-time value through into a raw 23514 the filter can only render as a 500. The only affiliation overlap rejected is a second OPEN stint at the same club (`uq_affiliation_one_current_per_club` → P2002 → 409 `AFFILIATION_ALREADY_OPEN`); open stints at different clubs and overlapping ranges stay legal per PRD 9.2 edge cases.
- Known PRD/schema divergence (schema wins, no migration): PRD 9.2 FR-PROF-4 names `title` / `issuing_organization` / `credential_url`; the columns are `name` / `issuer`, and there is **no** credential-URL column. The API is built to the schema. Closing the gap would need a migration and a PRD amendment — decide which is wrong before writing either.
- Incident: a hand-edited init migration.sql picked up a trailing comma after apply — caused a P3018 reset failure. Lesson already in §4 ("never edit an applied migration"); this is the concrete instance that proved why.
- **Divergence — password length: the frontend is deliberately NARROWER than this API, and the API is the one that is wrong.** `register.dto.ts` declares `@MaxLength(128)`; the frontend caps new passwords at **72 UTF-8 bytes**, measured with `TextEncoder`, in `Frontend/src/lib/validation/account.ts` (`PASSWORD_MAX_BYTES`). bcrypt silently truncates its input past 72 bytes, so everything this API accepts above that is a tail that never reaches the hash — and the user is told nothing, which is worse than a lower cap, because a long password invites confidence it has not earned. Reproduced against this backend, twice: a 100-character ASCII password and its first 72 characters both authenticate the same account (200/200), and — the case that matters for the go-to-market — a 41-character **Arabic** password and its first 36 characters do the same. Arabic is 2 bytes per character in UTF-8, so the real ceiling in the primary market is ~36 characters, not 128. Applied on registration and password reset only; **login is deliberately uncapped**, because that is a creation rule and enforcing it at sign-in would lock someone out rather than protect them.
  - **Follow-up queued: change `register.dto.ts` to a 72-byte cap.** Do not simply write `@MaxLength(72)` and close it — `class-validator`'s `@MaxLength` counts UTF-16 code units, not bytes, so `@MaxLength(72)` still admits 144 bytes of Arabic (verified) and leaves the same defect for half the input space. Closing it properly needs a byte-length constraint (`Buffer.byteLength(value, 'utf8') <= 72`) via a custom validator. Note also that `@MinLength(10)` is character-based and should stay that way — 10 characters can never exceed 40 bytes, so the two units cannot conflict.
  - Until that lands the frontend is the only thing enforcing the real limit, so a non-browser client can still create a truncated password. This is a correctness gap in the API, not a UI preference.