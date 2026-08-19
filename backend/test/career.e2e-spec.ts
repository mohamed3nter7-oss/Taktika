import { JwtService } from '@nestjs/jwt';
import { randomUUID } from 'node:crypto';
import {
  ClubRole,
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
  createE2eApp,
  seedReferenceData,
  uniqueEmail,
  type E2eContext,
  type ReferenceData,
} from './support/e2e';

/**
 * Career module against real Postgres — CLAUDE.md §13 priorities 1 and 3 for
 * this surface.
 *
 * Priority 1 is the whole point of the ownership block: every mutating route
 * here DOES carry a target id in the path, so unlike the /users/me profile
 * routes the "wrong user" column of the matrix is real and must be exercised
 * on all four cells. It must answer 404, never 403 (§8).
 *
 * Priority 3 is the pair of invariants that are easy to get backwards:
 * `isCurrent` is derived and never stored, and the ONLY affiliation overlap
 * the system rejects is a second OPEN stint at the SAME club — the partial
 * unique index. Two open stints at different clubs are legitimate dual roles
 * and must succeed; a test that used one club for that case would prove the
 * opposite of what it claims.
 *
 * This suite owns email domain career.e2e.test and country code ZC.
 */
const SUITE = 'career';
const COUNTRY_CODE = 'ZC';
const DOB = new Date('1996-04-20');

/** `@db.Date` round-trips as UTC midnight, which is what JSON carries. */
const dayIso = (day: string) => `${day}T00:00:00.000Z`;

/** A calendar day offset from today, in UTC — the granularity the DB uses. */
function dayOffset(days: number): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

interface ListBody<T> {
  items: T[];
  nextCursor: string | null;
}

interface CertificationBody {
  id: string;
  name: string;
  issuer: string | null;
  issueDate: string | null;
  expiryDate: string | null;
  isVerified: boolean;
}

interface AffiliationBody {
  id: string;
  clubId: number;
  roleAtClub: ClubRole;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  club: {
    id: number;
    nameEn: string;
    nameAr: string | null;
    logoUrl: string | null;
  };
}

