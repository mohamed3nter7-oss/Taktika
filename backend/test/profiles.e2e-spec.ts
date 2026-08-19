import { JwtService } from '@nestjs/jwt';
import { randomUUID } from 'node:crypto';
import { calculateAge } from '../src/auth/auth.logic';
import {
  LeagueLevel,
  PlayerPosition,
  PreferredFoot,
  UserRole,
  UserStatus,
} from '../src/generated/prisma/client';
import {
  ApiClient,
  asError,
  asJson,
  clearE2eUsers,
  clearReferenceData,
  cookieHeader,
  createE2eApp,
  refreshCookieValue,
  seedReferenceData,
  suiteDomain,
  uniqueEmail,
  type E2eContext,
  type ReferenceData,
  type SessionBody,
} from './support/e2e';

/**
 * Profiles module against real Postgres — CLAUDE.md §13 priorities 1–3 for
 * this surface: the authorization matrix, the PENDING_PROFILE → ACTIVE
 * lifecycle, role/table invariants (a CLUB_ADMIN must never touch
 * admin_profiles), completion idempotency, and select-whitelist leaks.
 *
 * On the matrix's "wrong user" column: the mutating routes here are all under
 * /users/me and read identity from the verified token only — there is no
 * target id in path or body, so the wrong-user cell is structurally absent
 * rather than merely tested.
 *
 * This suite owns email domain profiles.e2e.test and country codes ZP + ZQ
 * (ZQ exists to prove a city cannot be paired with the wrong country).
 */
const SUITE = 'profiles';
const COUNTRY_CODE = 'ZP';
const FOREIGN_COUNTRY_CODE = 'ZQ';
const PASSWORD = 'profiles-Pass-123';
const DOB = new Date('2000-06-15');

interface RegisteredBody {
  id: string;
  email: string;
}