describe('Career module (e2e, real Postgres)', () => {
  let ctx: E2eContext;
  let jwt: JwtService;
  let ref: ReferenceData;
  let clubs: Record<'united' | 'rovers', number>;

  /** Direct insert — the fast fixture path; no bcrypt, no HTTP. */
  async function insertUser(
    role: UserRole = UserRole.PLAYER,
    status: UserStatus = UserStatus.ACTIVE,
  ) {
    const user = await ctx.prisma.user.create({
      data: {
        email: uniqueEmail(SUITE),
        passwordHash: '$2b$12$not.used.by.this.suite',
        fullName: 'Career Fixture',
        role,
        dateOfBirth: DOB,
        countryId: ref.countryId,
        cityId: ref.cityId,
        phone: '+201004445566',
        status,
      },
      select: { id: true, email: true },
    });
    return { ...user, token: jwt.sign({ sub: user.id, role, status }) };
  }

  /** ACTIVE player with their role row — the steady state a profile needs. */
  async function activePlayer() {
    const user = await insertUser(UserRole.PLAYER, UserStatus.ACTIVE);
    await ctx.prisma.playerProfile.create({
      data: {
        userId: user.id,
        primaryPosition: PlayerPosition.STRIKER,
        preferredFoot: PreferredFoot.RIGHT,
        leagueLevel: LeagueLevel.PREMIER,
      },
    });
    return user;
  }

  const certificationFor = (userId: string, name = 'Seeded Licence') =>
    ctx.prisma.certification.create({
      data: { userId, name },
      select: { id: true },
    });

  const affiliationFor = (userId: string, clubId: number) =>
    ctx.prisma.clubAffiliation.create({
      data: {
        userId,
        clubId,
        roleAtClub: ClubRole.PLAYER,
        startDate: new Date(dayIso(dayOffset(-400))),
      },
      select: { id: true },
    });

  beforeAll(async () => {
    ctx = await createE2eApp();
    jwt = ctx.app.get(JwtService);
    await clearE2eUsers(ctx.prisma, SUITE);
    await clearReferenceData(ctx.prisma, COUNTRY_CODE);
    ref = await seedReferenceData(ctx.prisma, COUNTRY_CODE);

    const united = await ctx.prisma.club.create({
      data: {
        nameEn: 'ZC United',
        nameAr: 'زد سي يونايتد',
        countryId: ref.countryId,
        logoUrl: 'https://example.com/zc-united.png',
      },
      select: { id: true },
    });
    const rovers = await ctx.prisma.club.create({
      data: { nameEn: 'ZC Rovers', countryId: ref.countryId },
      select: { id: true },
    });
    clubs = { united: united.id, rovers: rovers.id };
  });

  afterAll(async () => {
    // Users first: deleting them cascades certifications and affiliations,
    // and ClubAffiliation.club is onDelete: Restrict — a live affiliation row
    // would otherwise block the club cleanup.
    await clearE2eUsers(ctx.prisma, SUITE);
    await clearReferenceData(ctx.prisma, COUNTRY_CODE);
    await ctx.close();
  });

  // ==========================================================================
  // Guards — every route, both global gates
  // ==========================================================================

  describe('guards', () => {
    it('rejects an anonymous caller on every career route', async () => {
      const api = new ApiClient(ctx.server);
      const id = randomUUID();

      await api.get('/users/me/certifications').expect(401);
      await api
        .post('/users/me/certifications')
        .send({ name: 'x' })
        .expect(401);
      await api
        .patch(`/users/me/certifications/${id}`)
        .send({ name: 'x' })
        .expect(401);
      await api.delete(`/users/me/certifications/${id}`).expect(401);
      await api.get(`/users/${id}/affiliations`).expect(401);
      await api.post('/users/me/affiliations').send({}).expect(401);
      await api.patch(`/users/me/affiliations/${id}`).send({}).expect(401);
      await api.delete(`/users/me/affiliations/${id}`).expect(401);
    });

    it('blocks a PENDING_PROFILE user — career is not a completion endpoint', async () => {
      const user = await insertUser(UserRole.COACH, UserStatus.PENDING_PROFILE);
      const api = new ApiClient(ctx.server);

      const list = await api
        .get('/users/me/certifications')
        .set('Authorization', `Bearer ${user.token}`)
        .expect(403);
      expect(asError(list).error.code).toBe('PROFILE_INCOMPLETE');

      const create = await api
        .post('/users/me/affiliations')
        .set('Authorization', `Bearer ${user.token}`)
        .send({
          clubId: clubs.united,
          roleAtClub: 'PLAYER',
          startDate: dayOffset(-30),
        })
        .expect(403);
      expect(asError(create).error.code).toBe('PROFILE_INCOMPLETE');
    });
  });

  // ==========================================================================
  // Certifications (FR-PROF-4)
  // ==========================================================================

  describe('certifications', () => {
    it('creates a full row and returns exactly the public shape', async () => {
      const user = await activePlayer();

      const res = await new ApiClient(ctx.server)
        .post('/users/me/certifications')
        .set('Authorization', `Bearer ${user.token}`)
        .send({
          name: '  UEFA B Licence  ',
          issuer: 'Egyptian Football Association',
          issueDate: '2021-07-01',
          expiryDate: '2026-07-01',
        })
        .expect(201);

      const body = asJson<CertificationBody>(res);
      expect(body).toEqual({
        id: expect.stringMatching(/^[0-9a-f-]{36}$/) as string,
        name: 'UEFA B Licence', // trimmed
        issuer: 'Egyptian Football Association',
        issueDate: dayIso('2021-07-01'),
        expiryDate: dayIso('2026-07-01'),
        isVerified: false,
      });
      // toEqual above already pins the shape; these name the two that matter.
      expect(body).not.toHaveProperty('userId');
      expect(body).not.toHaveProperty('createdAt');
    });

    it('creates a name-only row, leaving every optional column null', async () => {
      const user = await activePlayer();

      const res = await new ApiClient(ctx.server)
        .post('/users/me/certifications')
        .set('Authorization', `Bearer ${user.token}`)
        .send({ name: 'CPD Workshop' })
        .expect(201);

      expect(asJson<CertificationBody>(res)).toMatchObject({
        name: 'CPD Workshop',
        issuer: null,
        issueDate: null,
        expiryDate: null,
        isVerified: false,
      });
    });

    it('lists only the caller’s own rows, newest issue first and undated last', async () => {
      const owner = await activePlayer();
      const stranger = await activePlayer();
      const api = new ApiClient(ctx.server);

      for (const cert of [
        { name: 'Older', issueDate: '2019-01-01' },
        { name: 'Undated' },
        { name: 'Newer', issueDate: '2023-01-01' },
      ]) {
        await api
          .post('/users/me/certifications')
          .set('Authorization', `Bearer ${owner.token}`)
          .send(cert)
          .expect(201);
      }
      await certificationFor(stranger.id, 'Not Yours');

      const res = await api
        .get('/users/me/certifications')
        .set('Authorization', `Bearer ${owner.token}`)
        .expect(200);

      const body = asJson<ListBody<CertificationBody>>(res);
      expect(body.items.map((c) => c.name)).toEqual([
        'Newer',
        'Older',
        'Undated',
      ]);
      expect(body.nextCursor).toBeNull();
    });

    it('rejects isVerified in the body — admin-only, always false in v1', async () => {
      const user = await activePlayer();
      const api = new ApiClient(ctx.server);

      const created = await api
        .post('/users/me/certifications')
        .set('Authorization', `Bearer ${user.token}`)
        .send({ name: 'Honest Licence', isVerified: true })
        .expect(400);
      expect(asError(created).error.code).toBe('VALIDATION_ERROR');
      expect(JSON.stringify(asError(created).error.details)).toContain(
        'isVerified',
      );

      const row = await certificationFor(user.id);
      const patched = await api
        .patch(`/users/me/certifications/${row.id}`)
        .set('Authorization', `Bearer ${user.token}`)
        .send({ isVerified: true })
        .expect(400);
      expect(asError(patched).error.code).toBe('VALIDATION_ERROR');

      const stored = await ctx.prisma.certification.findUnique({
        where: { id: row.id },
        select: { isVerified: true },
      });
      expect(stored?.isVerified).toBe(false);
    });

    it('rejects expiryDate on or before issueDate at day granularity', async () => {
      const user = await activePlayer();
      const api = new ApiClient(ctx.server);

      for (const dates of [
        { issueDate: '2022-01-01', expiryDate: '2021-01-01' }, // before
        { issueDate: '2022-01-01', expiryDate: '2022-01-01' }, // equal
        // Same UTC day, later clock time: the app must reject this too, or the
        // DATE-level CHECK constraint turns it into an unmapped 500.
        {
          issueDate: '2022-01-01T00:00:00.000Z',
          expiryDate: '2022-01-01T23:59:00.000Z',
        },
      ]) {
        const res = await api
          .post('/users/me/certifications')
          .set('Authorization', `Bearer ${user.token}`)
          .send({ name: 'Bad Dates', ...dates })
          .expect(400);
        expect(asError(res).error.code).toBe('VALIDATION_ERROR');
      }

      expect(
        await ctx.prisma.certification.count({ where: { userId: user.id } }),
      ).toBe(0);
    });

    it('patches named fields, leaves omitted ones alone, and clears with null', async () => {
      const user = await activePlayer();
      const api = new ApiClient(ctx.server);

      const created = asJson<CertificationBody>(
        await api
          .post('/users/me/certifications')
          .set('Authorization', `Bearer ${user.token}`)
          .send({
            name: 'Fitness Level 1',
            issuer: 'CAF',
            issueDate: '2020-05-05',
          })
          .expect(201),
      );

      const renamed = await api
        .patch(`/users/me/certifications/${created.id}`)
        .set('Authorization', `Bearer ${user.token}`)
        .send({ name: 'Fitness Level 2' })
        .expect(200);
      expect(asJson<CertificationBody>(renamed)).toMatchObject({
        name: 'Fitness Level 2',
        issuer: 'CAF', // untouched
        issueDate: dayIso('2020-05-05'),
      });

      const cleared = await api
        .patch(`/users/me/certifications/${created.id}`)
        .set('Authorization', `Bearer ${user.token}`)
        .send({ issuer: null, expiryDate: null })
        .expect(200);
      expect(asJson<CertificationBody>(cleared)).toMatchObject({
        name: 'Fitness Level 2',
        issuer: null,
        issueDate: dayIso('2020-05-05'),
      });
    });

    it('validates the MERGED row, not the patch alone', async () => {
      const user = await activePlayer();
      const api = new ApiClient(ctx.server);

      const created = asJson<CertificationBody>(
        await api
          .post('/users/me/certifications')
          .set('Authorization', `Bearer ${user.token}`)
          .send({ name: 'Merged', issueDate: '2022-06-01' })
          .expect(201),
      );

      // expiryDate alone looks fine; against the STORED issueDate it is not.
      const res = await api
        .patch(`/users/me/certifications/${created.id}`)
        .set('Authorization', `Bearer ${user.token}`)
        .send({ expiryDate: '2021-06-01' })
        .expect(400);
      expect(asError(res).error.code).toBe('VALIDATION_ERROR');

      // Clearing the stored issueDate in the same request makes it legal.
      await api
        .patch(`/users/me/certifications/${created.id}`)
        .set('Authorization', `Bearer ${user.token}`)
        .send({ issueDate: null, expiryDate: '2021-06-01' })
        .expect(200);
    });

    it('deletes with 204 and an empty body, and the row is gone', async () => {
      const user = await activePlayer();
      const row = await certificationFor(user.id);

      const res = await new ApiClient(ctx.server)
        .delete(`/users/me/certifications/${row.id}`)
        .set('Authorization', `Bearer ${user.token}`)
        .expect(204);
      expect(res.body).toEqual({});

      expect(
        await ctx.prisma.certification.findUnique({ where: { id: row.id } }),
      ).toBeNull();
    });
  });

  // ==========================================================================
  // Affiliations (FR-PROF-5)
  // ==========================================================================

  describe('affiliations', () => {
    it('creates an open stint: club joined, isCurrent derived true', async () => {
      const user = await activePlayer();

      const res = await new ApiClient(ctx.server)
        .post('/users/me/affiliations')
        .set('Authorization', `Bearer ${user.token}`)
        .send({
          clubId: clubs.united,
          roleAtClub: 'COACH',
          startDate: '2023-08-01',
        })
        .expect(201);

      expect(asJson<AffiliationBody>(res)).toEqual({
        id: expect.stringMatching(/^[0-9a-f-]{36}$/) as string,
        clubId: clubs.united,
        roleAtClub: 'COACH',
        startDate: dayIso('2023-08-01'),
        endDate: null,
        isCurrent: true,
        club: {
          id: clubs.united,
          nameEn: 'ZC United',
          nameAr: 'زد سي يونايتد',
          logoUrl: 'https://example.com/zc-united.png',
        },
      });
    });

    it('creates a closed stint: isCurrent derived false', async () => {
      const user = await activePlayer();

      const res = await new ApiClient(ctx.server)
        .post('/users/me/affiliations')
        .set('Authorization', `Bearer ${user.token}`)
        .send({
          clubId: clubs.rovers,
          roleAtClub: 'ANALYST',
          startDate: '2019-01-01',
          endDate: '2021-06-30',
        })
        .expect(201);

      expect(asJson<AffiliationBody>(res)).toMatchObject({
        endDate: dayIso('2021-06-30'),
        isCurrent: false,
      });
    });

    it('is role-agnostic: a COACH account may hold a PLAYER stint', async () => {
      const user = await insertUser(UserRole.COACH, UserStatus.ACTIVE);
      await ctx.prisma.coachProfile.create({
        data: { userId: user.id, coachType: 'HEAD' },
      });

      const res = await new ApiClient(ctx.server)
        .post('/users/me/affiliations')
        .set('Authorization', `Bearer ${user.token}`)
        .send({
          clubId: clubs.united,
          roleAtClub: 'PLAYER',
          startDate: '2015-01-01',
          endDate: '2018-01-01',
        })
        .expect(201);
      expect(asJson<AffiliationBody>(res).roleAtClub).toBe('PLAYER');
    });

    it('rejects isCurrent in the body — it is derived, never settable', async () => {
      const user = await activePlayer();
      const res = await new ApiClient(ctx.server)
        .post('/users/me/affiliations')
        .set('Authorization', `Bearer ${user.token}`)
        .send({
          clubId: clubs.united,
          roleAtClub: 'PLAYER',
          startDate: '2023-01-01',
          isCurrent: true,
        })
        .expect(400);
      expect(asError(res).error.code).toBe('VALIDATION_ERROR');
      expect(JSON.stringify(asError(res).error.details)).toContain('isCurrent');
    });

    it('never accepts a free-text club, and 400s an unknown clubId', async () => {
      const user = await activePlayer();
      const api = new ApiClient(ctx.server);

      const freeText = await api
        .post('/users/me/affiliations')
        .set('Authorization', `Bearer ${user.token}`)
        .send({
          clubName: 'Some Unlisted FC',
          roleAtClub: 'PLAYER',
          startDate: '2023-01-01',
        })
        .expect(400);
      expect(asError(freeText).error.code).toBe('VALIDATION_ERROR');

      const unknown = await api
        .post('/users/me/affiliations')
        .set('Authorization', `Bearer ${user.token}`)
        .send({
          clubId: 2147483647,
          roleAtClub: 'PLAYER',
          startDate: '2023-01-01',
        })
        .expect(400);
      expect(asError(unknown).error.code).toBe('VALIDATION_ERROR');
    });

    it('rejects a role_at_club outside the enum', async () => {
      const user = await activePlayer();
      const res = await new ApiClient(ctx.server)
        .post('/users/me/affiliations')
        .set('Authorization', `Bearer ${user.token}`)
        .send({
          clubId: clubs.united,
          roleAtClub: 'CLUB_ADMIN', // a UserRole, deliberately not a ClubRole
          startDate: '2023-01-01',
        })
        .expect(400);
      expect(asError(res).error.code).toBe('VALIDATION_ERROR');
    });

    it('rejects a future startDate but accepts today at any clock time', async () => {
      const user = await activePlayer();
      const api = new ApiClient(ctx.server);

      const future = await api
        .post('/users/me/affiliations')
        .set('Authorization', `Bearer ${user.token}`)
        .send({
          clubId: clubs.united,
          roleAtClub: 'PLAYER',
          startDate: dayOffset(1),
        })
        .expect(400);
      expect(asError(future).error.code).toBe('VALIDATION_ERROR');

      // The comparison is day-granular, not instant-granular: a client sending
      // "now" on the current UTC day is starting today, not in the future.
      await api
        .post('/users/me/affiliations')
        .set('Authorization', `Bearer ${user.token}`)
        .send({
          clubId: clubs.rovers,
          roleAtClub: 'PLAYER',
          startDate: new Date().toISOString(),
        })
        .expect(201);
    });

    it('rejects endDate on or before startDate at day granularity', async () => {
      const user = await activePlayer();
      const api = new ApiClient(ctx.server);

      for (const dates of [
        { startDate: '2022-01-01', endDate: '2021-12-31' },
        { startDate: '2022-01-01', endDate: '2022-01-01' },
        {
          startDate: '2022-01-01T00:00:00.000Z',
          endDate: '2022-01-01T23:59:00.000Z',
        },
      ]) {
        const res = await api
          .post('/users/me/affiliations')
          .set('Authorization', `Bearer ${user.token}`)
          .send({ clubId: clubs.united, roleAtClub: 'PLAYER', ...dates })
          .expect(400);
        expect(asError(res).error.code).toBe('VALIDATION_ERROR');
      }

      expect(
        await ctx.prisma.clubAffiliation.count({ where: { userId: user.id } }),
      ).toBe(0);
    });

    it('PERMITS two open stints at DIFFERENT clubs — dual roles are real', async () => {
      const user = await activePlayer();
      const api = new ApiClient(ctx.server);

      await api
        .post('/users/me/affiliations')
        .set('Authorization', `Bearer ${user.token}`)
        .send({
          clubId: clubs.united,
          roleAtClub: 'COACH',
          startDate: '2022-01-01',
        })
        .expect(201);

      // The PRD's own example: youth coach at one club, analyst at another.
      await api
        .post('/users/me/affiliations')
        .set('Authorization', `Bearer ${user.token}`)
        .send({
          clubId: clubs.rovers,
          roleAtClub: 'ANALYST',
          startDate: '2023-05-01',
        })
        .expect(201);

      const open = await ctx.prisma.clubAffiliation.count({
        where: { userId: user.id, endDate: null },
      });
      expect(open).toBe(2);
    });

    it('PERMITS overlapping date ranges at different clubs', async () => {
      const user = await activePlayer();
      const api = new ApiClient(ctx.server);

      await api
        .post('/users/me/affiliations')
        .set('Authorization', `Bearer ${user.token}`)
        .send({
          clubId: clubs.united,
          roleAtClub: 'PLAYER',
          startDate: '2018-01-01',
          endDate: '2021-01-01',
        })
        .expect(201);

      await api
        .post('/users/me/affiliations')
        .set('Authorization', `Bearer ${user.token}`)
        .send({
          clubId: clubs.rovers,
          roleAtClub: 'SCOUT',
          startDate: '2019-06-01',
          endDate: '2022-06-01',
        })
        .expect(201);

      expect(
        await ctx.prisma.clubAffiliation.count({ where: { userId: user.id } }),
      ).toBe(2);
    });

    it('rejects a second OPEN stint at the SAME club, then allows a re-join once closed', async () => {
      const user = await activePlayer();
      const api = new ApiClient(ctx.server);

      const first = asJson<AffiliationBody>(
        await api
          .post('/users/me/affiliations')
          .set('Authorization', `Bearer ${user.token}`)
          .send({
            clubId: clubs.united,
            roleAtClub: 'PLAYER',
            startDate: '2020-01-01',
          })
          .expect(201),
      );

      const conflict = await api
        .post('/users/me/affiliations')
        .set('Authorization', `Bearer ${user.token}`)
        .send({
          clubId: clubs.united,
          roleAtClub: 'COACH',
          startDate: '2021-01-01',
        })
        .expect(409);
      expect(asError(conflict).error.code).toBe('AFFILIATION_ALREADY_OPEN');

      // Close the first, and the same club becomes available again.
      await api
        .patch(`/users/me/affiliations/${first.id}`)
        .set('Authorization', `Bearer ${user.token}`)
        .send({ endDate: '2021-12-31' })
        .expect(200);

      const rejoin = await api
        .post('/users/me/affiliations')
        .set('Authorization', `Bearer ${user.token}`)
        .send({
          clubId: clubs.united,
          roleAtClub: 'COACH',
          startDate: '2022-01-01',
        })
        .expect(201);
      expect(asJson<AffiliationBody>(rejoin).isCurrent).toBe(true);
    });

    it('re-opens a closed stint with endDate: null, unless one is already open', async () => {
      const user = await activePlayer();
      const api = new ApiClient(ctx.server);

      const closed = asJson<AffiliationBody>(
        await api
          .post('/users/me/affiliations')
          .set('Authorization', `Bearer ${user.token}`)
          .send({
            clubId: clubs.united,
            roleAtClub: 'PLAYER',
            startDate: '2020-01-01',
            endDate: '2021-01-01',
          })
          .expect(201),
      );

      const reopened = await api
        .patch(`/users/me/affiliations/${closed.id}`)
        .set('Authorization', `Bearer ${user.token}`)
        .send({ endDate: null })
        .expect(200);
      expect(asJson<AffiliationBody>(reopened)).toMatchObject({
        endDate: null,
        isCurrent: true,
      });

      // A second closed stint at the same club cannot re-open on top of it.
      const other = asJson<AffiliationBody>(
        await api
          .post('/users/me/affiliations')
          .set('Authorization', `Bearer ${user.token}`)
          .send({
            clubId: clubs.united,
            roleAtClub: 'COACH',
            startDate: '2016-01-01',
            endDate: '2018-01-01',
          })
          .expect(201),
      );
      const res = await api
        .patch(`/users/me/affiliations/${other.id}`)
        .set('Authorization', `Bearer ${user.token}`)
        .send({ endDate: null })
        .expect(409);
      expect(asError(res).error.code).toBe('AFFILIATION_ALREADY_OPEN');
    });

    it('re-validates a changed clubId on PATCH', async () => {
      const user = await activePlayer();
      const api = new ApiClient(ctx.server);
      const row = await affiliationFor(user.id, clubs.united);

      const unknown = await api
        .patch(`/users/me/affiliations/${row.id}`)
        .set('Authorization', `Bearer ${user.token}`)
        .send({ clubId: 2147483647 })
        .expect(400);
      expect(asError(unknown).error.code).toBe('VALIDATION_ERROR');

      const moved = await api
        .patch(`/users/me/affiliations/${row.id}`)
        .set('Authorization', `Bearer ${user.token}`)
        .send({ clubId: clubs.rovers })
        .expect(200);
      expect(asJson<AffiliationBody>(moved).club.nameEn).toBe('ZC Rovers');
    });

    it('deletes with 204 and the row is gone', async () => {
      const user = await activePlayer();
      const row = await affiliationFor(user.id, clubs.united);

      await new ApiClient(ctx.server)
        .delete(`/users/me/affiliations/${row.id}`)
        .set('Authorization', `Bearer ${user.token}`)
        .expect(204);

      expect(
        await ctx.prisma.clubAffiliation.findUnique({ where: { id: row.id } }),
      ).toBeNull();
    });
  });

  // ==========================================================================
  // GET /users/:id/affiliations — the one public read
  // ==========================================================================

  describe('GET /users/:id/affiliations', () => {
    it('returns another user’s history, current stints first', async () => {
      const viewer = await activePlayer();
      const target = await activePlayer();
      const api = new ApiClient(ctx.server);

      await api
        .post('/users/me/affiliations')
        .set('Authorization', `Bearer ${target.token}`)
        .send({
          clubId: clubs.rovers,
          roleAtClub: 'PLAYER',
          startDate: '2015-01-01',
          endDate: '2018-01-01',
        })
        .expect(201);
      await api
        .post('/users/me/affiliations')
        .set('Authorization', `Bearer ${target.token}`)
        .send({
          clubId: clubs.united,
          roleAtClub: 'COACH',
          startDate: '2019-01-01',
        })
        .expect(201);

      const res = await api
        .get(`/users/${target.id}/affiliations`)
        .set('Authorization', `Bearer ${viewer.token}`)
        .expect(200);

      const body = asJson<ListBody<AffiliationBody>>(res);
      expect(body.nextCursor).toBeNull();
      expect(body.items.map((a) => a.isCurrent)).toEqual([true, false]);
      expect(body.items[0].club.nameEn).toBe('ZC United');
      expect(body.items[0]).not.toHaveProperty('userId');
    });

    it('reads the caller’s own history through their own id', async () => {
      const user = await activePlayer();
      await affiliationFor(user.id, clubs.united);

      const res = await new ApiClient(ctx.server)
        .get(`/users/${user.id}/affiliations`)
        .set('Authorization', `Bearer ${user.token}`)
        .expect(200);
      expect(asJson<ListBody<AffiliationBody>>(res).items).toHaveLength(1);
    });

    it('400s the literal /users/me/affiliations — PRD 9.2 has no such GET', async () => {
      const user = await activePlayer();
      const res = await new ApiClient(ctx.server)
        .get('/users/me/affiliations')
        .set('Authorization', `Bearer ${user.token}`)
        .expect(400);
      expect(asError(res).error.code).toBe('VALIDATION_ERROR');
    });

    it('hides every non-ACTIVE user behind the same 404', async () => {
      const viewer = await activePlayer();
      const api = new ApiClient(ctx.server);

      for (const status of [
        UserStatus.PENDING_VERIFICATION,
        UserStatus.PENDING_PROFILE,
        UserStatus.SUSPENDED,
        UserStatus.DELETED,
      ]) {
        const hidden = await insertUser(UserRole.SCOUT, status);
        await affiliationFor(hidden.id, clubs.united);

        const res = await api
          .get(`/users/${hidden.id}/affiliations`)
          .set('Authorization', `Bearer ${viewer.token}`)
          .expect(404);
        expect(asError(res).error.code).toBe('NOT_FOUND');
      }
    });

    it('404s an unknown user and 400s a malformed id', async () => {
      const viewer = await activePlayer();
      const api = new ApiClient(ctx.server);

      await api
        .get(`/users/${randomUUID()}/affiliations`)
        .set('Authorization', `Bearer ${viewer.token}`)
        .expect(404);

      const malformed = await api
        .get('/users/not-a-uuid/affiliations')
        .set('Authorization', `Bearer ${viewer.token}`)
        .expect(400);
      expect(asError(malformed).error.code).toBe('VALIDATION_ERROR');
    });
  });

  // ==========================================================================
  // Ownership matrix — §13 priority 1
  // ==========================================================================

  describe('ownership matrix', () => {
    it('gives user B a 404, never a 403, on all four of user A’s mutations', async () => {
      const owner = await activePlayer();
      const attacker = await activePlayer();
      const api = new ApiClient(ctx.server);

      const cert = await certificationFor(owner.id, 'Owner Licence');
      const affiliation = await affiliationFor(owner.id, clubs.united);

      // All four cells, issued one at a time: a supertest request binds its own
      // ephemeral port on creation, so building them up front and awaiting
      // later would talk to a socket that has already closed.
      const certPatch = await api
        .patch(`/users/me/certifications/${cert.id}`)
        .set('Authorization', `Bearer ${attacker.token}`)
        .send({ name: 'Hijacked' })
        .expect(404);
      expect(asError(certPatch).error.code).toBe('NOT_FOUND');

      const certDelete = await api
        .delete(`/users/me/certifications/${cert.id}`)
        .set('Authorization', `Bearer ${attacker.token}`)
        .expect(404);
      expect(asError(certDelete).error.code).toBe('NOT_FOUND');

      const affiliationPatch = await api
        .patch(`/users/me/affiliations/${affiliation.id}`)
        .set('Authorization', `Bearer ${attacker.token}`)
        .send({ roleAtClub: 'STAFF' })
        .expect(404);
      expect(asError(affiliationPatch).error.code).toBe('NOT_FOUND');

      const affiliationDelete = await api
        .delete(`/users/me/affiliations/${affiliation.id}`)
        .set('Authorization', `Bearer ${attacker.token}`)
        .expect(404);
      expect(asError(affiliationDelete).error.code).toBe('NOT_FOUND');

      // Untouched: neither row was read, written, nor removed.
      const storedCert = await ctx.prisma.certification.findUnique({
        where: { id: cert.id },
        select: { name: true },
      });
      expect(storedCert?.name).toBe('Owner Licence');
      const storedAffiliation = await ctx.prisma.clubAffiliation.findUnique({
        where: { id: affiliation.id },
        select: { roleAtClub: true },
      });
      expect(storedAffiliation?.roleAtClub).toBe(ClubRole.PLAYER);
    });

    it('404s an unknown id and 400s a malformed one on every mutation', async () => {
      const user = await activePlayer();
      const api = new ApiClient(ctx.server);
      const ghost = randomUUID();

      await api
        .patch(`/users/me/certifications/${ghost}`)
        .set('Authorization', `Bearer ${user.token}`)
        .send({ name: 'Nothing' })
        .expect(404);
      await api
        .delete(`/users/me/certifications/${ghost}`)
        .set('Authorization', `Bearer ${user.token}`)
        .expect(404);
      await api
        .patch(`/users/me/affiliations/${ghost}`)
        .set('Authorization', `Bearer ${user.token}`)
        .send({ roleAtClub: 'STAFF' })
        .expect(404);
      await api
        .delete(`/users/me/affiliations/${ghost}`)
        .set('Authorization', `Bearer ${user.token}`)
        .expect(404);

      const malformed = await api
        .delete('/users/me/certifications/not-a-uuid')
        .set('Authorization', `Bearer ${user.token}`)
        .expect(400);
      expect(asError(malformed).error.code).toBe('VALIDATION_ERROR');
    });

    it('is scoped by the token, not by a userId in the body', async () => {
      const owner = await activePlayer();
      const attacker = await activePlayer();

      // A body-supplied owner is not merely ignored — it is a 400, because no
      // DTO declares it (§9: identity comes only from the verified token).
      const res = await new ApiClient(ctx.server)
        .post('/users/me/certifications')
        .set('Authorization', `Bearer ${attacker.token}`)
        .send({ name: 'Planted', userId: owner.id })
        .expect(400);
      expect(asError(res).error.code).toBe('VALIDATION_ERROR');

      expect(
        await ctx.prisma.certification.count({ where: { userId: owner.id } }),
      ).toBe(0);
    });
  });

  // ==========================================================================
  // The profile embed — the additive slot GET /users/:id reserved
  // ==========================================================================

  describe('GET /users/:id embed', () => {
    it('returns both collections with the endpoint shapes and derived isCurrent', async () => {
      const viewer = await activePlayer();
      const target = await activePlayer();
      const api = new ApiClient(ctx.server);

      await api
        .post('/users/me/certifications')
        .set('Authorization', `Bearer ${target.token}`)
        .send({
          name: 'Pro Licence',
          issuer: 'CAF',
          issueDate: '2022-03-01',
          expiryDate: '2027-03-01',
        })
        .expect(201);
      await api
        .post('/users/me/affiliations')
        .set('Authorization', `Bearer ${target.token}`)
        .send({
          clubId: clubs.united,
          roleAtClub: 'PLAYER',
          startDate: '2021-07-01',
        })
        .expect(201);

      const res = await api
        .get(`/users/${target.id}`)
        .set('Authorization', `Bearer ${viewer.token}`)
        .expect(200);

      const body = asJson<{
        certifications: CertificationBody[];
        affiliations: AffiliationBody[];
      }>(res);

      expect(body.certifications).toEqual([
        {
          id: expect.stringMatching(/^[0-9a-f-]{36}$/) as string,
          name: 'Pro Licence',
          issuer: 'CAF',
          issueDate: dayIso('2022-03-01'),
          expiryDate: dayIso('2027-03-01'),
          isVerified: false,
        },
      ]);
      expect(body.affiliations).toEqual([
        {
          id: expect.stringMatching(/^[0-9a-f-]{36}$/) as string,
          clubId: clubs.united,
          roleAtClub: 'PLAYER',
          startDate: dayIso('2021-07-01'),
          endDate: null,
          isCurrent: true,
          club: {
            id: clubs.united,
            nameEn: 'ZC United',
            nameAr: 'زد سي يونايتد',
            logoUrl: 'https://example.com/zc-united.png',
          },
        },
      ]);
    });

    it('returns empty collections for a user with no career rows', async () => {
      const viewer = await activePlayer();
      const target = await activePlayer();

      const res = await new ApiClient(ctx.server)
        .get(`/users/${target.id}`)
        .set('Authorization', `Bearer ${viewer.token}`)
        .expect(200);

      expect(
        asJson<{ certifications: unknown[]; affiliations: unknown[] }>(res),
      ).toMatchObject({ certifications: [], affiliations: [] });
    });
  });

  // ==========================================================================
  // Cascade
  // ==========================================================================

  describe('cascade', () => {
    it('deleting a user removes their certifications and affiliations', async () => {
      const user = await activePlayer();
      await certificationFor(user.id);
      await affiliationFor(user.id, clubs.united);

      await ctx.prisma.user.delete({ where: { id: user.id } });

      expect(
        await ctx.prisma.certification.count({ where: { userId: user.id } }),
      ).toBe(0);
      expect(
        await ctx.prisma.clubAffiliation.count({ where: { userId: user.id } }),
      ).toBe(0);
      // The club itself is untouched — clubs outlive the people in them.
      expect(
        await ctx.prisma.club.findUnique({ where: { id: clubs.united } }),
      ).not.toBeNull();
    });
  });
});