describe('Profiles module (e2e, real Postgres)', () => {
  let ctx: E2eContext;
  let jwt: JwtService;
  let ref: ReferenceData;
  let foreignRef: ReferenceData;
  let clubs: Record<'united' | 'rovers' | 'wanderers' | 'athletic', number>;

  const tokenFor = (sub: string, role: UserRole, status: UserStatus) =>
    jwt.sign({ sub, role, status });

  /** Direct insert — the fast fixture path; no bcrypt, no HTTP. */
  async function insertUser(role: UserRole, status: UserStatus) {
    const user = await ctx.prisma.user.create({
      data: {
        email: uniqueEmail(SUITE),
        passwordHash: '$2b$12$not.used.by.this.suite',
        fullName: 'Profiles Fixture',
        role,
        dateOfBirth: DOB,
        countryId: ref.countryId,
        cityId: ref.cityId,
        phone: '+201001112233',
        status,
      },
      select: { id: true, email: true },
    });
    return { ...user, token: tokenFor(user.id, role, status) };
  }

  /** ACTIVE player with their role row in place — the steady state. */
  async function activePlayer(
    positions: {
      primary?: PlayerPosition;
      secondary?: PlayerPosition | null;
    } = {},
  ) {
    const user = await insertUser(UserRole.PLAYER, UserStatus.ACTIVE);
    await ctx.prisma.playerProfile.create({
      data: {
        userId: user.id,
        primaryPosition: positions.primary ?? PlayerPosition.STRIKER,
        secondaryPosition: positions.secondary ?? null,
        preferredFoot: PreferredFoot.RIGHT,
        leagueLevel: LeagueLevel.PREMIER,
      },
    });
    return user;
  }

  async function activeCoach() {
    const user = await insertUser(UserRole.COACH, UserStatus.ACTIVE);
    await ctx.prisma.coachProfile.create({
      data: { userId: user.id, coachType: 'HEAD' },
    });
    return user;
  }

  async function activeClubAdmin(clubId: number) {
    const user = await insertUser(UserRole.CLUB_ADMIN, UserStatus.ACTIVE);
    await ctx.prisma.clubAdminProfile.create({
      data: { userId: user.id, clubId },
    });
    return user;
  }

  /** The mail seam logs the token in non-production; this is how we read it. */
  const verificationTokenFor = (userId: string): string => {
    const line = ctx.logs
      .filter(
        (l) =>
          l.level === 'debug' &&
          l.message.includes(`verification token for ${userId}`),
      )
      .pop();
    if (!line) throw new Error(`no verification token logged for ${userId}`);
    return line.message.slice(line.message.lastIndexOf(': ') + 2);
  };

  const PLAYER_BLOCK = {
    primaryPosition: 'STRIKER',
    secondaryPosition: 'RIGHT_WINGER',
    preferredFoot: 'LEFT',
    leagueLevel: 'PREMIER',
    heightCm: 182,
    weightKg: 76,
    jerseyNumber: 10,
    portfolioLink: 'https://example.com/reel',
  };

  beforeAll(async () => {
    ctx = await createE2eApp();
    jwt = ctx.app.get(JwtService);
    await clearE2eUsers(ctx.prisma, SUITE);
    await clearReferenceData(ctx.prisma, COUNTRY_CODE);
    await clearReferenceData(ctx.prisma, FOREIGN_COUNTRY_CODE);
    ref = await seedReferenceData(ctx.prisma, COUNTRY_CODE);
    foreignRef = await seedReferenceData(ctx.prisma, FOREIGN_COUNTRY_CODE);

    const names = {
      united: 'ZP United',
      rovers: 'ZP Rovers',
      wanderers: 'ZP Wanderers',
      athletic: 'ZP Athletic',
    } as const;
    clubs = { united: 0, rovers: 0, wanderers: 0, athletic: 0 };
    for (const key of Object.keys(names) as (keyof typeof names)[]) {
      const club = await ctx.prisma.club.create({
        data: { nameEn: names[key], countryId: ref.countryId },
        select: { id: true },
      });
      clubs[key] = club.id;
    }
  });

  afterAll(async () => {
    // Users first: deleting them cascades club_admin_profiles, whose club
    // reference would otherwise Restrict-block the club cleanup.
    await clearE2eUsers(ctx.prisma, SUITE);
    await clearReferenceData(ctx.prisma, COUNTRY_CODE);
    await clearReferenceData(ctx.prisma, FOREIGN_COUNTRY_CODE);
    await ctx.close();
  });

  // ==========================================================================
  // POST /auth/register/profile — completion
  // ==========================================================================

  describe('POST /auth/register/profile', () => {
    it('rejects an anonymous caller', async () => {
      const res = await new ApiClient(ctx.server)
        .post('/auth/register/profile')
        .send({ player: PLAYER_BLOCK })
        .expect(401);
      expect(asError(res).error.code).toBe('UNAUTHORIZED');
    });

    it('creates the role row, activates the account, and persists every field', async () => {
      const user = await insertUser(
        UserRole.PLAYER,
        UserStatus.PENDING_PROFILE,
      );

      const res = await new ApiClient(ctx.server)
        .post('/auth/register/profile')
        .set('Authorization', `Bearer ${user.token}`)
        .send({ player: PLAYER_BLOCK })
        .expect(201);

      const body = asJson<{ status: string; profile: typeof PLAYER_BLOCK }>(
        res,
      );
      expect(body.status).toBe('ACTIVE');
      expect(body.profile).toMatchObject(PLAYER_BLOCK);

      // DB truth, not just the echo: this is the canary for a forgotten
      // @Type() on the nested block — whitelisting would silently strip every
      // field and store defaults/nulls.
      const row = await ctx.prisma.playerProfile.findUnique({
        where: { userId: user.id },
      });
      expect(row).toMatchObject(PLAYER_BLOCK);

      const dbUser = await ctx.prisma.user.findUnique({
        where: { id: user.id },
        select: { status: true },
      });
      expect(dbUser?.status).toBe(UserStatus.ACTIVE);
    });

    it("rejects a block that does not match the caller's role", async () => {
      const user = await insertUser(
        UserRole.PLAYER,
        UserStatus.PENDING_PROFILE,
      );

      const res = await new ApiClient(ctx.server)
        .post('/auth/register/profile')
        .set('Authorization', `Bearer ${user.token}`)
        .send({ coach: { coachType: 'HEAD' } })
        .expect(400);
      expect(asError(res).error.code).toBe('ROLE_MISMATCH');

      // Nothing happened: no row in either table, status untouched.
      expect(
        await ctx.prisma.coachProfile.findUnique({
          where: { userId: user.id },
        }),
      ).toBeNull();
      expect(
        await ctx.prisma.playerProfile.findUnique({
          where: { userId: user.id },
        }),
      ).toBeNull();
      const dbUser = await ctx.prisma.user.findUnique({
        where: { id: user.id },
        select: { status: true },
      });
      expect(dbUser?.status).toBe(UserStatus.PENDING_PROFILE);
    });

    it('rejects an empty body and a body with two role blocks', async () => {
      const user = await insertUser(
        UserRole.PLAYER,
        UserStatus.PENDING_PROFILE,
      );
      const api = new ApiClient(ctx.server);

      const empty = await api
        .post('/auth/register/profile')
        .set('Authorization', `Bearer ${user.token}`)
        .send({})
        .expect(400);
      expect(asError(empty).error.code).toBe('ROLE_MISMATCH');

      const both = await api
        .post('/auth/register/profile')
        .set('Authorization', `Bearer ${user.token}`)
        .send({ player: PLAYER_BLOCK, coach: { coachType: 'HEAD' } })
        .expect(400);
      expect(asError(both).error.code).toBe('ROLE_MISMATCH');
    });

    it('rejects unknown keys inside the nested block', async () => {
      const user = await insertUser(
        UserRole.PLAYER,
        UserStatus.PENDING_PROFILE,
      );

      const res = await new ApiClient(ctx.server)
        .post('/auth/register/profile')
        .set('Authorization', `Bearer ${user.token}`)
        .send({ player: { ...PLAYER_BLOCK, foo: 'bar' } })
        .expect(400);

      expect(asError(res).error.code).toBe('VALIDATION_ERROR');
      expect(JSON.stringify(asError(res).error.details)).toContain('foo');
    });

    it('rejects the playersRecommended system counter from a scout', async () => {
      const user = await insertUser(UserRole.SCOUT, UserStatus.PENDING_PROFILE);

      const res = await new ApiClient(ctx.server)
        .post('/auth/register/profile')
        .set('Authorization', `Bearer ${user.token}`)
        .send({ scout: { scoutType: 'INDEPENDENT', playersRecommended: 999 } })
        .expect(400);
      expect(asError(res).error.code).toBe('VALIDATION_ERROR');
    });

    it('rejects secondaryPosition equal to primaryPosition', async () => {
      const user = await insertUser(
        UserRole.PLAYER,
        UserStatus.PENDING_PROFILE,
      );

      const res = await new ApiClient(ctx.server)
        .post('/auth/register/profile')
        .set('Authorization', `Bearer ${user.token}`)
        .send({
          player: {
            ...PLAYER_BLOCK,
            secondaryPosition: PLAYER_BLOCK.primaryPosition,
          },
        })
        .expect(400);
      expect(asError(res).error.code).toBe('VALIDATION_ERROR');
    });

    it('conflicts on a second attempt without duplicating or downgrading', async () => {
      const user = await insertUser(
        UserRole.PLAYER,
        UserStatus.PENDING_PROFILE,
      );
      const api = new ApiClient(ctx.server);

      await api
        .post('/auth/register/profile')
        .set('Authorization', `Bearer ${user.token}`)
        .send({ player: PLAYER_BLOCK })
        .expect(201);

      // Same (now stale) PENDING_PROFILE token — the guard still admits it;
      // the unique constraint is what decides.
      const res = await api
        .post('/auth/register/profile')
        .set('Authorization', `Bearer ${user.token}`)
        .send({ player: PLAYER_BLOCK })
        .expect(409);
      expect(asError(res).error.code).toBe('PROFILE_ALREADY_COMPLETED');

      expect(
        await ctx.prisma.playerProfile.count({ where: { userId: user.id } }),
      ).toBe(1);
      const dbUser = await ctx.prisma.user.findUnique({
        where: { id: user.id },
        select: { status: true },
      });
      expect(dbUser?.status).toBe(UserStatus.ACTIVE);
    });

    describe('CLUB_ADMIN', () => {
      it('creates a club-admin profile and never a platform-admin row', async () => {
        const user = await insertUser(
          UserRole.CLUB_ADMIN,
          UserStatus.PENDING_PROFILE,
        );

        const res = await new ApiClient(ctx.server)
          .post('/auth/register/profile')
          .set('Authorization', `Bearer ${user.token}`)
          .send({
            clubAdmin: { clubId: clubs.united, positionTitle: 'Director' },
          })
          .expect(201);

        const body = asJson<{
          status: string;
          profile: { clubId: number; club: { nameEn: string } };
        }>(res);
        expect(body.status).toBe('ACTIVE');
        expect(body.profile.clubId).toBe(clubs.united);
        expect(body.profile.club.nameEn).toBe('ZP United');

        expect(
          await ctx.prisma.clubAdminProfile.findUnique({
            where: { userId: user.id },
          }),
        ).not.toBeNull();

        // THE trap this module must not fall into: club administration is
        // club_admin_profiles; the platform table stays untouched.
        expect(
          await ctx.prisma.adminProfile.findMany({
            where: {
              user: { email: { endsWith: `@${suiteDomain(SUITE)}` } },
            },
          }),
        ).toEqual([]);
      });

      it('rejects a second admin for an already-managed club, who can then claim another', async () => {
        const rival = await insertUser(
          UserRole.CLUB_ADMIN,
          UserStatus.PENDING_PROFILE,
        );
        const api = new ApiClient(ctx.server);

        // clubs.united was claimed in the previous test.
        const res = await api
          .post('/auth/register/profile')
          .set('Authorization', `Bearer ${rival.token}`)
          .send({ clubAdmin: { clubId: clubs.united } })
          .expect(409);
        expect(asError(res).error.code).toBe('CLUB_ALREADY_MANAGED');

        // The failure left them exactly where they started…
        const dbUser = await ctx.prisma.user.findUnique({
          where: { id: rival.id },
          select: { status: true },
        });
        expect(dbUser?.status).toBe(UserStatus.PENDING_PROFILE);
        expect(
          await ctx.prisma.clubAdminProfile.findUnique({
            where: { userId: rival.id },
          }),
        ).toBeNull();

        // …so claiming a free club still works.
        await api
          .post('/auth/register/profile')
          .set('Authorization', `Bearer ${rival.token}`)
          .send({ clubAdmin: { clubId: clubs.rovers } })
          .expect(201);
      });

      it('rejects an unknown clubId', async () => {
        const user = await insertUser(
          UserRole.CLUB_ADMIN,
          UserStatus.PENDING_PROFILE,
        );

        const res = await new ApiClient(ctx.server)
          .post('/auth/register/profile')
          .set('Authorization', `Bearer ${user.token}`)
          .send({ clubAdmin: { clubId: 2147483647 } })
          .expect(400);
        expect(asError(res).error.code).toBe('VALIDATION_ERROR');
      });
    });
  });

  // ==========================================================================
  // Full lifecycle over HTTP — §13 priority 2 for this module
  // ==========================================================================

  describe('lifecycle: register → verify → login → complete → refresh', () => {
    it('opens the rest of the API only after completion plus token refresh', async () => {
      const api = new ApiClient(ctx.server);
      const email = uniqueEmail(SUITE, 'flow');

      const registered = asJson<RegisteredBody>(
        await api
          .post('/auth/register')
          .send({
            email,
            password: PASSWORD,
            fullName: 'Flow Profile',
            role: 'PLAYER',
            dateOfBirth: '2000-06-15',
            countryId: ref.countryId,
            cityId: ref.cityId,
          })
          .expect(201),
      );

      await api
        .post('/auth/verify-email')
        .send({ token: verificationTokenFor(registered.id) })
        .expect(200);

      const loginRes = await api
        .post('/auth/login')
        .send({ email, password: PASSWORD })
        .expect(200);
      const pendingToken = asJson<SessionBody>(loginRes).accessToken;
      const refreshToken = refreshCookieValue(loginRes);

      // PENDING_PROFILE reaches nothing but auth + completion.
      const blocked = await api
        .get(`/users/${registered.id}`)
        .set('Authorization', `Bearer ${pendingToken}`)
        .expect(403);
      expect(asError(blocked).error.code).toBe('PROFILE_INCOMPLETE');

      const blockedPatch = await api
        .patch('/users/me')
        .set('Authorization', `Bearer ${pendingToken}`)
        .send({ headline: 'nope' })
        .expect(403);
      expect(asError(blockedPatch).error.code).toBe('PROFILE_INCOMPLETE');

      const blockedProfile = await api
        .patch('/users/me/profile')
        .set('Authorization', `Bearer ${pendingToken}`)
        .send({ player: { heightCm: 180 } })
        .expect(403);
      expect(asError(blockedProfile).error.code).toBe('PROFILE_INCOMPLETE');

      await api
        .post('/auth/register/profile')
        .set('Authorization', `Bearer ${pendingToken}`)
        .send({ player: PLAYER_BLOCK })
        .expect(201);

      // The old token still carries PENDING_PROFILE — the documented §9
      // trade-off: status lands at the next refresh, not mid-token.
      await api
        .get(`/users/${registered.id}`)
        .set('Authorization', `Bearer ${pendingToken}`)
        .expect(403);

      const refreshed = await api
        .post('/auth/refresh')
        .set('Cookie', cookieHeader(refreshToken))
        .expect(200);
      const activeToken = asJson<SessionBody>(refreshed).accessToken;

      const me = asJson<{ status: string }>(
        await api
          .get('/auth/me')
          .set('Authorization', `Bearer ${activeToken}`)
          .expect(200),
      );
      expect(me.status).toBe('ACTIVE');

      const profile = asJson<{ viewer: { isSelf: boolean } }>(
        await api
          .get(`/users/${registered.id}`)
          .set('Authorization', `Bearer ${activeToken}`)
          .expect(200),
      );
      expect(profile.viewer.isSelf).toBe(true);
    });
  });

  // ==========================================================================
  // GET /users/:id — public profile
  // ==========================================================================

  describe('GET /users/:id', () => {
    it('rejects an anonymous caller', async () => {
      await new ApiClient(ctx.server).get(`/users/${randomUUID()}`).expect(401);
    });

    it('returns the public shape: age but no DOB, and no private fields', async () => {
      const viewer = await activePlayer();
      const target = await activePlayer({
        primary: PlayerPosition.GOALKEEPER,
      });

      const res = await new ApiClient(ctx.server)
        .get(`/users/${target.id}`)
        .set('Authorization', `Bearer ${viewer.token}`)
        .expect(200);
      const body = asJson<Record<string, unknown>>(res);

      expect(body).toMatchObject({
        id: target.id,
        fullName: 'Profiles Fixture',
        role: 'PLAYER',
        age: calculateAge(DOB, new Date()),
        viewer: { isSelf: false },
      });
      expect(body.profile).toMatchObject({ primaryPosition: 'GOALKEEPER' });
      expect((body.country as { code: string }).code).toBe(COUNTRY_CODE);

      for (const leaked of [
        'email',
        'passwordHash',
        'phone',
        'status',
        'dateOfBirth',
      ]) {
        expect(body).not.toHaveProperty(leaked);
      }
    });

    it('reports isSelf on the own profile', async () => {
      const user = await activePlayer();
      const res = await new ApiClient(ctx.server)
        .get(`/users/${user.id}`)
        .set('Authorization', `Bearer ${user.token}`)
        .expect(200);
      expect(asJson<{ viewer: { isSelf: boolean } }>(res).viewer.isSelf).toBe(
        true,
      );
    });

    it("nests the club inside a club admin's profile block", async () => {
      const viewer = await activePlayer();
      const admin = await activeClubAdmin(clubs.wanderers);

      const res = await new ApiClient(ctx.server)
        .get(`/users/${admin.id}`)
        .set('Authorization', `Bearer ${viewer.token}`)
        .expect(200);
      const body = asJson<{
        profile: { clubId: number; club: { nameEn: string } };
      }>(res);
      expect(body.profile.clubId).toBe(clubs.wanderers);
      expect(body.profile.club.nameEn).toBe('ZP Wanderers');
    });

    it('hides every non-ACTIVE user behind the same 404', async () => {
      const viewer = await activePlayer();
      const api = new ApiClient(ctx.server);

      for (const status of [
        UserStatus.PENDING_PROFILE,
        UserStatus.SUSPENDED,
        UserStatus.DELETED,
      ]) {
        const hidden = await insertUser(UserRole.COACH, status);
        const res = await api
          .get(`/users/${hidden.id}`)
          .set('Authorization', `Bearer ${viewer.token}`)
          .expect(404);
        expect(asError(res).error.code).toBe('NOT_FOUND');
      }
    });

    it('rejects a malformed id and 404s an unknown one', async () => {
      const viewer = await activePlayer();
      const api = new ApiClient(ctx.server);

      const malformed = await api
        .get('/users/not-a-uuid')
        .set('Authorization', `Bearer ${viewer.token}`)
        .expect(400);
      expect(asError(malformed).error.code).toBe('VALIDATION_ERROR');

      await api
        .get(`/users/${randomUUID()}`)
        .set('Authorization', `Bearer ${viewer.token}`)
        .expect(404);
    });
  });

  // ==========================================================================
  // PATCH /users/me — common fields
  // ==========================================================================

  describe('PATCH /users/me', () => {
    it('rejects an anonymous caller', async () => {
      await new ApiClient(ctx.server)
        .patch('/users/me')
        .send({ headline: 'x' })
        .expect(401);
    });

    it('updates common fields and returns the own-record shape', async () => {
      const user = await activePlayer();

      const res = await new ApiClient(ctx.server)
        .patch('/users/me')
        .set('Authorization', `Bearer ${user.token}`)
        .send({
          fullName: 'Renamed Player',
          headline: 'Finisher',
          bio: 'Some bio',
          gender: 'MALE',
        })
        .expect(200);
      const body = asJson<Record<string, unknown>>(res);

      expect(body).toMatchObject({
        fullName: 'Renamed Player',
        headline: 'Finisher',
        bio: 'Some bio',
        gender: 'MALE',
        email: user.email, // own record — email is correct here
      });
      expect(body).not.toHaveProperty('passwordHash');
      expect(body).not.toHaveProperty('phone');
    });

    it('clears a nullable field with an explicit null', async () => {
      const user = await activePlayer();
      const api = new ApiClient(ctx.server);

      await api
        .patch('/users/me')
        .set('Authorization', `Bearer ${user.token}`)
        .send({ headline: 'temporary' })
        .expect(200);

      const res = await api
        .patch('/users/me')
        .set('Authorization', `Bearer ${user.token}`)
        .send({ headline: null })
        .expect(200);
      expect(asJson<{ headline: string | null }>(res).headline).toBeNull();
    });

    it('rejects an overlong headline (PRD bound: 120)', async () => {
      const user = await activePlayer();
      const res = await new ApiClient(ctx.server)
        .patch('/users/me')
        .set('Authorization', `Bearer ${user.token}`)
        .send({ headline: 'x'.repeat(121) })
        .expect(400);
      expect(asError(res).error.code).toBe('VALIDATION_ERROR');
    });

    it('rejects a role change — role is immutable after registration', async () => {
      const user = await activePlayer();
      const res = await new ApiClient(ctx.server)
        .patch('/users/me')
        .set('Authorization', `Bearer ${user.token}`)
        .send({ role: 'COACH' })
        .expect(400);
      expect(asError(res).error.code).toBe('VALIDATION_ERROR');
    });

    it('rejects countryId without cityId', async () => {
      const user = await activePlayer();
      const res = await new ApiClient(ctx.server)
        .patch('/users/me')
        .set('Authorization', `Bearer ${user.token}`)
        .send({ countryId: foreignRef.countryId })
        .expect(400);
      expect(asError(res).error.code).toBe('VALIDATION_ERROR');
    });

    it('rejects a city that belongs to a different country', async () => {
      const user = await activePlayer();
      const res = await new ApiClient(ctx.server)
        .patch('/users/me')
        .set('Authorization', `Bearer ${user.token}`)
        .send({ countryId: ref.countryId, cityId: foreignRef.cityId })
        .expect(400);
      expect(asError(res).error.code).toBe('VALIDATION_ERROR');
    });

    it('moves country and city together', async () => {
      const user = await activePlayer();
      const res = await new ApiClient(ctx.server)
        .patch('/users/me')
        .set('Authorization', `Bearer ${user.token}`)
        .send({
          countryId: foreignRef.countryId,
          cityId: foreignRef.cityId,
        })
        .expect(200);
      expect(asJson<{ countryId: number; cityId: number }>(res)).toMatchObject({
        countryId: foreignRef.countryId,
        cityId: foreignRef.cityId,
      });
    });
  });

  // ==========================================================================
  // PATCH /users/me/profile — role-specific fields
  // ==========================================================================

  describe('PATCH /users/me/profile', () => {
    it('rejects an anonymous caller', async () => {
      await new ApiClient(ctx.server)
        .patch('/users/me/profile')
        .send({ player: { heightCm: 180 } })
        .expect(401);
    });

    it('updates the own role block and persists it', async () => {
      const user = await activePlayer();

      const res = await new ApiClient(ctx.server)
        .patch('/users/me/profile')
        .set('Authorization', `Bearer ${user.token}`)
        .send({
          player: { heightCm: 190, portfolioLink: 'https://example.com/new' },
        })
        .expect(200);
      expect(asJson<{ heightCm: number }>(res).heightCm).toBe(190);

      const row = await ctx.prisma.playerProfile.findUnique({
        where: { userId: user.id },
        select: { heightCm: true, portfolioLink: true },
      });
      expect(row).toEqual({
        heightCm: 190,
        portfolioLink: 'https://example.com/new',
      });
    });

    it("rejects a block that is not the caller's role", async () => {
      const user = await activePlayer();
      const res = await new ApiClient(ctx.server)
        .patch('/users/me/profile')
        .set('Authorization', `Bearer ${user.token}`)
        .send({ coach: { coachType: 'HEAD' } })
        .expect(400);
      expect(asError(res).error.code).toBe('ROLE_MISMATCH');
    });

    it('enforces distinct positions against the MERGED row, both directions', async () => {
      const api = new ApiClient(ctx.server);

      // Patch only secondary, colliding with the stored primary…
      const a = await activePlayer({ primary: PlayerPosition.STRIKER });
      const resA = await api
        .patch('/users/me/profile')
        .set('Authorization', `Bearer ${a.token}`)
        .send({ player: { secondaryPosition: 'STRIKER' } })
        .expect(400);
      expect(asError(resA).error.code).toBe('VALIDATION_ERROR');

      // …and only primary, colliding with the stored secondary.
      const b = await activePlayer({
        primary: PlayerPosition.STRIKER,
        secondary: PlayerPosition.RIGHT_WINGER,
      });
      await api
        .patch('/users/me/profile')
        .set('Authorization', `Bearer ${b.token}`)
        .send({ player: { primaryPosition: 'RIGHT_WINGER' } })
        .expect(400);

      // A swap in one request is legal — the merged result is distinct.
      await api
        .patch('/users/me/profile')
        .set('Authorization', `Bearer ${b.token}`)
        .send({
          player: {
            primaryPosition: 'RIGHT_WINGER',
            secondaryPosition: 'STRIKER',
          },
        })
        .expect(200);
    });

    it('lets a coach patch a single field', async () => {
      const user = await activeCoach();
      const res = await new ApiClient(ctx.server)
        .patch('/users/me/profile')
        .set('Authorization', `Bearer ${user.token}`)
        .send({ coach: { preferredFormation: '4-3-3' } })
        .expect(200);
      expect(
        asJson<{ preferredFormation: string }>(res).preferredFormation,
      ).toBe('4-3-3');
    });

    it('lets a club admin edit the title but never the club', async () => {
      const admin = await activeClubAdmin(clubs.athletic);
      const api = new ApiClient(ctx.server);

      const ok = await api
        .patch('/users/me/profile')
        .set('Authorization', `Bearer ${admin.token}`)
        .send({ clubAdmin: { positionTitle: 'General Manager' } })
        .expect(200);
      expect(asJson<{ positionTitle: string }>(ok).positionTitle).toBe(
        'General Manager',
      );

      // clubId is not on the update DTO at all → forbidNonWhitelisted 400.
      const res = await api
        .patch('/users/me/profile')
        .set('Authorization', `Bearer ${admin.token}`)
        .send({ clubAdmin: { clubId: clubs.united } })
        .expect(400);
      expect(asError(res).error.code).toBe('VALIDATION_ERROR');

      const row = await ctx.prisma.clubAdminProfile.findUnique({
        where: { userId: admin.id },
        select: { clubId: true },
      });
      expect(row?.clubId).toBe(clubs.athletic);
    });

    it('blocks a PENDING_PROFILE user — completion is the only door', async () => {
      const user = await insertUser(
        UserRole.PLAYER,
        UserStatus.PENDING_PROFILE,
      );
      const res = await new ApiClient(ctx.server)
        .patch('/users/me/profile')
        .set('Authorization', `Bearer ${user.token}`)
        .send({ player: { heightCm: 180 } })
        .expect(403);
      expect(asError(res).error.code).toBe('PROFILE_INCOMPLETE');
    });
  });
});
