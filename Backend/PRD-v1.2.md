# Product Requirements Document
## Kooora Network — A Professional Social Platform for Football

| Field | Value |
| --- | --- |
| Document version | 1.2 |
| Status | Approved for implementation |
| Owner | Mohamed — Product Owner / Lead Engineer |
| Engineering capacity | 1 full-time engineer (30–40 hrs/week) |
| Target release | v1.0 Public Launch — 13 weeks from kickoff (extended from 12; see revision note) |
| Primary market | Egypt (football ecosystem) for launch; reference data seeded for Egypt + Saudi Arabia; expanding to MENA, then global, in future versions |
| Platform | Web-first responsive (React + Next.js), mobile-ready REST APIs, bilingual EN/AR with RTL |
| Backend | NestJS + PostgreSQL + Prisma + Redis + Socket.IO |
| Related documents | `Vision.md`, `User_rules_.md`, `Stack_and_hosting.md`, `Roadmap.md`, `02-database/schema.sql`, `02-database/erd-notes.md` |

## Revision Note (v1.2)

This revision resolves all six questions from Appendix D and propagates each decision through the document rather than patching them in isolation:

- **Minimum age is role-aware**, not a flat 16: **12** for players, **18** for every other role (Section 9.1, 7.3).
- **Reference data seeds Egypt + Saudi Arabia** at launch; go-to-market targeting stays Egypt-first (Section 5.1, Appendix D Q-3).
- **Bilingual EN/AR UI with full RTL moves into v1 scope**, previously deferred to V1.1. This is a real schedule cost, not a copy change — the roadmap extends from 12 to 13 weeks (Section 26.1) and a new Section 9.12 specifies the architecture.
- **Profile-view privacy is redesigned**, not just made opt-out. Users never see who viewed their profile; instead they see an anonymous aggregate count (Section 9.2, FR-PROF-8). The `PROFILE_VIEWED` notification type is removed entirely.
- **Club affiliations remain self-asserted** — confirmed, no change.
- **Scout-specific data visibility stays deferred to V2** — confirmed, no change.

Full reasoning for each is in Appendix D. The age and messaging decisions together raise the severity of Risk R-19 (Section 29.4) — that update is not cosmetic and is worth reading even if nothing else in this note is.

**v1.2 — refinement pass.** This revision adds no new features and changes no scope. It closes gaps that a requirements review surfaced, where the document specified a *mechanism* without the *standard* it serves, or committed to something without defining it:

- **New — Content policy (Section 9.10).** The moderation system existed with nothing defining what is actionable. Four enforcement tiers, a named scam vector specific to this market, and a 24-hour SLA for any report involving a minor — the operational counterweight R-19 previously lacked.
- **New — Regulatory posture (Section 20.7).** The document reasoned about GDPR while saying nothing about Egypt's Law 151/2018 or Saudi PDPL, the regimes that actually apply. Includes one open dependency requiring a lawyer, scheduled at Week 4 rather than pre-launch, because a negative answer changes the schema.
- **New — Testing strategy (Section 22.3).** "≥60% coverage" replaced with an asymmetric method: heavy where failures are silent (authorisation, socket reconnect, triggers), light where they are loud.
- **New — Accessibility (Section 22.4).** Upgraded from a single row marked "Partial" to a scoped commitment on four core flows, folded into the Week 9 layout pass it shares almost all its cost with.
- **New — Appendix F (Decision Index)** and **Appendix G (Glossary).** Twenty-five decisions with their rejected alternatives in one auditable table; and a two-vocabulary glossary, since this document assumes fluency in both football and software.
- **Corrections.** Seven stale cross-references left by the 12→13 week change, and Appendix E preceding Appendix D.

---

## Reading Guide and Scope Contract

This PRD describes the **complete product**, but every requirement carries an explicit release tag. The tags are contractual, not aspirational:

| Tag | Meaning |
| --- | --- |
| **[V1]** | In the 13-week MVP. Must ship for public launch. |
| **[V1.1]** | Post-launch hardening window (weeks 14–19). Designed for in v1 schema, not built. |
| **[V2]** | Deferred. Must not influence v1 implementation beyond avoiding architectural dead-ends. |

**Why this matters.** The original feature brief for this product described real-time Socket.IO messaging with typing indicators and online presence, personalized and trending feeds, post sharing/reposting, Google OAuth, mentions, and a full moderation suite. That is a 3–4 engineer-year scope. This product is being built by **one engineer in thirteen weeks on a constrained budget**. Attempting the full brief guarantees one of two failure modes: a launch that slips indefinitely, or a launch where the four features the platform actually stands on — authentication, profiles, feed, messaging — are all half-finished.

This document therefore makes the cut explicit and defends each cut with reasoning. Section 27 (MVP Definition) and Section 28 (Out of Scope) are the authoritative summary. Where a v2 feature imposes a v1 design constraint (for example: the `follows` table exists in v1 even though follow-ranked feed does not), that constraint is called out in the relevant section.

One v1.1-scoped item was pulled forward during requirements review: bilingual EN/AR UI with RTL (originally deferred, see Appendix D Q-4) is now v1, and the roadmap is extended by one week to absorb it rather than displacing anything else already in scope.

---

# 1. Executive Summary

## 1.1 The product in one paragraph

Kooora Network is a professional social networking platform built exclusively for the football industry. It gives six categories of football professionals — players, coaches, scouts, performance analysts, physical therapists, and clubs — a structured professional identity, a shared content feed, discovery tools, and direct messaging. It borrows the profile-and-credibility model from LinkedIn and the lightweight content loop from Facebook, but every data structure in the system is football-native: positions, preferred foot, coaching licence tier, scouting specialisation, club affiliation history, league level. A general-purpose network cannot represent any of those things, and that representational gap is the entire product thesis.

## 1.2 The problem, compressed

Football careers in emerging markets are brokered through closed WhatsApp groups, personal favours, and physical presence at matches. A talented left-back in a third-tier Egyptian club has no addressable channel to a scout. A newly licensed fitness coach has no verifiable public record of their credentials. Clubs looking for a video analyst have no searchable index of them. The information exists — it is simply not structured, not searchable, and not portable. Value is destroyed at every hop.

## 1.3 The solution, compressed

A single platform where:

- Every professional has a **role-typed profile** with the fields their role actually needs, not a generic bio.
- Every profile carries **structured career history** (club affiliations with dates) and **structured credentials** (certifications), making people comparable and searchable.
- A **shared feed** creates the ambient activity that gives people a reason to return between career events.
- **Search and filtering** turn the profile corpus into a discovery tool: "goalkeeping coaches in Cairo with a CAF B licence."
- **Direct messaging** closes the loop, so discovery converts into conversation without leaving the platform.

## 1.4 What v1 deliberately is not

v1 is not a marketplace, not a booking system, not a video platform, not a transfer-management SaaS, and not an e-commerce product. It does not rank content algorithmically, does not deliver messages over websockets, and does not host a single video file. Each of those exclusions is a cost-control decision documented in Section 28.

## 1.5 Strategy and sequencing

The launch strategy is **narrow-market seeding, not broad acquisition**. The founder has direct relationships inside Egyptian football circles. Those contacts are used at week 4 (form validation), week 8 (real usage under observation), and week 13 (soft launch). A football network is a two-sided liquidity problem: scouts are only valuable if players are present, and vice versa. Seeding a single dense local network beats thin global signup, and it is the only approach a solo founder can actually service.

## 1.6 Definition of success at launch

v1 succeeds if, ninety days after public launch: 300+ verified professional profiles exist across all six roles with no single role below 5% of the base; 40%+ of registered users return in week 4; and at least 25 conversations have been initiated between users who did not previously know each other. Full metric definitions are in Section 30. The last metric is the real one — it is the only direct evidence that the platform created professional value that did not previously exist.

---

# 2. Vision

## 2.1 Vision statement

**To become the professional record of football — the place where every career in the game is visible, verifiable, and reachable.**

## 2.2 The three-horizon view

| Horizon | Timeframe | Description |
| --- | --- | --- |
| **Horizon 1 — Identity & Presence** | v1, months 0–6 | Own professional identity in football. Every serious professional in the target market has a profile that is more useful than their Instagram. Success = profile completeness and returning usage. |
| **Horizon 2 — Opportunity Flow** | v1.1–v2, months 6–18 | Layer transactional intent on top of identity: trial announcements, open roles, structured availability signals, richer feed personalisation, video. Success = opportunities filled through the platform. |
| **Horizon 3 — Football Graph** | v2+, months 18+ | The accumulated data — affiliations over time, credentials, endorsements, performance context — becomes an asset in its own right: verification services, club-facing analytics, an API for federations and agencies. Success = data-derived revenue. |

v1 must build Horizon 1 without foreclosing Horizons 2 and 3. Practically, this means the data model treats **time-varying facts as time-varying** (club affiliations have start and end dates rather than a `current_club` string) and **entities as entities** (a club is a row in `clubs`, not a text field repeated across profiles). These two decisions are what make Horizon 3 possible later; both are already made in the schema.

## 2.3 Design principles

1. **Football-native, not football-flavoured.** If a field could appear unchanged on LinkedIn, question whether it earns its place. Positions, foot, licence tiers, and affiliation history are the product.
2. **Structure over free text.** Free text cannot be filtered, aggregated, or verified. Every field that a user will one day want to search on is normalised into a reference table or enum from day one.
3. **Credibility is the moat.** In an industry saturated with fake agents and inflated claims, the platform that makes claims checkable wins. v1 builds the structure that verification will later attach to.
4. **Ship the loop, not the polish.** A complete, ugly loop (register → profile → post → discover → message) beats a beautiful half-loop.
5. **No irreversible shortcuts.** Complexity may be deferred; correctness of the data model may not. A missing feature costs a sprint. A wrong schema costs a rewrite.

---

# 3. Business Goals

## 3.1 Goal hierarchy

| # | Goal | Success measure | Horizon |
| --- | --- | --- | --- |
| BG-1 | Establish a defensible professional identity layer for football | 300+ complete profiles across 6 roles within 90 days of launch | v1 |
| BG-2 | Prove the discovery→conversation loop creates real value | 25+ cold conversations initiated in 90 days | v1 |
| BG-3 | Achieve returning usage, not one-time signup | 40% week-4 retention of the launch cohort | v1 |
| BG-4 | Validate the six-role model against reality | <2 structural role/field changes required after week-8 user testing | v1 |
| BG-5 | Keep infrastructure cost below the point of financial risk | Total monthly infra spend under $30 at launch scale | v1 |
| BG-6 | Build the data foundation for monetisation | Affiliation and certification data captured on 60%+ of profiles | v1 → v2 |
| BG-7 | Convert local density into a regional network | Expansion to a second MENA market | v2 |

## 3.2 Monetisation thesis (not implemented in v1)

No revenue mechanism ships in v1. Charging before liquidity exists kills the network. The intended sequence, documented so v1 does not architecturally block it:

1. **Club/recruiter subscription** — advanced search, saved searches, candidate pipelines. Requires: rich structured profiles (v1 delivers this) and search infrastructure (v1 delivers a simple version).
2. **Profile verification badges** — paid or federation-partnered credential verification. Requires: `certifications` as a first-class entity with a verification status column (v1 schema includes `is_verified`, unused at launch).
3. **Promoted opportunity posts** — clubs paying for reach on trial and vacancy announcements. Requires: a post-type discriminator on `posts` (deliberately included in v1 schema, single value at launch).

Each requires only additive migrations against the v1 schema. That is the test that v1's data model is not a dead end.

## 3.3 Cost posture

The budget constraint is a first-class product constraint, not an implementation detail:

| Decision | Alternative rejected | Reason |
| --- | --- | --- |
| Images only, no video | Video posts | Storage + transcoding + bandwidth is the single largest cost line in any social product. One minute of transcoded video costs more than a thousand profile images. |
| Cloudflare R2 | AWS S3 + CloudFront | Zero egress fees. For an image-heavy read-mostly product, egress is the dominant variable cost. |
| Railway managed Postgres | Self-managed AWS RDS + VPC | IAM/VPC/security-group learning curve buys nothing at this scale and consumes irreplaceable solo-engineer hours. |
| Socket.IO + Redis adapter | HTTP polling | Owner decision. Real-time is the UX users compare against WhatsApp, and Redis makes it horizontally scalable rather than a single-instance dead end. Cost: ~1 extra engineering week and ~$10/month. See Section 26.1 for what was cut to pay for it. |
| Redis (adapter + cache + rate limits) | No Redis | Justified by three simultaneous uses, not one: Socket.IO pub/sub, cross-instance rate limiting, and reference-data caching. A single-purpose Redis would not be worth the operational surface; a triple-purpose one is. |
| No queue, no Kubernetes, no microservices | Full production stack | These solve bottlenecks that do not exist at 1k–10k users. Added when telemetry identifies a real one. |

---

# 4. Problem Statement

## 4.1 Structural problem

The football labour market is **information-poor and relationship-gated**. Three specific failures:

**Discovery failure.** Talent and opportunity cannot find each other except through personal networks. A scout covering the Egyptian second division physically attends matches because there is no index to consult. Coverage is therefore bounded by travel budget, which means most players are structurally invisible regardless of ability.

**Verification failure.** Claims are unfalsifiable. "I coached at Club X" and "I hold a CAF A licence" are text on a CV with no linkage to any authoritative record. This raises the cost of every hiring decision and rewards self-promotion over competence.

**Fragmentation failure.** The information that does exist is scattered across WhatsApp groups, Instagram bios, YouTube highlight reels, and paper CVs. None of it is queryable. A club needing a video analyst in Alexandria has no better tool than asking around.

## 4.2 Who is harmed, and how

| Actor | Current pain | Cost of the pain |
| --- | --- | --- |
| Lower-division / youth player | Invisible outside their immediate club | Careers end for lack of exposure, not lack of ability |
| Early-career coach | Licences carry no public signal | Under-employment; competes on connections not credentials |
| Scout | Manual, geographically bounded pipeline | Low coverage, high cost per evaluation |
| Performance analyst | Emerging role, no professional category exists | No standard way to be found or evaluated |
| Physical therapist | Peripheral to networking, high demand | Clubs cannot locate qualified sports-specific therapists |
| Club | Ad-hoc recruitment for every non-playing role | Slow hiring, weak candidate pools, over-reliance on agents |

## 4.3 Why existing tools do not solve it

| Alternative | Why it fails |
| --- | --- |
| **LinkedIn** | Structurally generic. Cannot express position, foot, licence tier, or affiliation timeline. Football professionals are diluted among all industries; discovery is impossible. |
| **Instagram / TikTok** | Optimised for reach, not credibility. No structured profile, no filtering, no professional intent. A highlight reel is not a CV. |
| **WhatsApp groups** | Ephemeral, unsearchable, invite-only, and actively reinforces the relationship gate rather than removing it. |
| **Transfermarkt / Wyscout** | Read-only databases about elite players. Not networks. The 99% of the industry below the professional top tier is absent. |
| **Agency websites** | Closed, unilateral, and gate-kept by the agency's own commercial interest. |

## 4.4 Problem statement, formally

> Football professionals below the elite tier — particularly in emerging markets — have no structured, searchable, credible way to represent their professional identity or to find each other. The result is a labour market where opportunity is allocated by proximity and relationship rather than by fit, destroying value on both sides of every unmade connection.

## 4.5 Falsifiable assumptions

This product rests on assumptions that must be tested, not asserted. Weeks 4 and 8 exist to test them:

| # | Assumption | How v1 tests it | Failure signal |
| --- | --- | --- | --- |
| A-1 | Professionals will invest in completing a structured profile | Profile completion rate | <50% complete their role-specific fields |
| A-2 | A content feed gives a reason to return between career events | Week-4 retention | <25% return |
| A-3 | Cold outreach through the platform is socially acceptable in this market | Cold conversation count | Near-zero conversations between strangers |
| A-4 | The six-role taxonomy matches how the industry sees itself | Week-4 contact review of the registration form | Repeated requests for roles or fields not modelled |
| A-5 | Egypt has sufficient professional density to reach liquidity | Signups per role | Any role stuck under 5% of the base |

A-3 is the highest-risk assumption in the entire product. If cold messaging is culturally rejected, the platform is a CV host rather than a network, and the roadmap must pivot toward club-initiated flows.

---

# 5. Target Audience

## 5.1 Market definition

| Layer | Definition | Estimated size (Egypt) |
| --- | --- | --- |
| **TAM** | All football professionals across MENA | ~500,000 |
| **SAM** | Egyptian football professionals with smartphone + social media usage across the six roles | ~40,000–60,000 |
| **SOM (v1, 12 months)** | Reachable through founder network + organic spread within Cairo/Giza/Alexandria football circles | ~2,000–5,000 |

These figures are directional estimates for prioritisation, not researched market sizing. The 90-day launch target (300 profiles) is deliberately set at roughly 10% of the conservative SOM floor.

**Reference data vs. go-to-market — a deliberate distinction.** Per Appendix D (Q-3), reference tables (`countries`, `cities`, `leagues`, `clubs`) are seeded with **both Egypt and Saudi Arabia** at launch — a Saudi user can register, affiliate with a real club, and be found in search from day one. This does **not** change the TAM/SAM/SOM figures above or the seeding strategy in Section 1.5: the founder's actual contact network, and the 90-day success metrics in Section 30.2, remain Egypt-first. Seeding Saudi reference data costs nothing beyond more rows in an already-generic schema; it removes friction if Saudi interest appears organically, without diluting focus on the market the founder can actually service.

## 5.2 Segmentation and priority

| Segment | Share of expected base | Acquisition priority | Rationale |
| --- | --- | --- | --- |
| Players (18–28, tiers 2–4 + youth) | 45–55% | High volume, low effort | Largest population, strongest personal motivation, naturally viral within squads |
| Coaches (all types) | 15–20% | **Highest strategic priority** | Coaches bring entire squads with them. Highest per-user network value. |
| Scouts | 5–8% | **Highest strategic priority** | Demand side. Their presence is what makes the platform valuable to players. Scarce — must be recruited manually. |
| Performance analysts | 5–10% | Medium | Fast-growing role, digitally native, low competition for their attention |
| Physical therapists | 5–10% | Medium | High demand, currently unserved, low churn |
| Clubs (via club admins) | 3–5% | High strategic, low volume | Institutional credibility. One club account legitimises the platform for hundreds of individuals. |

**Seeding order matters.** Recruit coaches and clubs first (they pull players), scouts second (they create demand-side value), players third (they arrive on their own once coaches are present). Recruiting players first produces a lopsided network where everyone is looking for an opportunity and nobody is offering one — the classic marketplace failure.

## 5.3 Geographic and linguistic scope

- **v1 primary:** Egypt — Cairo, Giza, Alexandria first (highest club density). Saudi Arabia is reference-data-ready (Section 5.1) but not an active seeding target at launch.
- **v1 language: full bilingual EN/AR UI with RTL — [V1], not V1.1.** Revised from the original plan (Appendix D, Q-4): the founder's judgement is that English-only UI blocks adoption enough in this market to justify the schedule cost rather than deferring it. This is not a superficial translation pass — it changes how every frontend surface is built from Week 1 onward (Section 9.12) and extends the roadmap by one week (Section 26.1). The original reasoning for deferral (RTL as a bolt-on retrofit costs 5–8 days) is exactly why it is now built in from day one instead: retrofitting RTL after the fact is more expensive than building bilingual-first, which is the standard argument this document already makes for the Socket.IO Redis adapter and for time-varying club affiliations — do it right the first time when the alternative is a rewrite.
- **v2:** Gulf states, North Africa, sub-Saharan Africa.

## 5.4 Device and connectivity profile

Predominantly mobile browsers on 4G with variable quality. Design consequences that are binding on v1 implementation:

- Mobile-first responsive layout; the desktop layout is the secondary case.
- Aggressive image compression and resizing on upload (Section 9.11).
- Every list endpoint paginated from the first commit — never "fetch all, paginate client-side."
- Perceived performance over animation richness; no heavy client bundles.

---

# 6. User Personas

## Persona 1 — Ahmed, The Overlooked Player

| Attribute | Detail |
| --- | --- |
| Age / Role | 21 / Left-back, Egyptian third division |
| Tech | Android mid-range, Instagram-heavy, 4G |
| Goal | Be seen by a club two tiers up |
| Frustration | "Everyone says my clips are good. Nobody who matters ever sees them." |
| Current behaviour | Posts highlights to Instagram, tags clubs, gets nothing |
| Platform need | A profile that reads as professional, discoverable by position and location |
| Success moment | A scout views his profile and messages him |
| Risk to us | Uploads a profile, receives nothing, leaves in week two. **Mitigation:** an anonymous profile-view count ("12 views this week") creates a visible signal of being seen even before contact happens — without exposing who is looking, which matters for a market where recruitment interest is often kept quiet. |

## Persona 2 — Karim, The Licensed Coach

| Attribute | Detail |
| --- | --- |
| Age / Role | 34 / Assistant coach, holds CAF B |
| Tech | iPhone + laptop, LinkedIn user, comfortable in English |
| Goal | Move to a head-coach role at a higher tier |
| Frustration | "My licence means nothing on a CV nobody reads." |
| Current behaviour | Personal network, WhatsApp, occasional LinkedIn post |
| Platform need | Credential-forward profile, visible affiliation history, a place to publish tactical thinking |
| Success moment | Publishes an analysis post that a club account engages with |
| Strategic value | **Highest.** Brings squads. Produces the content that makes the feed non-empty at launch. |

## Persona 3 — Hossam, The Scout

| Attribute | Detail |
| --- | --- |
| Age / Role | 41 / Regional scout for a first-division club |
| Tech | Practical, low patience for UI, WhatsApp-first |
| Goal | Wider coverage without more travel |
| Frustration | "I can only see the matches I attend." |
| Current behaviour | Match attendance, coach relationships, paper notes |
| Platform need | Filter by position + age + location + league level; contact directly |
| Success moment | Filters to 12 relevant left-backs in Upper Egypt in one query |
| Risk to us | Search returns thin or irrelevant results before the profile base is dense. **Mitigation:** do not onboard scouts until player density in their region is sufficient. Sequence matters more than signup count. |

## Persona 4 — Nour, The Performance Analyst

| Attribute | Detail |
| --- | --- |
| Age / Role | 26 / Freelance video/data analyst |
| Tech | Highly digital, Python + Tableau, Twitter-active |
| Goal | Be recognised as a professional category, find club work |
| Frustration | "Clubs don't know this role exists, so they don't search for it." |
| Platform need | A role that names what she does; portfolio link; content surface to demonstrate expertise |
| Success moment | A club admin finds her via role filter |
| Strategic value | Content producer. Analysts generate the feed's most shareable material. |

## Persona 5 — Mahmoud, The Physical Therapist

| Attribute | Detail |
| --- | --- |
| Age / Role | 38 / Sports physiotherapist, clinic + club contracts |
| Tech | Moderate; Facebook-primary |
| Goal | More club contracts, professional recognition |
| Frustration | "Clubs hire whoever they already know, qualified or not." |
| Platform need | Specialisation field, certifications, discoverability by city |
| Success moment | A club contacts him for a season contract |
| Note | Lowest content-engagement persona. Will use the platform as a directory listing more than a social network. Design for low-frequency, high-value visits. |

## Persona 6 — Sara, The Club Administrator

| Attribute | Detail |
| --- | --- |
| Age / Role | 29 / Media & administration officer, second-division club |
| Tech | Desktop-primary, manages club social accounts |
| Goal | Announce trials, recruit staff, project professionalism |
| Frustration | "Every hire starts from zero. There's no candidate pool." |
| Platform need | Post as the club, search candidates by role, manage the club's public identity |
| Success moment | Posts an open trial and receives structured applicant interest |
| Modelling note | **Sara is a user; the club is an entity.** Her account is `club_admin`; the club lives in `clubs`. If she leaves the club, the club's identity, history, and posts survive. This distinction is the single most important modelling decision in the profile layer. |

## Persona 7 — Omar, The Platform Administrator

| Attribute | Detail |
| --- | --- |
| Role | Platform operator (initially the founder) |
| Goal | Keep the platform safe and credible with minimal time cost |
| Need | Review reports, suspend abusive accounts, remove content, see basic health metrics |
| Design constraint | Every minute of admin work is a minute not spent building. The admin surface must be **fast and coarse**, not comprehensive. |

---

# 7. User Roles

## 7.1 Role model

The system has **seven roles**: six professional roles held by ordinary users, plus a platform administrator role that is orthogonal to them.

| Role | Enum value | Profile table | Can post | Can message | Represents |
| --- | --- | --- | --- | --- | --- |
| Player | `PLAYER` | `player_profiles` | Yes | Yes | Self |
| Coach | `COACH` | `coach_profiles` | Yes | Yes | Self |
| Scout | `SCOUT` | `scout_profiles` | Yes | Yes | Self |
| Performance Analyst | `ANALYST` | `analyst_profiles` | Yes | Yes | Self |
| Physical Therapist | `PHYSICAL_THERAPIST` | `therapist_profiles` | Yes | Yes | Self |
| Club Admin | `CLUB_ADMIN` | `club_admin_profiles` | Yes (as club) | Yes | A club entity |
| Platform Admin | *(via `admin_profiles`)* | `admin_profiles` | Yes | Yes | The platform |

## 7.2 Architectural decision: single `users` table + role extension tables

**Decision.** One `users` table holds everything common to every account (identity, credentials, email, name, headline, bio, location, avatar, status, timestamps, `role` discriminator). Each role has a 1:1 extension table whose primary key **is** the foreign key to `users.id`.

**Alternatives considered:**

| Option | Verdict | Reasoning |
| --- | --- | --- |
| One wide `users` table with all role columns nullable | **Rejected** | ~35 mostly-null columns. No database-level guarantee that a player has a position. Adding a role means altering the hottest table in the system. Unreadable. |
| Fully separate tables per role, no shared `users` | **Rejected** | Every cross-cutting feature (auth, posts, messages, follows) needs a polymorphic FK or six-way union. Email uniqueness becomes application-enforced. Catastrophic. |
| JSONB `profile_data` column | **Rejected** | No type safety, no constraints, no efficient filtered index on nested keys, no Prisma typing. Search — a core v1 feature — becomes untenable. |
| **`users` + 1:1 extension tables** | **Chosen** | Shared concerns live once. Role-specific columns are `NOT NULL` where genuinely required. Adding a role in v2 is a new table, not a migration on `users`. One join to hydrate a full profile, and it is a PK-to-PK join — the cheapest join a relational database performs. |

**Consequence to accept:** role changes after registration are not a simple `UPDATE`. This is correct behaviour — a player does not become a scout by flipping a field; that is a different professional identity. **[V1]** ships without role switching. **[V2]** may allow a user to hold multiple role profiles, which this schema supports natively by permitting rows in more than one extension table. Note that supporting this later requires the `role` column on `users` to become a *primary* role rather than an exclusive one — a semantic change with no migration cost.

## 7.3 Role-specific profile fields

Common to all (`users`): `id`, `email`, `password_hash`, `full_name`, `role`, `headline`, `bio`, `country_id`, `city_id`, `avatar_url`, `date_of_birth`, `gender`, `phone`, `status`, `email_verified_at`, `created_at`, `updated_at`.

| Role | Extension table fields |
| --- | --- |
| Player | `primary_position`, `secondary_position`, `preferred_foot`, `height_cm`, `weight_kg`, `league_level`, `jersey_number`, `portfolio_link` |
| Coach | `coach_type` (HEAD / ASSISTANT / GOALKEEPING / FITNESS / YOUTH), `years_experience`, `preferred_formation`, `portfolio_link` |
| Scout | `scout_type` (CLUB / INDEPENDENT / AGENCY), `regions_covered`, `players_recommended`, `years_experience`, `portfolio_link` |
| Analyst | `analyst_type` (VIDEO / DATA / TACTICAL / OPPOSITION), `tools_used`, `years_experience`, `portfolio_link` |
| Physical Therapist | `specialization`, `years_experience`, `clinic_name`, `portfolio_link` |
| Club Admin | `club_id` (FK → `clubs`), `position_title` |
| Platform Admin | `admin_level` (MODERATOR / SUPER_ADMIN), `granted_by` (FK → `users`), `granted_at` |

Certifications are **not** a column on any of these tables. They live in a `certifications` table (1-to-many on `user_id`) because any professional can hold more than one, and because a certification will later need its own verification state, issuer, and expiry. Similarly, club history is **not** a `current_club` / `former_clubs` pair of columns — it lives in `club_affiliations` with `start_date` / `end_date`. Both are documented in `erd-notes.md`.

## 7.4 Role capability matrix (summary — full RBAC in Section 15)

| Capability | Player | Coach | Scout | Analyst | Therapist | Club Admin | Platform Admin |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Create/edit own profile | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Manage club entity | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ (own club) | ✅ (any) |
| Post as a club | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ |
| Create posts / comment / like / save | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Follow / be followed | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Message any user | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Search & filter users | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Report content/users | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | — |
| Review reports, suspend, remove content | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |

**Deliberate v1 simplification:** all six professional roles have identical *platform* permissions. They differ in the **data they carry**, not in what they may do. Differentiated permissions (e.g. scouts seeing extra player data) are a v2 concern that requires a privacy model that does not exist yet, and building it speculatively would be wrong.

---

# 8. Functional Requirements Overview

Requirement IDs use the form `FR-<module>-<n>`. Each is elaborated in Section 9 and tested by the acceptance criteria in Section 11.

| ID | Module | Requirement | Release | Priority |
| --- | --- | --- | --- | --- |
| FR-AUTH-1 | Auth | Register with email, password, full name, role | V1 | P0 |
| FR-AUTH-2 | Auth | Role-specific fields captured in a second registration step | V1 | P0 |
| FR-AUTH-3 | Auth | Email verification via tokenised link | V1 | P0 |
| FR-AUTH-4 | Auth | Login issuing access + refresh JWTs | V1 | P0 |
| FR-AUTH-5 | Auth | Refresh token rotation and revocation | V1 | P0 |
| FR-AUTH-6 | Auth | Forgot / reset password | V1 | P0 |
| FR-AUTH-7 | Auth | Logout invalidating the refresh token | V1 | P0 |
| FR-AUTH-8 | Auth | Rate limiting on all auth endpoints | V1 | P0 |
| FR-AUTH-9 | Auth | Google OAuth login | V1.1 | P2 |
| FR-PROF-1 | Profile | View any public profile by handle/id | V1 | P0 |
| FR-PROF-2 | Profile | Edit own common + role-specific fields | V1 | P0 |
| FR-PROF-3 | Profile | Upload / replace / remove avatar | V1 | P0 |
| FR-PROF-4 | Profile | Manage certifications (add/edit/delete) | V1 | P1 |
| FR-PROF-5 | Profile | Manage club affiliation history | V1 | P1 |
| FR-PROF-6 | Profile | Profile completeness indicator | V1.1 | P3 |
| FR-PROF-7 | Profile | Cover image | V1.1 | P3 |
| FR-PROF-8 | Profile | Anonymous profile-view count (owner-only, no viewer identity) | V1 | P1 |
| FR-CLUB-1 | Clubs | Clubs exist as independent entities with league + country | V1 | P0 |
| FR-CLUB-2 | Clubs | Club admin edits their club's public page | V1 | P1 |
| FR-CLUB-3 | Clubs | Club page lists affiliated members | V1.1 | P3 |
| FR-CLUB-4 | Clubs | Multiple admins per club | V2 | P3 |
| FR-POST-1 | Posts | Create text post (1–3000 chars) | V1 | P0 |
| FR-POST-2 | Posts | Attach up to 4 images | V1 | P0 |
| FR-POST-3 | Posts | Edit own post | V1 | P1 |
| FR-POST-4 | Posts | Soft-delete own post | V1 | P0 |
| FR-POST-5 | Posts | Post detail view with comments | V1 | P0 |
| FR-POST-6 | Posts | Copy link to post | V1 | P2 |
| FR-POST-7 | Posts | Repost / quote-post | V2 | P3 |
| FR-FEED-1 | Feed | Global reverse-chronological feed, cursor-paginated | V1 | P0 |
| FR-FEED-2 | Feed | Filter feed by author role | V1 | P1 |
| FR-FEED-3 | Feed | Suggested users to follow module | V1.1 | P2 |
| FR-FEED-4 | Feed | Following-only feed tab | V1.1 | P2 |
| FR-FEED-5 | Feed | Ranked / trending feed | V2 | P3 |
| FR-ENG-1 | Engagement | Like / unlike a post | V1 | P0 |
| FR-ENG-2 | Engagement | Comment on a post | V1 | P0 |
| FR-ENG-3 | Engagement | Single-level replies to comments | V1.1 | P2 |
| FR-ENG-4 | Engagement | Edit / delete own comment | V1 | P1 |
| FR-ENG-5 | Engagement | Save / unsave a post; saved-posts list | V1 | P1 |
| FR-ENG-6 | Engagement | Like a comment | V2 | P3 |
| FR-FOL-1 | Follow | Follow / unfollow a user | V1 | P1 |
| FR-FOL-2 | Follow | Follower / following lists with counts | V1 | P1 |
| FR-FOL-3 | Follow | Follow notification | V1 | P1 |
| FR-MSG-1 | Messaging | Start or resume a 1:1 conversation | V1 | P0 |
| FR-MSG-2 | Messaging | Send a text message | V1 | P0 |
| FR-MSG-3 | Messaging | Conversation list with last message + unread count | V1 | P0 |
| FR-MSG-4 | Messaging | Read receipts | V1 | P1 |
| FR-MSG-5 | Messaging | Real-time delivery via Socket.IO + Redis adapter | V1 | P0 |
| FR-MSG-6 | Messaging | Typing indicators | V1 | P1 |
| FR-MSG-7 | Messaging | Online presence and last-seen | V1 | P1 |
| FR-MSG-8 | Messaging | Delivery states (sent / delivered / read) | V1 | P1 |
| FR-MSG-9 | Messaging | Reconnect gap-fill and degraded polling fallback | V1 | P0 |
| FR-MSG-10 | Messaging | Image attachments in messages | V1.1 | P2 |
| FR-NOTIF-1 | Notifications | Generate notifications for like, comment, reply, follow, message | V1 | P0 |
| FR-NOTIF-2 | Notifications | Notification centre with unread badge | V1 | P0 |
| FR-NOTIF-3 | Notifications | Mark one / all as read | V1 | P1 |
| FR-NOTIF-4 | Notifications | Aggregation of repeated notifications | V1.1 | P2 |
| FR-NOTIF-5 | Notifications | Email digest, push notifications | V2 | P3 |
| FR-SRCH-1 | Search | Keyword search across name and headline | V1 | P0 |
| FR-SRCH-2 | Search | Filter by role, country, city, position, foot, league level, coach/scout/analyst type | V1 | P0 |
| FR-SRCH-3 | Search | Filter by club affiliation and certification | V1 | P1 |
| FR-SRCH-4 | Search | Post search | V1.1 | P2 |
| FR-SRCH-5 | Search | Saved searches, alerts | V2 | P3 |
| FR-I18N-1 | I18N | Bilingual EN/AR UI: labels, nav, forms, validation/error messages, enum display values | V1 | P0 |
| FR-I18N-2 | I18N | RTL layout mirroring for Arabic | V1 | P0 |
| FR-I18N-3 | I18N | Bilingual reference-table names (`name_en`/`name_ar`) on countries/cities/leagues/clubs | V1 | P0 |
| FR-MOD-1 | Moderation | Report a post, comment, or user | V1 | P1 |
| FR-MOD-2 | Moderation | Admin report queue with resolve/dismiss | V1 | P1 |
| FR-MOD-3 | Moderation | Suspend / ban a user | V1 | P1 |
| FR-MOD-4 | Moderation | Admin removal of any post or comment | V1 | P1 |
| FR-MOD-5 | Moderation | Admin dashboard counters | V1 | P2 |
| FR-MOD-6 | Moderation | Automated content classification | V2 | P3 |

Priority key: **P0** = launch blocker; **P1** = launch expected, degrades product if missing; **P2** = valuable, first to be cut under schedule pressure; **P3** = out of the v1 window entirely.

---

# 9. Detailed Feature Specifications

## 9.1 Authentication & Account Lifecycle

### Description
Email-and-password authentication with verification, JWT access tokens, rotating refresh tokens, and password recovery. Registration is two-step: universal account fields, then role-specific fields.

### Business Value
Authentication is the gate to everything. It also produces the structured role data the entire product depends on — the registration form is not a formality, it is the primary data-collection event. Getting the second step right is worth more than any other single screen.

### Functional Requirements

**FR-AUTH-1 — Registration, step 1.** Collect `email`, `password`, `full_name`, `role`, `date_of_birth`, `country_id`, `city_id`. Create the `users` row with `status = PENDING_VERIFICATION`. Send verification email.

`date_of_birth` is **required**, not optional — promoted from the original schema, where it was collected but only conditionally validated. A role-aware minimum-age gate (below) cannot be enforced without knowing the age at the point of registration, so this is a correction, not a new field: `role_at_club`-style time-varying facts were already collected on other tables; a person's age just happens to be derived from a value that must exist before the account is created.

**Minimum age is role-aware, not a flat number** (Appendix D, Q-1): `role = PLAYER` → age ≥ 12; every other role → age ≥ 18. Enforced server-side in the same request that creates the `users` row — never client-side only. Registration is rejected with a field-level error if the computed age is below the role's minimum.

**FR-AUTH-2 — Registration, step 2.** Immediately after step 1, present the role-specific form and create the corresponding extension row in the same transaction boundary as its own request. The user may skip optional fields but **cannot skip the step entirely** — required role fields (e.g. `primary_position` for a player) must be provided. A `users` row without its extension row is an invalid state; the API rejects all authenticated actions other than completing the profile until the extension row exists.

**FR-AUTH-3 — Email verification.** Single-use token, 24-hour expiry, stored hashed. On success set `email_verified_at` and `status = ACTIVE`. Unverified users may log in and browse, but **cannot post, comment, message, or follow**. This is the cheapest effective spam control available.

**FR-AUTH-4 — Login.** Returns access JWT (15 min, in memory) and refresh JWT (30 days, `httpOnly` `Secure` `SameSite=Strict` cookie). Access token payload: `sub`, `role`, `status`, `iat`, `exp`. Nothing else — payloads are readable by anyone holding the token.

**FR-AUTH-5 — Refresh rotation.** Each refresh issues a new refresh token and invalidates the old one. Refresh tokens are stored **hashed** in `refresh_tokens` with `user_id`, `expires_at`, `revoked_at`, `user_agent`. Reuse of an already-rotated token revokes the entire family for that user and forces re-login — the standard detection signal for a stolen token.

**FR-AUTH-6 — Password reset.** Request endpoint always returns `200` regardless of whether the email exists (no account enumeration). Token is single-use, 1-hour expiry, stored hashed. Successful reset revokes all refresh tokens for that user.

**FR-AUTH-7 — Logout.** Revokes the presented refresh token and clears the cookie. Access tokens are not revoked — they expire in 15 minutes, and maintaining a denylist is not worth the infrastructure at this scale. This is a conscious, bounded trade-off.

**FR-AUTH-8 — Rate limiting.** Per Section 20.4.

**FR-AUTH-9 [V1.1] — Google OAuth.** Deferred, not abandoned. It reduces signup friction meaningfully, but it introduces account-linking edge cases (same email via both methods), a second identity provider to reason about, and it does not solve step 2 — the role data still has to be collected. It is the second item in the v1.1 queue after Arabic RTL.

### Validation Rules

| Field | Rule |
| --- | --- |
| `email` | RFC-compliant, ≤255 chars, lowercased and trimmed before storage, unique (citext or lowercase-normalised unique index) |
| `password` | 8–72 chars, ≥1 letter and ≥1 number, checked against a small list of common passwords. 72 is bcrypt's hard input limit — enforce it explicitly rather than letting bcrypt truncate silently |
| `full_name` | 2–100 chars, letters/spaces/hyphens/apostrophes, Unicode-aware (Arabic names must pass) |
| `role` | Must be one of the six professional enum values. `ADMIN` is never assignable via registration |
| `country_id` / `city_id` | Must exist; city must belong to the country |
| `date_of_birth` | Required. Role-aware minimum: `PLAYER` ≥ 12; all other roles ≥ 18. Computed server-side from the submitted date, not trusted from a client-supplied age |

### Edge Cases

| Case | Handling |
| --- | --- |
| Registering an existing email | Generic "if this email is available you will receive a message" response; no enumeration |
| User abandons after step 1 | Account exists in `PENDING_PROFILE`; on next login they are routed straight back to step 2 and blocked from the app until it is complete |
| Verification link clicked twice | First succeeds; second returns "already verified" (200, not an error) |
| Expired verification token | Offer resend, rate-limited to 3 per hour per account |
| Password reset requested for an unverified account | Allowed; a successful reset also verifies the email, since possession of the inbox is proven |
| Concurrent registrations, same email | Unique index at the database level is the source of truth. Never rely on a read-then-write check |
| Refresh token used from a new device | Permitted in v1. Session-per-device management is v2 |
| Suspended user attempts login | `403` with a clear reason and, if timed, the expiry date |
| Submitted `date_of_birth` fails the role's minimum age | `400 UNDERAGE_REGISTRATION`, no account created. No allowance for "close enough" — this is a hard gate, not an advisory |

### API Considerations

```
POST   /auth/register                 → 201 { userId, nextStep }
POST   /auth/register/profile         → 201 { profile }
POST   /auth/verify-email             → 200
POST   /auth/resend-verification      → 200
POST   /auth/login                    → 200 { accessToken, user } + refresh cookie
POST   /auth/refresh                  → 200 { accessToken }
POST   /auth/logout                   → 204
POST   /auth/forgot-password          → 200 (always)
POST   /auth/reset-password           → 200
GET    /auth/me                       → 200 { user, profile }
```

Implementation notes: NestJS `@nestjs/passport` with a `JwtStrategy` and a `LocalStrategy`; a global `JwtAuthGuard` with an `@Public()` decorator for opt-out — default-secure is the correct default. All DTOs validated with `class-validator` and a global `ValidationPipe` configured with `whitelist: true` and `forbidNonWhitelisted: true`, so undeclared properties are stripped rather than silently trusted.

### Security Considerations
bcrypt cost factor 12. Never log tokens or password fields. Verification and reset tokens stored as SHA-256 hashes so a database read does not yield usable tokens. Constant-time comparison on token checks. Refresh cookie is `httpOnly` — access tokens never touch `localStorage`, which is XSS-readable.

### Future Enhancements
Google OAuth **[V1.1]** · session/device management **[V2]** · 2FA for admin accounts **[V2]** · phone verification for Egypt-market trust **[V2]**.

---

## 9.2 User Profiles

### Description
The role-typed professional profile: shared identity fields plus a role-specific block, plus certifications and club affiliation history.

### Business Value
The profile *is* the product. Feed and messaging exist to drive traffic to profiles and conversations between them. Profile completeness is the leading indicator of every downstream metric.

### Functional Requirements

**FR-PROF-1 — View.** `GET /users/:id` returns common fields, the role extension, certifications, affiliations, counts (followers, following, posts), and the viewer's relationship to the subject (`isFollowing`, `isSelf`). Profiles are public to any authenticated user. Logged-out visibility is **[V1.1]**, gated on the SEO work.

**FR-PROF-2 — Edit.** Users edit their own common and role-specific fields. `role` and `email` are immutable in v1.

**FR-PROF-3 — Avatar.** Upload to R2 via a presigned URL. Client-side resize to max 800×800 before upload; server validates content type by magic bytes, not by file extension or client-supplied MIME.

**FR-PROF-4 — Certifications.** Add, edit, delete rows in `certifications`: `title`, `issuing_organization`, `issue_date`, `expiry_date` (nullable), `credential_url` (nullable), `is_verified` (admin-only, always `false` in v1).

**FR-PROF-5 — Affiliations.** Add, edit, delete rows in `club_affiliations`: `club_id`, `role_at_club`, `start_date`, `end_date` (nullable = current), `is_current` derived from `end_date IS NULL`. Current club is a **query**, not a column.

**FR-PROF-6 — Completeness.** A percentage computed from a weighted checklist (avatar 15, headline 10, bio 15, role fields 30, ≥1 affiliation 15, ≥1 certification 15). Displayed on the user's own profile with the single highest-value missing item called out. Do not show it to other viewers — it reads as a public judgement of the person.

**FR-PROF-8 — Anonymous profile-view count.** The profile owner sees an aggregate count of unique viewers over a rolling window (e.g., "12 views this week"). Viewer identity is **never** exposed — not in the notification centre, not on the profile, not anywhere in v1 (Appendix D, Q-5; supersedes the original `PROFILE_VIEWED` notification design). This is a redesign, not an opt-out: the original PRD generated a per-view notification naming the viewer; that mechanism is removed entirely rather than made toggleable, because a default-on identity-revealing feature with a buried opt-out still leaks identity to most users by default. Not shown to other viewers — same reasoning as completeness.

*Mechanics:* one row inserted into `profile_views` per unique `(viewer, viewed_user)` pair per rolling 24h — a viewer refreshing the page ten times counts once. Self-views are excluded before any insert is attempted (same pattern as self-like/self-comment being permitted but self-notification being suppressed). The weekly count is computed live (`COUNT(DISTINCT viewer_id) WHERE viewed_user_id = X AND viewed_at > now() - 7d`) rather than cached — this is an owner-only, low-frequency read, not a hot path like `likes_count` on the feed, so it does not warrant a trigger-maintained counter (Appendix E's caching rule: cache what is read-heavy, not speculatively).

### Validation Rules

| Field | Rule |
| --- | --- |
| `headline` | ≤120 chars |
| `bio` | ≤1000 chars |
| `height_cm` | 120–230 |
| `weight_kg` | 30–150 |
| `portfolio_link` | Valid `http(s)` URL, ≤500 chars, rendered with `rel="nofollow noopener"` |
| `primary_position` | Enum; `secondary_position` must differ from primary |
| Affiliation dates | `start_date` ≤ today; `end_date` > `start_date` when present |
| Certification dates | `expiry_date` > `issue_date` when present |
| Avatar | JPEG/PNG/WebP only, ≤5 MB pre-resize |

### Edge Cases

| Case | Handling |
| --- | --- |
| Two affiliations both open-ended | Permitted — dual roles genuinely exist (youth coach at one club, analyst at another). The UI labels the most recent as primary rather than blocking the data |
| Overlapping affiliation dates | Permitted with an inline advisory. The real world overlaps; the schema should not lie about it to satisfy a validation rule |
| Club not in the reference list | User submits a club-creation request; it enters an admin queue. **Never** allow free-text club names — that reintroduces the exact string-duplication anomaly the schema was designed to eliminate |
| Viewing a suspended user's profile | `404` for regular users; visible to admins |
| Avatar upload succeeds, DB write fails | Orphan object in R2. Accepted; a weekly cleanup job reconciles. The reverse ordering (DB first) would produce broken images, which is worse |
| Player enters an implausible height | Hard bounds rejected; values inside the bounds accepted without comment |

### API Considerations

```
GET    /users/:id
PATCH  /users/me
PATCH  /users/me/profile
POST   /users/me/avatar/presign
GET    /users/me/certifications
POST   /users/me/certifications
PATCH  /users/me/certifications/:id
DELETE /users/me/certifications/:id
GET    /users/:id/affiliations
POST   /users/me/affiliations
PATCH  /users/me/affiliations/:id
DELETE /users/me/affiliations/:id
```

Hydrate the correct extension table by switching on `user.role` inside a `ProfileService`, so controllers stay role-agnostic and the six role paths do not spread across the codebase. This is the single highest-value place to avoid duplicated code in the entire backend.

`profileViewsCount` (rolling 7-day) is returned in the same `GET /users/:id` response, populated only when `isSelf` is true — no new endpoint, same pattern as the completeness percentage.

### Security Considerations
Ownership checked server-side on every mutation — never trust an ID in the request body. Presigned upload URLs are short-lived (5 min), scoped to one key, and content-length-limited. Sanitise `bio` and `headline` on output; render as text, never as HTML.

### Future Enhancements
Cover images **[V1.1]** · public unauthenticated profiles + SEO **[V1.1]** · verified credentials **[V2]** · endorsements **[V2]** · multi-role profiles **[V2]** · profile view analytics **[V2]**.

---

## 9.3 Clubs

### Description
Clubs are first-class entities, independent of the accounts that administer them.

### Business Value
Club presence is disproportionate social proof. It also anchors the affiliation graph — the data that makes Horizon 3 possible.

### Functional Requirements
**FR-CLUB-1.** `clubs` holds `name_en`, `name_ar`, `short_name_en`, `short_name_ar`, `logo_url`, `founded_year`, `league_id`, `country_id`, `city_id`, `website`, `description`, `is_verified` — bilingual name columns per Section 9.12. Seeded with Egyptian Premier League + Second Division and Saudi Pro League + Saudi First Division clubs before launch (Appendix D, Q-3). GTM targeting stays Egypt-first (Section 5.1); the Saudi seed exists so the platform is not scrambling to add it later if Saudi interest appears organically.
**FR-CLUB-2.** A club admin edits their club's page and posts as the club.
**FR-CLUB-3.** The club page lists current affiliated members grouped by role, derived from `club_affiliations`.
**FR-CLUB-4 [V2].** Multiple admins per club, with an ownership-transfer flow.

### Edge Cases

| Case | Handling |
| --- | --- |
| Club admin leaves the club | Club row, page, posts, and affiliation history all persist. The admin's `club_admin_profiles.club_id` is cleared and the account reverts to a restricted state pending re-assignment. **This is the whole reason clubs are separate entities.** |
| Two people claim the same club | Admin adjudicates manually. v1 has one club admin per club, enforced by a unique index on `club_admin_profiles.club_id` |
| Duplicate clubs created | Prevented by admin-gated club creation plus a unique index on `(name_en, country_id)` |
| A club is dissolved | `status = INACTIVE`. Never hard-delete — affiliation history depends on it |

### Security Considerations
Every club mutation verifies that `club_admin_profiles.club_id` for the caller matches the target club. This is the most likely place in the product for a horizontal privilege escalation bug; it deserves a dedicated guard and a test, not an inline `if`.

---

## 9.4 Posts

### Description
Text posts with up to four images, authored by any user or by a club through its admin.

### Business Value
Posts are the return-visit engine. Without ambient content, the platform is a directory people visit twice a year.

### Functional Requirements
**FR-POST-1.** Create with `content` (1–3000 chars). **FR-POST-2.** Attach 0–4 images. **FR-POST-3.** Edit within any window, flagged `edited_at`. **FR-POST-4.** Soft delete (`deleted_at`) — comment threads and notifications reference posts, and hard deletes shred referential meaning. **FR-POST-5.** Detail view with paginated comments. **FR-POST-6.** Copy link.

### Schema note — required addition
Multiple images per post requires a `post_images` table (`id`, `post_id`, `url`, `width`, `height`, `position`, `created_at`) with a unique index on `(post_id, position)`. The originally documented schema listed `posts` without it; storing image URLs as a delimited string in a single column would be a 1NF violation of exactly the kind already corrected for `former_clubs`. **This is a required v1 migration.**

A `post_type` enum (`STANDARD` only in v1; `OPPORTUNITY`, `ANNOUNCEMENT` later) is included now with a default. Adding a discriminator to a large table later is a far more disruptive migration than carrying an unused one.

### Validation Rules
`content` 1–3000 chars after trim, not whitespace-only; at least content or one image required; images JPEG/PNG/WebP, ≤5 MB each, ≤4 per post; URLs in content are linkified at render time, never stored as HTML.

### Edge Cases

| Case | Handling |
| --- | --- |
| Author deleted/suspended | Posts hidden from feed but retained; comments by others survive with a "content unavailable" parent |
| Editing a post that already has comments | Allowed; `edited_at` shown. v1 keeps no edit history — accepted trade-off |
| Image upload partially fails | Post creation is transactional against successfully uploaded images only; failed slots are dropped with a client warning rather than failing the whole post |
| Post deleted while another user is commenting | Comment write returns `410 Gone` with a clear message |
| Duplicate submission (double-tap) | Client-generated idempotency key on create, deduplicated for 60 seconds |

### API Considerations

```
POST   /posts
GET    /posts/:id
PATCH  /posts/:id
DELETE /posts/:id
POST   /posts/images/presign
GET    /users/:id/posts?cursor=
```

Counter columns `likes_count` and `comments_count` are maintained on `posts` by database triggers. This is a **deliberate, documented 3NF exception**: the feed reads these on every row and a `COUNT(*)` subquery per post is the single most predictable performance failure in a social product. Triggers, not application code, because triggers cannot be bypassed by a second write path.

### Security Considerations
Ownership enforced on edit/delete. Magic-byte validation on images. Strip EXIF on upload — geolocation in a photo is a real privacy leak, particularly for youth players. Serve images from an R2 public bucket behind Cloudflare's CDN with immutable cache headers.

### Future Enhancements
Repost/quote **[V2]** · mentions **[V2]** · hashtags **[V2]** · polls **[V2]** · video **[V2, cost-gated]** · opportunity posts **[V2]**.

---

## 9.5 Feed

### Description
A globally shared, reverse-chronological feed of all non-deleted posts, filterable by author role, with cursor pagination.

### Business Value
The feed is the default screen. It determines whether the platform feels alive.

### Functional Requirements
**FR-FEED-1.** `GET /feed?cursor=&limit=20`, ordered by `created_at DESC, id DESC`. **FR-FEED-2.** `?role=COACH` filters by author role. **FR-FEED-3.** A "suggested professionals" module inserted after the fifth post: users in the viewer's city, in complementary roles, not already followed, ordered by profile completeness. **FR-FEED-4 [V1.1].** Following-only tab — the `follows` table exists in v1 specifically so this is a query change, not a data-collection problem. **FR-FEED-5 [V2].** Ranked feed.

### Why chronological in v1
Ranking requires an engagement signal that a launch-stage platform does not have. A ranking model trained on fifty posts produces noise, and it hides the newest content — which at low volume is the only content there is. Chronological is not a placeholder for ranking; at this stage it is the *correct* algorithm. Section 18 covers the transition criteria.

### Pagination — keyset, not offset
`OFFSET` degrades linearly and, worse, silently skips or repeats rows when new posts arrive mid-scroll. Keyset pagination on `(created_at, id)` is stable under concurrent inserts and holds constant cost at any depth. Cursor = base64 of `created_at|id`.

### Edge Cases

| Case | Handling |
| --- | --- |
| Empty feed at launch | Seed with founder + contact content before public launch. An empty first screen is an unrecoverable first impression |
| Post deleted mid-scroll | Filtered server-side by `deleted_at IS NULL`; client tolerates short pages |
| New posts arrive while scrolling | "N new posts" pill; never auto-inject and shift scroll position |
| Role filter yields nothing | Empty state that suggests broadening the filter, not a blank screen |
| Very long post | Clamp to ~6 lines with "see more" |

### API Considerations
Required index: `posts (created_at DESC, id DESC) WHERE deleted_at IS NULL` — a partial index, since the feed never reads deleted rows. For the role filter, join `users` and rely on `users(role)`; if the plan degrades, denormalise `author_role` onto `posts`. Do not do this pre-emptively — measure first.

Feed responses must be composed to avoid N+1: one query for the page of posts, then batched loads for authors, images, and the viewer's like/save state keyed by post id. With Prisma this means `include` plus a single `findMany` on `post_likes` for the page's ids — not a per-post lookup.

### Future Enhancements
Following feed **[V1.1]** · trending **[V2]** · ranked feed **[V2]** · fan-out on write **[V2, only if reads become the bottleneck]**.

---

## 9.6 Engagement — Likes, Comments, Saves

### Description
Lightweight interaction primitives: likes, single-level comment threads, and private saves.

### Business Value
Likes are the cheapest possible feedback loop and the primary driver of notification volume, which is the primary driver of return visits. Comments are where professional credibility is actually demonstrated.

### Functional Requirements
**FR-ENG-1.** Like/unlike; `post_likes(user_id, post_id)` with a **composite primary key** — the key itself makes double-liking impossible, so no application-level guard is needed. **FR-ENG-2.** Comment, 1–1000 chars. **FR-ENG-3.** One level of replies via `parent_comment_id`. **FR-ENG-4.** Edit/delete own comment; post authors may delete comments on their own posts. **FR-ENG-5.** Save/unsave; `saved_posts(user_id, post_id)` composite PK; private to the user.

### Why one level of nesting
Unbounded nesting requires recursive CTEs or materialised paths, produces unreadable mobile layouts, and pushes the ordering problem into the client. One level covers the overwhelming majority of real conversation. Deeper replies attach to the top-level thread and address the person by name — the same solution Instagram uses.

### Edge Cases

| Case | Handling |
| --- | --- |
| Like arrives twice (double-tap / retry) | Composite PK plus `ON CONFLICT DO NOTHING` — idempotent by construction |
| Optimistic UI, request fails | Roll back the client count and surface a toast |
| Parent comment deleted with replies attached | Soft-delete; render as "comment deleted" so the replies retain context |
| Comment on a deleted post | `410 Gone` |
| Self-like / self-comment | Permitted; suppressed from notifications |
| Counter drift | Nightly reconciliation job recomputes counters from source tables. Triggers make drift unlikely, not impossible |

### API Considerations

```
POST   /posts/:id/like      DELETE /posts/:id/like
POST   /posts/:id/save      DELETE /posts/:id/save
GET    /posts/:id/comments?cursor=
POST   /posts/:id/comments
PATCH  /comments/:id        DELETE /comments/:id
GET    /users/me/saved
```

Indexes: `post_likes(post_id)`, `comments(post_id, created_at)`, `comments(parent_comment_id)`, `saved_posts(user_id, created_at DESC)`.

### Security Considerations
Rate-limit likes (60/min) to blunt trivial engagement farming. Ownership enforced on comment mutation. Comment bodies escaped on render.

### Future Enhancements
Comment likes **[V2]** · reactions beyond like **[V2]** · save collections **[V2]**.

---

## 9.7 Follow System

### Description
An asymmetric follow graph — no approval, no mutual-connection request.

### Business Value
Follows capture intent, produce a high-conversion notification, and build the graph that v1.1's following feed and v2's ranking both depend on. Collecting the graph early is worth more than using it early.

### Functional Requirements
**FR-FOL-1.** Follow/unfollow; `follows(follower_id, following_id)` composite PK; self-follow rejected by a `CHECK` constraint at the database level. **FR-FOL-2.** Paginated follower/following lists with cached counts on `users`. **FR-FOL-3.** Follow generates a notification.

### Why follow, not connect
LinkedIn's mutual-connection model imposes an approval step that suppresses graph formation at launch, when the graph is at its most fragile. Asymmetric following lets a player follow a scout without permission, which is precisely the low-friction interaction the product needs. Messaging is deliberately **not** gated on following — gating it would kill the cold-outreach loop that Section 4 identifies as the core value.

### Edge Cases

| Case | Handling |
| --- | --- |
| Rapid follow/unfollow toggling | Idempotent endpoints; notification generated only on the first follow within 24h |
| Following a user who then gets suspended | Row retained; hidden from lists; counts recalculated |
| Follower count as a vanity metric | Accepted risk. Do not display counts prominently until the base is dense enough that low numbers are not discouraging |

### Future Enhancements
Following feed **[V1.1]** · mutual-follow indicator **[V2]** · block/mute **[V1.1 — see risk R-7]**.

---

## 9.8 Messaging

### Description
One-to-one real-time messaging over Socket.IO, backed by REST as the source of truth, with Redis pub/sub for horizontal scalability.

### Business Value
Messaging is where discovery becomes value. Metric BG-2 (cold conversations) is measured entirely here. It is also the single highest-risk engineering item in the plan, which is why the roadmap gives it three undivided weeks in the middle of the schedule rather than at the end.

### Functional Requirements
**FR-MSG-1.** `POST /conversations` with `participantId` returns the existing conversation if one exists, else creates it. Idempotent by construction. **FR-MSG-2.** Send text, 1–2000 chars. **FR-MSG-3.** Conversation list ordered by `last_message_at DESC` with last-message preview and unread count. **FR-MSG-4.** Read receipts via `read_at`. **FR-MSG-5.** Real-time delivery via Socket.IO. **FR-MSG-6.** Typing indicators. **FR-MSG-7.** Online presence and last-seen. **FR-MSG-8.** Delivery states: sent → delivered → read.

### The governing architectural principle

**The socket is a transport for change notification. REST remains the source of truth.**

Every message write goes through `MessagesService.send()`, which persists to Postgres and *then* emits. The socket never owns state. This single rule is what prevents the two failure modes that sink most first websocket implementations: messages that exist on one client and nowhere else, and a divergent write path that bypasses validation. It also means a socket failure degrades the product rather than breaking it — the REST endpoints still work.

### Socket architecture

| Concern | Decision |
| --- | --- |
| Library | `@nestjs/websockets` + `@nestjs/platform-socket.io` |
| Scaling | `@socket.io/redis-adapter` **from day one**, even on a single instance. Retrofitting the adapter after you have live sockets is far worse than carrying it early, and it costs one line of bootstrap config |
| Rooms | One room per user: `user:{userId}`. A user joins their own room on connect. Message and notification events are emitted to both participants' user rooms |
| Why user rooms, not conversation rooms | A user room also carries notifications, and it means a user receives messages for conversations they do not currently have open — which is exactly what an unread badge requires. Conversation rooms would need join/leave choreography on every navigation for no benefit |
| Auth | JWT passed in the handshake `auth.token`, validated by a `WsJwtGuard` in `handleConnection`. Invalid or expired → immediate disconnect with a typed error |
| Token expiry mid-session | Access tokens live 15 minutes; sockets live longer. On `TOKEN_EXPIRED` the client refreshes over HTTP and reconnects the socket with the new token. Do **not** extend token lifetime to paper over this |
| Namespace | Single default namespace. Multiple namespaces solve an organisational problem you do not have |

### Event contract

| Direction | Event | Payload |
| --- | --- | --- |
| C→S | `message:send` | `{ conversationId, content, clientTempId }` |
| C→S | `message:read` | `{ conversationId, lastMessageId }` |
| C→S | `typing:start` / `typing:stop` | `{ conversationId }` |
| S→C | `message:new` | full message object + `clientTempId` echo |
| S→C | `message:delivered` | `{ messageId, deliveredAt }` |
| S→C | `message:read` | `{ conversationId, lastMessageId, readAt }` |
| S→C | `typing` | `{ conversationId, userId, isTyping }` |
| S→C | `presence:update` | `{ userId, isOnline, lastSeenAt }` |
| S→C | `notification:new` | notification object |
| S→C | `error` | `{ code, message }` |

`notification:new` rides the same socket. Building a second delivery mechanism for notifications when a user room already exists would be pure duplication — see Section 9.9.

### Ordering, reconnection, and the gap problem

This is where websocket implementations actually fail, so it is specified explicitly:

1. **Ordering is server-assigned.** The client sorts by the database `id`, never by arrival order or client timestamp. Out-of-order arrival is normal and must not produce out-of-order display.
2. **Optimistic send.** The client renders the message immediately in a `pending` state keyed by `clientTempId`, then reconciles when `message:new` echoes that id back. If no echo arrives within 10 seconds, mark it failed and offer retry.
3. **Reconnect gap-fill is mandatory.** On every reconnect the client calls `GET /conversations/:id/messages?after={lastKnownId}` and merges. Socket.IO's built-in buffering does **not** survive a real disconnect, and assuming it does is the most common source of silently lost messages.
4. **Backoff.** Socket.IO's exponential reconnection, capped at 30 seconds.
5. **Degraded fallback.** If the socket fails to connect after 5 attempts, the client falls back to a 15-second poll on the same `after=` endpoint and shows a subtle "reconnecting" indicator. This is nearly free — the endpoint already exists for gap-fill — and it means corporate firewalls and hostile mobile networks degrade instead of breaking.

### Presence and typing (Redis-backed)

| State | Storage | Mechanism |
| --- | --- | --- |
| Online | Redis `presence:{userId}` with 45 s TTL | Refreshed by a 30 s client heartbeat. Key exists = online. TTL means a crashed client self-heals |
| Last seen | Postgres `users.last_seen_at` | Written on disconnect and periodically. Postgres because it must survive a Redis flush |
| Typing | Ephemeral, not persisted | Emitted to the other participant; client auto-clears after 5 s without a refresh. Never store typing state |

**Multi-tab / multi-device:** a user may hold several sockets. Presence uses a Redis counter of live connections per user, not a boolean — otherwise closing one tab marks a user offline while they are still active in another.

### Data model
`conversations`: `id`, `participant_a_id`, `participant_b_id`, `last_message_at`, `created_at`. Enforce `participant_a_id < participant_b_id` with a `CHECK` plus a unique index on the pair — duplicate conversations become structurally impossible rather than a race the application has to lose gracefully. `last_message_at` is a documented denormalisation maintained by trigger.

`messages`: `id`, `conversation_id`, `sender_id`, `content`, `delivered_at`, `read_at`, `created_at`, `deleted_at`. Index `(conversation_id, id DESC)`.

`delivered_at` is new relative to the polling design — it is what makes a distinct delivered state meaningful.

### Edge Cases

| Case | Handling |
| --- | --- |
| Messaging yourself | Rejected, 400 |
| Message to a suspended user | Rejected; existing thread becomes read-only |
| Both participants send simultaneously | Server-assigned `id` is the sole ordering authority |
| Socket connected but the send fails server-side | Typed `error` event with the `clientTempId`; client marks that message failed, never silently drops it |
| Client sends over the socket while disconnected | Queue locally, flush on reconnect **after** gap-fill completes, so ordering stays correct |
| Duplicate send on reconnect (client retried, server had already persisted) | `clientTempId` deduplicated server-side for 5 minutes |
| User online on phone and laptop | Events emitted to the user room reach all sockets; read state is per-user, not per-device |
| Redis unavailable | Sockets still work on a single instance; presence and typing degrade off; messages are unaffected because they live in Postgres. **The socket layer must not hard-depend on Redis for message delivery** |
| Very long conversation | Keyset pagination backwards from newest |
| Unread count drift | Computed from `read_at`, cached in Redis with a 60 s TTL, invalidated on read |
| Spam / harassment | Report the user. Block is **[V1.1]**, still the highest-priority item in that queue |

### API Considerations

```
GET    /conversations
POST   /conversations
GET    /conversations/:id/messages?before=&after=
POST   /conversations/:id/messages     # REST fallback; same service method
POST   /conversations/:id/read
```

Every conversation endpoint **and every socket event handler** must verify the caller is one of the two participants. This is the most sensitive authorisation check in the product, and the socket path is the one people forget — a `WsParticipantGuard` applied to the gateway, not an inline check per handler.

### Security Considerations
Handshake JWT validation, no exceptions. Rate limit socket events server-side (`message:send` 30/min, `typing:*` 10/min) — throttling only the HTTP routes leaves the socket wide open, which is a very common oversight. CORS configured on the Socket.IO server explicitly, never `*`. Cap payload size at 64 KB. Never trust `conversationId` from the client without a participation check.

### Future Enhancements
Image attachments **[V1.1]** · group conversations **[V2]** · message search **[V2]** · voice notes **[V2]**.

---

## 9.9 Notifications

### Description
In-app notification centre covering the five v1 event types.

### Business Value
Notifications are the primary re-engagement mechanism available without email or push infrastructure. For Ahmed (Persona 1), watching his profile-view count climb — even without knowing who's behind it (Section 9.2, FR-PROF-8) — may be the single most motivating signal on the platform.

### Functional Requirements
**FR-NOTIF-1.** Generate on: post liked, post commented, comment replied to, new follower, new message. **Profile views are deliberately excluded** — redesigned as an anonymous aggregate count rather than a per-view, identity-revealing notification (Appendix D, Q-5). **FR-NOTIF-2.** Paginated centre plus a live unread badge pushed over the existing socket (`notification:new` to the recipient's `user:{id}` room), with a 60 s poll as fallback when the socket is down. Notifications reuse the messaging socket rather than adding a second delivery mechanism — the user room already exists and is already authenticated. **FR-NOTIF-3.** Mark one / mark all read.

### Data model
`notifications`: `id`, `recipient_id`, `actor_id`, `type`, `entity_type`, `entity_id`, `is_read`, `created_at`.

`entity_id` carries **no enforced foreign key**. This is a deliberate, documented exception: it is polymorphic (pointing at posts, comments, users, or conversations depending on `type`), and notifications are ephemeral — a 90-day retention window means a dangling reference is a rendering concern, not a corruption. The cost of the alternative (four nullable typed FK columns, or a per-type notification table) exceeds the benefit at this scale. The application resolves `entity_type` + `entity_id` at read time and renders a graceful fallback when the target is gone.

### Edge Cases

| Case | Handling |
| --- | --- |
| Self-action | Never notify yourself |
| Target content deleted | Notification renders "this post is no longer available"; not retroactively deleted |
| Notification storm from one actor | v1 accepts it; **[V1.1]** aggregates ("Ahmed and 4 others liked your post") via a grouping key |
| Unread badge stale | Acceptable within the 60 s poll window |
| Table growth | Delete read notifications older than 90 days on a nightly job |

### Future Enhancements
Aggregation **[V1.1]** · preferences per type **[V1.1]** · email digest **[V2]** · web push **[V2]**.

---

## 9.10 Search, Filtering & Moderation

### Search — Description
Keyword search over name and headline, combined with structured filters over role-specific fields. This is the feature that makes the structured profile investment pay off.

### Functional Requirements
**FR-SRCH-1.** Keyword match on `full_name` and `headline`. **FR-SRCH-2.** Filters: role, country, city, position, preferred foot, league level, coach type, scout type, analyst type, age range. **FR-SRCH-3.** Filter by current club and by certification presence.

### Implementation approach
Postgres only. No Elasticsearch. Use `pg_trgm` with a GIN index on `full_name` for fuzzy matching that tolerates Arabic-to-Latin transliteration variance ("Mohamed" / "Mohammed" / "Muhammad") — a `LIKE` prefix match fails this common case badly, and full-text search's stemming does not help with proper nouns. Structured filters are plain `WHERE` clauses against indexed columns on the extension tables, joined from `users`.

Elasticsearch is a second datastore to run, sync, and pay for, solving a relevance problem that does not exist below roughly 100k profiles. Revisit when result quality — not query latency — becomes the complaint.

### Search edge cases

| Case | Handling |
| --- | --- |
| Empty query with filters only | Valid — browse mode, ordered by profile completeness then recency |
| No results | Suggest relaxing the most restrictive filter, by name |
| Arabic script query | Trigram index handles it; ensure the database collation and Prisma client are UTF-8 clean end to end |
| Filter combination invalid for role (e.g. `preferred_foot` with `role=SCOUT`) | Role-specific filters are only offered once a role is selected; API rejects mismatches with a clear message |
| Result ordering with no ranking signal | Profile completeness DESC, then `created_at` DESC. Completeness-first quietly rewards the behaviour the product wants |

### Moderation — Functional Requirements
**FR-MOD-1.** Report a post, comment, or user with a reason enum and optional note; one open report per reporter per target. **FR-MOD-2.** Admin queue with resolve/dismiss and an audit trail. **FR-MOD-3.** Suspend (timed) or ban (permanent). **FR-MOD-4.** Admin removal of any post or comment, recorded with the acting admin's id. **FR-MOD-5.** Dashboard counters: users by role, posts, reports open/resolved, signups over time.

### Moderation edge cases

| Case | Handling |
| --- | --- |
| Retaliatory mass reporting | Rate-limit to 10 reports/day/user; the queue shows reporter history |
| Reporting an admin | Allowed; routed only to `SUPER_ADMIN` |
| Suspended user's content | Hidden platform-wide, retained in the database |
| Suspension expiry | Nightly job restores `ACTIVE`; user notified by email |
| Admin acting on their own content | Permitted but logged distinctly |
| No admin available | v1 has one admin (the founder). SLA is best-effort, stated honestly in the Terms rather than promised and missed |

### Content policy — what is actually actionable

The original specification defined the moderation *mechanism* (reports, queue, suspend, ban) without defining the *policy* it enforces. That gap is not cosmetic: a reporting system with no published standard is unenforceable in practice (the admin has no consistent basis to act), indefensible if challenged (why was this removed and that not?), and legally exposed where minors are involved. The tiers below are the v1 policy. They are deliberately short — a policy the sole admin cannot apply consistently at 2 a.m. is worse than a short one.

| Tier | Category | Examples | Default action |
| --- | --- | --- | --- |
| **T1 — Immediate ban, no warning** | Sexual content involving minors; grooming behaviour toward a minor; credible threats of violence; doxxing | Any sexualised approach to a user under 18; publishing another user's home address, ID, or phone without consent | Permanent ban, content removed, account preserved for evidence, escalate outside the platform where required by law |
| **T2 — Remove + suspend** | Harassment, hate speech (including on national, ethnic, religious or club-affiliation lines), impersonation of a real person or club, adult sexual content | Sustained abuse toward a player after a trial rejection; a fake "Al Ahly Official" account | Content removed; 7–30 day suspension; second offence escalates to ban |
| **T3 — Remove, warn** | Spam, mass unsolicited outreach, scams (fake agent/trial fees), off-topic commercial promotion | "Pay 5,000 EGP for a guaranteed trial" — the most predictable scam vector on this specific platform | Content removed, warning issued; third T3 in 90 days escalates to T2 |
| **T4 — No action** | Rudeness, disagreement, criticism of a club or a performance, low-quality content | A coach publicly disagreeing with a tactical analysis | None. Overreach here is its own failure mode |

**The scam category deserves specific attention.** A football networking platform in an emerging market is a near-perfect environment for trial-fee and fake-agent fraud, because the victims are exactly the users with the strongest incentive to believe (Persona 1). This is the abuse vector most likely to appear first, well before harassment. The registration Terms state plainly that Kooora Network never charges for trials and that no legitimate opportunity requires an upfront payment, and the empty-state and messaging surfaces repeat it where a first cold conversation begins.

**Minor-safety escalation rule.** Any report involving a user under 18 is prioritised above all other queue items regardless of tier, and is reviewed within 24 hours rather than the best-effort SLA below. This is the operational counterweight to the open-messaging decision recorded in R-19 (Section 29.4) — the accepted risk is accepted *with* this rule, not instead of it.

### Enforcement discipline
Every action records: the acting admin, the policy tier applied, and a one-line rationale, in `admin_actions`. This matters more than it appears: with one admin there is no external check on consistency, so the audit trail is the only mechanism that makes enforcement reviewable later — by a future moderator, a regulator, or the founder revisiting his own judgement. **Response SLA:** minor-involved reports within 24h; all other reports best-effort within 72h, stated honestly in the Terms rather than promised and missed. **Arabic-language moderation** is a genuine constraint worth naming: the founder reads both languages, so v1 is covered, but this does not scale past one person and is a hiring/tooling dependency before any meaningful growth — automated classification **[V2]** is English-first in most vendor offerings and will not solve Arabic or Egyptian dialect well.

### Security Considerations
`admin_profiles.admin_level` gates every admin route through a dedicated `RolesGuard`. All admin actions write to an append-only `admin_actions` audit table. Admin routes live under `/admin/*` and are excluded from the public API surface documentation.

### Future Enhancements
Post search **[V1.1]** · saved searches and alerts **[V2]** · automated classification **[V2]** · appeals workflow **[V2]** · published transparency counts **[V2]**.

---

## 9.11 Media Pipeline

### Description
Direct-to-R2 uploads via presigned URLs, bypassing the application server entirely.

### Business Value
Image upload is the most common heavy operation in the product. Routing binary data through a small Railway instance would make it the first thing to fall over — and would cost bandwidth twice.

### Functional Requirements
Client requests a presigned PUT URL from the API (which validates content type and declared size); client uploads directly to R2; client sends the resulting key to the API on post/profile save; API verifies the object exists before persisting the reference.

**Client-side pre-processing is mandatory:** resize to max 1600px on the long edge, re-encode to WebP with JPEG fallback, target ≤300 KB. On Egyptian mobile networks this is the difference between an upload that completes and one that is abandoned.

### Edge cases
Presigned URL expiry mid-upload → client requests a fresh URL and retries. Upload succeeds but the post is never created → orphan reconciled by a weekly job comparing R2 keys against database references. Content-type spoofing → server-side magic-byte check before the reference is persisted. EXIF geolocation → stripped during client-side re-encoding, and re-verified server-side.

### Future enhancements
Server-side thumbnail generation **[V1.1]** · Cloudflare Images transformation **[V2]** · video **[V2, explicitly cost-gated]**.

---

## 9.12 Internationalization & RTL

### Description
Full bilingual UI (English + Arabic) with right-to-left layout, pulled into v1 scope from its original V1.1 placement (Appendix D, Q-4). The founder's judgement: English-only UI blocks adoption in the target market enough to justify extending the timeline rather than deferring it.

### Business Value
The seed cohort is Egyptian and Saudi football professionals. A platform that only speaks their second language at launch undermines the trust advantage Section 2.3 identifies as the entire moat, before that moat is even established.

### Functional Requirements
**FR-I18N-1.** Every UI surface — labels, navigation, form fields, validation/error messages, enum display values (positions, foot, league level, coach/scout/analyst type) — is available in English and Arabic, with a persistent language switcher. **FR-I18N-2.** Layout mirrors correctly in RTL: navigation, forms, alignment, and icons where direction is meaningful. **FR-I18N-3.** User-generated content (bio, headline, posts, comments) is unaffected — already UTF-8, already supports Arabic, rendered with per-block direction detection (unchanged from the original design; this was never the gap).

### The three-tier translation model
Not everything that needs a language variant is the same *kind* of thing, and treating them identically over-engineers two of the three:

| What | Where it lives | Why |
| --- | --- | --- |
| UI chrome (buttons, labels, error messages) | Frontend translation JSON (`en.json` / `ar.json`) via `next-intl` | Fixed, developer-maintained string set. No database involvement, no schema impact. |
| Fixed enum display labels (position, foot, coach/scout/analyst type, league level) | Frontend mapping object, keyed by enum value → `{ en, ar }` | Same reasoning as the enum itself (Section 7.2): a small, developer-controlled set. A translation column on the database for these would apply the wide-nullable-column anti-pattern to strings instead of profile fields. |
| Reference-table proper nouns (country, city, league, club names) | Database columns: `name_en` / `name_ar` | These are genuinely **data** — an open, admin-managed set, not a fixed enum — and must be searchable in both scripts. |

### Schema impact
`countries`, `cities`, `leagues`, `clubs` each gain `name_en` / `name_ar` (and `clubs` also `short_name_en` / `short_name_ar`), replacing the single `name` column. Chosen over a generic polymorphic `translations(entity_type, entity_id, locale, field, value)` table for the same reason a wide nullable-column `users` table and a JSONB `profile_data` column were both rejected in Section 7.2: it trades type safety, indexability, and Prisma typing for a flexibility — arbitrary future languages — that isn't a stated v1 requirement. Two languages, four tables: explicit columns are cheaper to write, query, and index than a generic structure built for a requirement that doesn't exist yet. A third language is the trigger to revisit this, same trigger-based philosophy as Section 26.5.

Trigram search (Section 19) extends to both name columns on `clubs`, since a search for "Ahly" and a search for "الأهلي" must resolve to the same club:
```sql
CREATE INDEX idx_clubs_name_en_trgm ON clubs USING GIN (name_en gin_trgm_ops);
CREATE INDEX idx_clubs_name_ar_trgm ON clubs USING GIN (name_ar gin_trgm_ops);
```
`cities` search is lower priority — usually a bounded dropdown, not fuzzy free text. Index only if week 8/9 usage shows otherwise.

### Error messages stay backend-agnostic
The existing error envelope (Section 24.1) already separates a stable `code` (`VALIDATION_ERROR`) from a human-readable `message`. This means the backend does **not** need to become locale-aware: `message` is an English-only fallback/dev string, and the frontend always renders a client-side translation keyed by `code`. The rule this adds: no UI surface may render `error.message` directly, or Arabic users silently see English errors on every failed request. One architectural decision avoids a locale-aware backend entirely.

### Edge Cases

| Case | Handling |
| --- | --- |
| Mixed-direction content (an Arabic club name inside an English sentence, or vice versa) | Unicode bidi algorithm handles inline mixing; block-level direction follows the active UI locale, not the content's language |
| A club/city has no Arabic name yet (data-entry gap) | Fall back to `name_en` rather than rendering blank; flagged in the admin reference-data queue |
| Third-party components without native RTL support | Evaluated in Week 9; mirrored manually via CSS logical properties (`margin-inline-start`, not `margin-left`) where the library doesn't support it out of the box |

### Performance note
Ship only the active locale's translation bundle (code-split per locale), not both languages in one bundle — protects the 250 KB gzipped JS budget in Section 21.1.

### Future Enhancements
Additional languages (French, for MENA-wide expansion, Section 5.1) **[V2+, trigger-based]** · locale-aware date/number formatting **[V1.1]**.

---

# 10. User Stories

Format: *As a [role], I want [capability], so that [outcome].* Story IDs map to acceptance criteria in Section 11.

## 10.1 Authentication & Onboarding

| ID | Story | Priority |
| --- | --- | --- |
| US-01 | As a visitor, I want to register with my email and choose my football role, so that my account reflects what I actually do. | P0 |
| US-02 | As a new player, I want to enter my position, foot, and physical data during signup, so that scouts can find me by the criteria they filter on. | P0 |
| US-03 | As a new user, I want to verify my email, so that other users can trust my account is real. | P0 |
| US-04 | As a returning user, I want to stay logged in across sessions, so that I am not re-authenticating on every visit. | P0 |
| US-05 | As a user who forgot my password, I want to reset it by email, so that I do not lose my professional profile. | P0 |
| US-06 | As a user on a shared device, I want to log out completely, so that nobody else can access my account. | P0 |

## 10.2 Profiles

| ID | Story | Priority |
| --- | --- | --- |
| US-07 | As a coach, I want to list my licences with issuing bodies and dates, so that my qualifications are visible rather than claimed. | P1 |
| US-08 | As a player, I want to record every club I have played for with dates, so that my career reads as a history rather than a snapshot. | P1 |
| US-09 | As any user, I want to upload a professional photo, so that my profile looks credible. | P0 |
| US-10 | As a user, I want to see what is missing from my profile, so that I know how to make myself more discoverable. | P2 |
| US-11 | As an analyst, I want to link my portfolio, so that people can see actual work rather than a description of it. | P1 |
| US-12 | As a scout, I want to view a player's full profile in one screen, so that I can evaluate quickly without navigating. | P0 |

## 10.3 Clubs

| ID | Story | Priority |
| --- | --- | --- |
| US-13 | As a club admin, I want to manage my club's official page, so that the club has a controlled public identity. | P1 |
| US-14 | As a club admin, I want to post as the club, so that announcements carry institutional weight. | P1 |
| US-15 | As any user, I want to see who is currently affiliated with a club, so that I can identify the right person to contact. | P2 |
| US-16 | As a club, I want my page and history to survive a change of administrator, so that our identity is not tied to one employee's account. | P0 |

## 10.4 Content & Feed

| ID | Story | Priority |
| --- | --- | --- |
| US-17 | As a user, I want to publish a text post with images, so that I can share work, results, or thinking. | P0 |
| US-18 | As a user, I want to scroll a feed of everything happening on the platform, so that there is a reason to open the app between career events. | P0 |
| US-19 | As a scout, I want to filter the feed to posts by players only, so that I see relevant content without noise. | P1 |
| US-20 | As a user, I want to edit a post after publishing, so that a typo is not permanent. | P1 |
| US-21 | As a user, I want to delete my post, so that I control my own record. | P0 |
| US-22 | As a user, I want to save a post, so that I can return to an opportunity or an idea later. | P1 |

## 10.5 Engagement & Network

| ID | Story | Priority |
| --- | --- | --- |
| US-23 | As a user, I want to like posts, so that I can signal appreciation without writing. | P0 |
| US-24 | As a coach, I want to comment on tactical posts, so that I can demonstrate expertise publicly. | P0 |
| US-25 | As a user, I want to reply to a specific comment, so that a conversation is followable. | P1 |
| US-26 | As a user, I want to follow professionals I find interesting, so that I can build a relevant network. | P1 |
| US-27 | As a user, I want to see who follows me, so that I understand my professional reach. | P1 |

## 10.6 Discovery

| ID | Story | Priority |
| --- | --- | --- |
| US-28 | As a scout, I want to filter players by position, age, city, and league level, so that I can build a shortlist without travelling. | P0 |
| US-29 | As a club admin, I want to find analysts in my city, so that I can fill a specialist role. | P0 |
| US-30 | As a user, I want to search by name, so that I can find someone I already know of. | P0 |
| US-31 | As a user, I want suggestions of who to follow, so that my feed becomes relevant faster. | P2 |

## 10.7 Messaging & Notifications

| ID | Story | Priority |
| --- | --- | --- |
| US-32 | As a scout, I want to message a player directly, so that interest converts into contact. | P0 |
| US-33 | As a user, I want to see my conversations with unread counts, so that I do not miss an opportunity. | P0 |
| US-34 | As a user, I want to know whether my message has been read, so that I know whether to follow up. | P1 |
| US-35 | As a user, I want to be notified when someone engages with my content or profile, so that I have a reason to return. | P0 |
| US-36 | As a player, I want to know when a scout views my profile, so that I have evidence of being seen. | P1 |

## 10.8 Trust & Safety

| ID | Story | Priority |
| --- | --- | --- |
| US-37 | As a user, I want to report abusive content or accounts, so that the platform stays professional. | P1 |
| US-38 | As an admin, I want a queue of reports with one-click actions, so that moderation costs me minutes, not hours. | P1 |
| US-39 | As an admin, I want to suspend or ban an account, so that abuse stops immediately. | P1 |
| US-40 | As an admin, I want basic platform counters, so that I know whether the launch is working. | P2 |

---

# 11. Acceptance Criteria

Given/When/Then form. These are the definition of done for each story and the basis of the manual QA pass in week 12.

## AC-01 — Registration (US-01, US-02)
- **Given** a visitor on the registration page, **when** they submit a valid email, compliant password, name, role, and location, **then** a `users` row is created with `status = PENDING_VERIFICATION`, a verification email is sent, and they are routed to the role-specific step.
- **Given** an email already registered, **when** submitted, **then** the response is a generic success message and no second account is created.
- **Given** a player at step 2, **when** they submit without `primary_position`, **then** the request is rejected with a field-level error.
- **Given** a user who completes step 2, **when** the request succeeds, **then** exactly one row exists in the matching extension table with `user_id` equal to their id.
- **Given** a user who abandons after step 1, **when** they log in later, **then** they are routed to step 2 and blocked from all other authenticated actions.

## AC-02 — Email verification (US-03)
- **Given** a valid unexpired token, **when** submitted, **then** `email_verified_at` is set and `status` becomes `ACTIVE`.
- **Given** an already-used token, **when** submitted, **then** a 200 "already verified" response is returned, not an error.
- **Given** an expired token, **when** submitted, **then** a resend option is offered, limited to 3 requests per hour.
- **Given** an unverified user, **when** they attempt to post, comment, message, or follow, **then** the request returns 403 with a verification prompt.

## AC-03 — Login and session (US-04, US-06)
- **Given** valid credentials, **when** login is submitted, **then** a 15-minute access token is returned in the body and a 30-day refresh token is set as an `httpOnly` `Secure` `SameSite=Strict` cookie.
- **Given** an expired access token and a valid refresh cookie, **when** any authenticated request is made, **then** the client transparently refreshes and retries once.
- **Given** a refresh token that has already been rotated, **when** it is presented, **then** all refresh tokens for that user are revoked and the response is 401.
- **Given** 6 failed login attempts from one IP within 15 minutes, **when** a 7th is made, **then** the response is 429.
- **Given** a logged-in user, **when** they log out, **then** the refresh token is revoked and the cookie cleared.

## AC-04 — Password reset (US-05)
- **Given** any email, **when** reset is requested, **then** the response is 200 with an identical message whether or not the account exists.
- **Given** a valid reset token, **when** a new compliant password is submitted, **then** the password is updated and every refresh token for that user is revoked.
- **Given** a used or expired reset token, **when** submitted, **then** the response is 400.

## AC-05 — Profile management (US-07 – US-11)
- **Given** an authenticated user, **when** they PATCH their own profile with valid data, **then** changes persist and `updated_at` advances.
- **Given** user A, **when** they attempt to PATCH user B's profile, **then** the response is 403 regardless of request body contents.
- **Given** a coach adding a certification, **when** `expiry_date` precedes `issue_date`, **then** the request is rejected.
- **Given** a user adding an affiliation with `end_date` null, **when** the profile is viewed, **then** that club is shown as current.
- **Given** an avatar upload, **when** the file is not a valid JPEG/PNG/WebP by magic bytes, **then** it is rejected regardless of extension or declared MIME type.
- **Given** a completed profile, **when** the owner views it, **then** a completeness percentage is shown; **when** another user views it, **then** it is not.

## AC-06 — Club integrity (US-13 – US-16)
- **Given** a club admin, **when** they edit a club that is not theirs, **then** the response is 403.
- **Given** a club admin whose account is deleted, **when** the club page is viewed, **then** the club, its posts, and all affiliation history remain intact.
- **Given** a club admin posting, **when** the post renders, **then** the author displays as the club, with the admin recorded internally.

## AC-07 — Posts (US-17, US-20, US-21)
- **Given** 3001 characters of content, **when** submitted, **then** the request is rejected with a length error.
- **Given** 5 images, **when** submitted, **then** the request is rejected with a maximum-images error.
- **Given** an empty body and zero images, **when** submitted, **then** the request is rejected.
- **Given** a post with comments, **when** the author deletes it, **then** `deleted_at` is set, the post disappears from feed and detail views, and no rows are physically removed.
- **Given** an edited post, **when** it renders, **then** an "edited" marker is displayed.
- **Given** the same create request submitted twice within 60 seconds with the same idempotency key, **then** exactly one post exists.

## AC-08 — Feed (US-18, US-19)
- **Given** 100 posts, **when** the feed is requested with `limit=20`, **then** 20 posts are returned newest-first with a cursor.
- **Given** that cursor, **when** the next page is requested, **then** the following 20 are returned with no duplicates and no omissions, even if new posts were created between the two requests.
- **Given** `?role=COACH`, **when** the feed is requested, **then** only posts authored by coaches are returned.
- **Given** a post soft-deleted between two page requests, **when** the second page loads, **then** it is absent and no error occurs.
- **Given** a feed page of 20 posts, **when** the request is served, **then** the total query count is bounded and independent of page size (no N+1).

## AC-09 — Engagement (US-22 – US-25)
- **Given** a user who has liked a post, **when** they like it again, **then** the like count is unchanged and no error is returned.
- **Given** a like, **when** it is created, **then** `posts.likes_count` increments via trigger without application involvement.
- **Given** a comment with replies, **when** the parent is deleted, **then** it renders as removed and the replies remain visible.
- **Given** a saved post, **when** the saving user views their saved list, **then** it appears; **when** any other user queries, **then** it is not exposed.

## AC-10 — Follow (US-26, US-27)
- **Given** a user, **when** they attempt to follow themselves, **then** the database `CHECK` constraint rejects it.
- **Given** a follow, **when** it is created, **then** the target receives exactly one notification, even if the follow is toggled repeatedly within 24 hours.
- **Given** follower counts, **when** a follow or unfollow occurs, **then** cached counts on both users are updated in the same transaction.

## AC-11 — Search (US-28 – US-30)
- **Given** `role=PLAYER&position=LEFT_BACK&city=Cairo`, **when** search runs, **then** only matching players are returned.
- **Given** a name query of "Mohamed", **when** search runs, **then** profiles named "Mohammed" and "Muhammad" also appear.
- **Given** filters yielding no results, **when** search runs, **then** an empty state naming the most restrictive filter is shown.
- **Given** a search across a 10,000-profile dataset, **when** executed, **then** p95 response time is under 500 ms.

## AC-12 — Messaging (US-32 – US-34)
- **Given** two users with no prior conversation, **when** either starts one, **then** a single conversation row is created; **when** the other starts one concurrently, **then** the unique pair index guarantees only one exists.
- **Given** an open conversation, **when** the other participant sends a message, **then** it appears within 500 ms with no request initiated by the recipient.
- **Given** a client whose network is killed mid-conversation and restored, **when** the socket reconnects, **then** every message sent during the gap is present exactly once and in correct order.
- **Given** a socket that fails to connect 5 times, **when** the 6th attempt fails, **then** the client falls back to 15-second polling and displays a reconnecting indicator.
- **Given** a user connected on two devices, **when** one tab is closed, **then** they still show as online.
- **Given** a user who is not a participant, **when** they request the conversation's messages, **then** the response is 403.
- **Given** unread messages, **when** the recipient opens the conversation, **then** `read_at` is set and the unread badge clears.
- **Given** a non-participant, **when** they emit `message:send` with another user's `conversationId`, **then** the gateway rejects it and the message is not persisted.

## AC-13 — Notifications (US-35, US-36)
- **Given** a user liking their own post, **when** the like is created, **then** no notification is generated.
- **Given** a notification whose target post is deleted, **when** the centre is opened, **then** it renders an unavailable-content state rather than failing.
- **Given** 10 unread notifications, **when** "mark all read" is used, **then** the badge reads zero and all rows are updated in one statement.

## AC-14 — Moderation (US-37 – US-40)
- **Given** a reported post, **when** an admin resolves the report, **then** the report status, resolving admin, and timestamp are recorded in the audit table.
- **Given** a suspended user, **when** they log in, **then** they receive 403 with the suspension reason and expiry.
- **Given** a suspended user, **when** any other user views the feed or search, **then** none of the suspended user's content or profile appears.
- **Given** a non-admin, **when** they call any `/admin/*` route, **then** the response is 403 and the attempt is logged.

---

# 12. User Flows

## 12.1 Registration and first session

```
Landing
  └─ Register
       ├─ Step 1: email, password, name, role, country, city
       │     └─ [validation fails] → inline field errors, no navigation
       ├─ Step 2: role-specific fields  ← BLOCKING, cannot be skipped
       ├─ Verification notice screen (email sent)
       │     ├─ Verify link clicked → status ACTIVE
       │     └─ Not verified → browse allowed; post/message/follow blocked with prompt
       └─ Onboarding: upload avatar → add first affiliation → suggested users to follow
             └─ Feed (with completeness nudge)
```

**Design note.** The blocking step 2 will reduce completion rate versus a skippable one. It is worth it: a player without a position is invisible to search, which is the same as not existing. A user who bounces at step 2 was never going to be discoverable anyway. Measure the drop-off — if it exceeds 30%, the correct fix is fewer required fields, not an optional step.

## 12.2 Scout discovery flow (the core value loop)

```
Feed
 └─ Search
      ├─ Select role: Player            → position/foot/league filters appear
      ├─ Apply: position, age, city, league level
      ├─ Results (completeness DESC, then recency)
      │     └─ [empty] → "no results — try removing 'league level'"
      └─ Open profile
            ├─ Review positions, physicals, affiliation history, certifications, portfolio link
            ├─ [profile view notification fires to the player]
            ├─ Follow  → notification to player
            └─ Message → conversation created → first message sent
                  └─ Player receives message notification → replies
                        └─ ✅ BG-2 event recorded: cold conversation initiated
```

This is the flow the entire product exists to enable. Every other flow is supporting infrastructure. It should be the fastest, most polished path in the application, and it is the flow to walk contacts through personally in week 8.

## 12.3 Content publishing

```
Feed → Composer
  ├─ Type text (live counter, 3000 max)
  ├─ Attach up to 4 images
  │     └─ client resize → presigned URL → direct R2 upload → key returned
  ├─ Publish
  │     ├─ [success] → post prepended to feed optimistically
  │     └─ [failure] → draft preserved in the composer, retry offered
  └─ Post detail: like · comment · reply · save · copy link · edit/delete (author only)
```

## 12.4 Messaging

```
Any profile → Message
  └─ POST /conversations  (returns existing or creates new)
        └─ Conversation view
              ├─ Load last 30 messages (keyset, backwards)
              ├─ Adaptive polling: 3s active · 8s idle · paused when hidden
              ├─ Send → optimistic render → server id assigned → reconcile order
              └─ Open → mark read → recipient sees read receipt on next poll

Conversation list (polls every 15s)
  └─ Ordered by last_message_at DESC, unread badge per row
```

## 12.5 Moderation

```
Any post/comment/profile → Report → reason + optional note → confirmation
        └─ reports table (status = OPEN)

Admin → /admin/reports
  ├─ Queue: target preview, reporter, reason, reporter history
  ├─ Dismiss → status RESOLVED_NO_ACTION
  ├─ Remove content → soft delete + audit row + notify author
  └─ Suspend/ban user → status change + audit row + email notification
```

## 12.6 Error and recovery paths

| Situation | User-facing behaviour |
| --- | --- |
| Network lost mid-action | Optimistic state rolled back, retry offered, input preserved |
| Session expired | Silent refresh; only on refresh failure is the user sent to login, with the intended destination preserved |
| Requested resource deleted | Explanatory empty state with a route back, never a raw 404 page |
| Server error | Friendly message with a correlation id the user can quote in a report |
| Slow connection | Skeleton loaders on every list surface; no indefinite spinners |

---

# 13. Information Architecture

## 13.1 Content hierarchy

```
Platform
├── Identity
│   ├── User (common fields)
│   │   ├── Role extension (1:1, one of six)
│   │   ├── Certifications (1:N)
│   │   └── Club affiliations (1:N, time-bounded)
│   └── Club (independent entity)
│       ├── League (N:1)
│       ├── Club admin (1:1 in v1)
│       └── Affiliated members (via club_affiliations)
├── Content
│   └── Post
│       ├── Images (1:N, max 4)
│       ├── Likes (M:N users↔posts)
│       ├── Comments (1:N) → Replies (1 level)
│       └── Saves (M:N, private)
├── Graph
│   └── Follows (directed, M:N)
├── Communication
│   └── Conversation (exactly 2 participants)
│       └── Messages (1:N)
├── Signals
│   └── Notifications (polymorphic target)
└── Governance
    ├── Reports
    ├── Admin profiles
    └── Admin action audit log
```

## 13.2 Reference data

`countries`, `cities`, `leagues`, and `clubs` are reference tables, seeded and admin-managed rather than user-created. The reasoning is the same in every case: any of these as free text produces "Cairo" / "cairo" / "القاهرة" / "Cairo, Egypt" as four distinct values, which destroys filtering — the primary use case. Reference tables are the difference between a searchable platform and a text dump.

Each carries bilingual name columns (`name_en` / `name_ar`) rather than a single `name` — full reasoning in Section 9.12. Seeded for Egypt and Saudi Arabia at launch (Appendix D, Q-3).

## 13.3 URL structure

| Route | Purpose | Auth |
| --- | --- | --- |
| `/` | Landing (logged out) / Feed (logged in) | Mixed |
| `/register`, `/login`, `/verify-email`, `/forgot-password`, `/reset-password` | Auth surfaces | Public |
| `/feed` | Global feed | Required |
| `/u/[id]` | User profile | Required (public in V1.1) |
| `/c/[id]` | Club page | Required |
| `/post/[id]` | Post detail | Required |
| `/search` | Search + filters (filters serialised into query params so results are shareable) | Required |
| `/messages`, `/messages/[conversationId]` | Messaging | Required |
| `/notifications` | Notification centre | Required |
| `/saved` | Saved posts | Required |
| `/settings/profile`, `/settings/account` | Settings | Required |
| `/admin/*` | Admin surfaces | Admin only |

Short prefixes (`/u/`, `/c/`) are chosen now because profile URLs are the most-shared artefact on the platform and changing them post-launch breaks every link ever sent. Vanity handles (`/u/ahmed-mostafa`) are **[V1.1]** and the route shape already accommodates them.

## 13.4 Next.js rendering strategy

| Surface | Strategy | Why |
| --- | --- | --- |
| Landing | Static | Fast first paint, SEO target |
| Profile | SSR **[V1.1 public]**, CSR in v1 | Personalised in v1; becomes the main SEO surface once public |
| Feed | CSR with client fetching | Fully personalised, infinitely scrolled, zero SEO value |
| Post detail | SSR **[V1.1]** | Shareable link → needs OG tags and crawlability |
| Search | CSR | Interactive, filter-driven |
| Messages | CSR | Private, polling-driven |

**On the framework choice.** The project stack document specifies React; the brief specifies Next.js. Use Next.js — it is React plus routing, SSR-when-needed, and image optimisation, none of which are worth hand-rolling. In v1 most surfaces render client-side against the NestJS API, so Next.js functions as an excellent React application shell. Its SSR capability becomes load-bearing at v1.1 when public profiles and SEO arrive. Adopting it now is free; retrofitting it later is not.

---

# 14. Navigation Structure

## 14.1 Primary navigation

**Desktop — persistent top bar:** Logo · Search (inline field) · Feed · Messages (badge) · Notifications (badge) · Avatar menu (Profile, Saved, Settings, Admin if applicable, Logout).

**Mobile — bottom tab bar:** Feed · Search · Compose (centre, prominent) · Messages (badge) · Profile. Notifications live in a top-bar icon rather than the tab bar, because five tabs is the ceiling before targets become unusably small and compose must be one of them.

## 14.2 Secondary navigation

| Context | Navigation |
| --- | --- |
| Profile | Tabs: Posts · About · Affiliations · Certifications |
| Club page | Tabs: About · Posts · Members |
| Search | Left filter panel (desktop) / bottom sheet (mobile), role-dependent |
| Settings | Sections: Profile · Account · Notifications *(V1.1)* · Privacy *(V1.1)* |
| Admin | Sidebar: Dashboard · Reports · Users · Content · Clubs |

## 14.3 Navigation principles

1. Never more than **two taps** from the feed to any core action.
2. Search is always reachable — it is the product's differentiator and must never be buried behind a menu.
3. Badge counts appear on Messages and Notifications only. Badges elsewhere train users to ignore all badges.
4. The back action always returns to the exact prior scroll position. Losing feed position on a back navigation is the most common and most infuriating failure in mobile web apps; preserve it explicitly.

---

# 15. Permissions Matrix (RBAC)

## 15.1 Implementation model

Permissions are enforced by NestJS guards in a fixed order: `JwtAuthGuard` (authenticated?) → `VerifiedGuard` (email verified for write actions?) → `RolesGuard` (role or admin level sufficient?) → resource-level ownership check inside the service. The guards are registered globally with an `@Public()` escape hatch, so **the default for any new endpoint is protected**. Building it the other way around means every forgotten decorator is a vulnerability.

## 15.2 Full matrix

Legend: ✅ allowed · ⭕ own resource only · 🔷 own club only · ❌ denied

| Action | Unauth | Unverified | Player | Coach | Scout | Analyst | Therapist | Club Admin | Moderator | Super Admin |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| View landing | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Register / login | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| View feed | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| View profiles | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Search & filter | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Edit own profile | ❌ | ⭕ | ⭕ | ⭕ | ⭕ | ⭕ | ⭕ | ⭕ | ⭕ | ✅ |
| Manage own certifications / affiliations | ❌ | ⭕ | ⭕ | ⭕ | ⭕ | ⭕ | ⭕ | ⭕ | ⭕ | ✅ |
| Create post | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Edit / delete post | ❌ | ❌ | ⭕ | ⭕ | ⭕ | ⭕ | ⭕ | ⭕ | ✅ | ✅ |
| Comment / reply | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Delete comment | ❌ | ❌ | ⭕* | ⭕* | ⭕* | ⭕* | ⭕* | ⭕* | ✅ | ✅ |
| Like / save | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Follow / unfollow | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Send message | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Read conversation | ❌ | ❌ | ⭕ | ⭕ | ⭕ | ⭕ | ⭕ | ⭕ | ⭕ | ⭕† |
| Post as club | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔷 | ❌ | ✅ |
| Edit club page | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | 🔷 | ❌ | ✅ |
| Create club / league / city | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Report content or user | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| View report queue | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |
| Suspend user | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |
| Ban user permanently | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Remove any content | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |
| Grant admin rights | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| View admin dashboard | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |

\* Post authors may also delete comments on their own posts.
† Admins **cannot** read private conversations in v1. Message content is surfaced to an admin only within a report, showing only the specific reported messages. Building unrestricted admin access to private messages is a trust catastrophe waiting for its first leak, and the moderation value does not justify it.

## 15.3 Ownership rules
Every mutation resolves the owner from the **JWT subject**, never from a body or query parameter. A request that contains a `userId` field on a `/users/me` route has that field stripped by the global validation pipe. This single convention prevents the majority of realistic IDOR vulnerabilities in a product of this shape.

---

# 16. Notifications Matrix

## 16.1 Event catalogue

| Type | Trigger | Recipient | Actor shown | Deep link | Aggregatable | Release |
| --- | --- | --- | --- | --- | --- | --- |
| `POST_LIKED` | Post receives a like | Post author | Yes | Post detail | Yes (V1.1) | V1 |
| `POST_COMMENTED` | Comment on a post | Post author | Yes | Comment anchor | Yes (V1.1) | V1 |
| `COMMENT_REPLIED` | Reply to a comment | Comment author | Yes | Comment anchor | Yes (V1.1) | V1 |
| `NEW_FOLLOWER` | Follow created | Followed user | Yes | Follower profile | Yes (V1.1) | V1 |
| `NEW_MESSAGE` | Message sent | Recipient | Yes | Conversation | Yes — one per conversation | V1 |
| `CONTENT_REMOVED` | Admin removes content | Author | No (system) | None | No | V1 |
| `ACCOUNT_SUSPENDED` | Admin suspends account | User | No (system) | None | No | V1 |
| `MENTIONED` | @mention in post/comment | Mentioned user | Yes | Content | Yes | V2 |
| `POST_SHARED` | Post reposted | Original author | Yes | Repost | Yes | V2 |

## 16.2 Suppression rules
No notification when actor equals recipient. `NEW_MESSAGE` collapses to one unread notification per conversation regardless of message count. Rapid follow/unfollow/re-follow produces one notification per 24 hours.

**Profile views are not a notification type in v1** (removed per Appendix D, Q-5). Redesigned as an anonymous aggregate count instead — spec, dedup rule (24h per viewer), and schema live in Section 9.2 (FR-PROF-8). This was a deliberate removal, not a gap: a per-view notification necessarily names the viewer, and the founder's decision was that viewer identity should never be exposed, which an opt-out toggle would not have solved for users who never find the toggle.

## 16.3 Delivery channels

| Channel | v1 | Notes |
| --- | --- | --- |
| In-app centre | ✅ | Full history, paginated |
| Unread badge (real-time) | ✅ | Pushed over the socket; 60 s poll as fallback |
| Transactional email | Partial | Verification, password reset, suspension only |
| Digest email | ❌ | V2 — requires an email service and unsubscribe handling |
| Web push | ❌ | V2 |
| Mobile push | ❌ | V2, with native apps |

## 16.4 Retention
Read notifications older than 90 days are deleted nightly. Unread notifications are retained for 180 days. This table grows faster than any other in the system; a retention policy defined at launch is far cheaper than an emergency cleanup at month six.

---

# 17. Messaging Requirements

## 17.1 Functional summary

| Requirement | v1 | Notes |
| --- | --- | --- |
| 1:1 conversations | ✅ | Exactly two participants, enforced structurally |
| Text messages | ✅ | 1–2000 chars |
| Real-time delivery | ✅ | Socket.IO + Redis adapter |
| Conversation list with previews | ✅ | Sorted by `last_message_at` |
| Unread counts | ✅ | Redis-cached, 60 s TTL |
| Read receipts | ✅ | `read_at` |
| Delivered states | ✅ | `delivered_at`, set on recipient socket ack |
| Typing indicators | ✅ | Ephemeral, 5 s client-side expiry |
| Online presence + last seen | ✅ | Redis TTL keys + Postgres `last_seen_at` |
| Reconnect gap-fill | ✅ | `GET .../messages?after=` — mandatory |
| Degraded polling fallback | ✅ | 15 s, after 5 failed socket attempts |
| Message history | ✅ | Keyset pagination backwards |
| Delete own message | ✅ | Soft delete, renders as "message deleted" |
| Image attachments | ❌ | V1.1 |
| Group conversations | ❌ | V2 |
| Message search | ❌ | V2 |
| Voice notes | ❌ | V2 |

## 17.2 Latency budget

| Path | Target | Mechanism |
| --- | --- | --- |
| Send → server acknowledgement | < 200 ms p95 | Insert + trigger, then emit |
| Send → visible to recipient (online) | < 500 ms p95 | Direct socket emit |
| Typing indicator | < 300 ms | Ephemeral emit, no persistence |
| Presence update | < 45 s worst case | TTL expiry bound |
| Reconnect → gap filled | < 1.5 s | Single indexed `after=` query |
| Load last 30 messages | < 400 ms p95 | `(conversation_id, id DESC)` index |

## 17.3 Anti-abuse
Rate limits: 30 messages/minute/user; 10 new conversations/hour/user; 10 typing events/minute. **Limits are enforced on socket events as well as HTTP routes** — an `@nestjs/throttler` config that only covers controllers leaves the real write path unprotected. Limits are stored in Redis, so they hold across instances rather than resetting per process.

New-conversation limits matter more than message limits: mass cold outreach is the realistic abuse vector on a professional network, not flooding within an existing thread. Unverified users cannot message at all. Report-user is available from every conversation header. **Block is [V1.1] and remains the single highest-priority post-launch item**; until it exists, reporting is the only remedy, and that gap must be watched actively during week-8 testing.

## 17.4 The three failure modes to design against

Ranked by how often they sink first websocket implementations:

1. **Silent message loss on reconnect.** Cause: assuming Socket.IO buffers across a genuine disconnect. Fix: mandatory `after=` gap-fill on every reconnect (17.1). This is non-negotiable and must be tested by killing the network mid-conversation, not by refreshing the page.
2. **State living in the socket layer.** Cause: writing messages from the gateway instead of through `MessagesService`. Fix: the gateway calls the service and emits; it never touches Prisma directly.
3. **Presence that lies.** Cause: a boolean flag flipped on connect/disconnect, which breaks on multi-tab and on crashed clients. Fix: Redis connection counter plus TTL heartbeat (9.8).

## 17.5 Scaling posture
The Redis adapter is in place from the first commit, so moving from one Railway instance to several requires only that sticky sessions be enabled at the load balancer (or that the client be pinned to websocket transport, skipping the HTTP long-poll upgrade handshake that makes stickiness necessary). Pinning to `transports: ['websocket']` is the simpler option and is the recommended default — the polling upgrade path exists for browsers that no longer matter here.


---

# 18. Feed Algorithm Requirements

## 18.1 v1 algorithm: reverse chronological

```sql
SELECT p.* FROM posts p
JOIN users u ON u.id = p.author_id
WHERE p.deleted_at IS NULL
  AND u.status = 'ACTIVE'
  AND ($1::text IS NULL OR u.role = $1::user_role)
  AND (p.created_at, p.id) < ($2, $3)   -- keyset cursor
ORDER BY p.created_at DESC, p.id DESC
LIMIT 20;
```

Required index: `CREATE INDEX idx_posts_feed ON posts (created_at DESC, id DESC) WHERE deleted_at IS NULL;`

## 18.2 Why not ranked

| Ranking requires | v1 reality |
| --- | --- |
| A meaningful engagement signal | A few hundred posts, sparse likes — the signal is noise |
| Enough content that hiding some is a benefit | Hiding content when there is little is actively harmful |
| Tuning capacity | One engineer, thirteen weeks |
| A/B measurement infrastructure | Does not exist |

Chronological is not a placeholder here. At launch volume it is genuinely the best-performing algorithm, and it is also the most legible: users understand why they see what they see, which matters enormously for early trust.

## 18.3 Suggested-users module (the one non-chronological element)

Inserted after the fifth post. Scoring, in order: same city (+3), complementary role (+2 — a player is shown coaches and scouts, a club admin is shown analysts and therapists), profile completeness above 70% (+2), account created in the last 14 days (+1). Excludes already-followed users and self. Recomputed per request, capped at three suggestions.

This is a deliberate cold-start intervention. Follow graphs do not form spontaneously at low density, and the v1.1 following feed is worthless without one. This module's job is to seed the graph before the feature that consumes it ships.

## 18.4 Transition criteria to ranking [V2]

Do not build ranking until **all** of the following hold: 5,000+ active users; 500+ posts per week; median user follows 15+ accounts; and measured feed engagement is declining as volume grows (the actual symptom ranking treats). Absent the fourth condition, ranking solves a problem the platform does not have.

The eventual v2 model is a simple weighted score, not machine learning: `recency_decay × (1 + follow_boost) × (1 + engagement_rate) × role_affinity`, computed at read time with a candidate window of the last 7 days. Fan-out-on-write is deferred until read latency — not theory — demands it.

---

# 19. Search Requirements

## 19.1 Query composition

Search combines an optional keyword term with structured filters. Both paths must work independently: keyword-only ("find Ahmed"), filter-only (browse mode), or both.

| Filter | Applies to | Source column |
| --- | --- | --- |
| Role | All | `users.role` |
| Country / City | All | `users.country_id`, `users.city_id` |
| Age range | All | Derived from `users.date_of_birth` |
| Primary / secondary position | Players | `player_profiles` |
| Preferred foot | Players | `player_profiles.preferred_foot` |
| League level | Players | `player_profiles.league_level` |
| Coach type | Coaches | `coach_profiles.coach_type` |
| Scout type | Scouts | `scout_profiles.scout_type` |
| Analyst type | Analysts | `analyst_profiles.analyst_type` |
| Specialisation | Therapists | `therapist_profiles.specialization` |
| Current club | All | `club_affiliations` where `end_date IS NULL` |
| Has certifications | All | `EXISTS` on `certifications` |

Role-specific filters only render after a role is selected — the UI cannot offer "preferred foot" alongside "scout", and the API rejects the combination rather than silently ignoring it.

## 19.2 Indexing plan

```sql
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE INDEX idx_users_name_trgm ON users USING GIN (full_name gin_trgm_ops);
CREATE INDEX idx_users_role_status ON users (role, status);
CREATE INDEX idx_users_location ON users (country_id, city_id);
CREATE INDEX idx_player_search ON player_profiles (primary_position, league_level, preferred_foot);
CREATE INDEX idx_coach_search ON coach_profiles (coach_type);
CREATE INDEX idx_affil_current ON club_affiliations (club_id) WHERE end_date IS NULL;
```

Trigram matching is chosen specifically for transliteration tolerance. Egyptian names arrive in the database as Mohamed/Mohammed/Muhammad, Hossam/Hussam, Youssef/Yousef. Prefix `LIKE` matching fails all of these; full-text stemming does not help with proper nouns. Trigram similarity handles them, and this is not a nice-to-have — it is the difference between search working and search appearing broken.

## 19.3 Ranking and behaviour
Ordering: exact-name match first, then trigram similarity, then profile completeness, then recency. Completeness in the ordering is intentional — it makes discoverability a reward for the behaviour the product needs. Pagination is keyset, 20 per page. Filters serialise into URL query parameters so a search is shareable and back-navigable. p95 target: 500 ms at 10,000 profiles.

## 19.4 Explicitly deferred
Post/content search **[V1.1]** · saved searches and alerts **[V2]** · Elasticsearch **[V2, only if relevance rather than latency becomes the complaint]** · semantic search **[V2+]**.

---

# 20. Security Requirements

## 20.1 Authentication and session security

| Control | Specification |
| --- | --- |
| Password hashing | bcrypt, cost 12 |
| Password policy | 8–72 chars, letter + number, common-password denylist |
| Access token | JWT HS256, 15 min, in memory only — never `localStorage` |
| Refresh token | Opaque JWT, 30 days, `httpOnly` `Secure` `SameSite=Strict` cookie, stored hashed |
| Rotation | Every refresh issues a new token; reuse of a rotated token revokes the whole family |
| Secrets | Environment variables via Railway; never committed; separate signing secrets per environment |
| Token invalidation | Password reset revokes all sessions |

## 20.2 Authorisation
Guards applied globally with explicit `@Public()` opt-out. Ownership resolved from the JWT subject only. Every conversation endpoint verifies participation. Every club endpoint verifies club ownership. Admin routes verify `admin_level`. A dedicated test suite covers "user A cannot act on user B's resources" across every resource type — this is the most valuable set of tests in the codebase and, per the roadmap, is written during weeks 1–2 rather than deferred.

## 20.3 Input handling
Global `ValidationPipe` with `whitelist: true`, `forbidNonWhitelisted: true`, `transform: true`. Prisma parameterises all queries; any raw SQL must use `$queryRaw` with parameters, never string interpolation. All user text escaped on render; no `dangerouslySetInnerHTML` anywhere in the codebase. File uploads validated by magic bytes and size, with EXIF stripped.

## 20.4 Rate limiting

| Endpoint group | Limit |
| --- | --- |
| Login | 6 / 15 min / IP + 10 / hour / account |
| Register | 5 / hour / IP |
| Forgot password | 3 / hour / email + 10 / hour / IP |
| Resend verification | 3 / hour / account |
| Post create | 20 / hour / user |
| Comment create | 60 / hour / user |
| Like | 60 / min / user |
| Message send | 30 / min / user |
| New conversation | 10 / hour / user |
| Report | 10 / day / user |
| Search | 60 / min / user |
| Global authenticated | 300 / min / user |

Implemented with `@nestjs/throttler` backed by a **Redis storage adapter**, so limits hold across instances from day one. Socket events are throttled separately inside the gateway — a throttler configured only on controllers leaves the real message write path unprotected, which is the most common gap in websocket-enabled APIs.

## 20.5 Transport, data protection, and privacy
HTTPS enforced end to end (Vercel, Railway, and R2 all terminate TLS by default). HSTS enabled. CORS restricted to known frontend origins — never `*`. Helmet for security headers. A restrictive CSP.

Postgres encrypted at rest by Railway. R2 objects served from a public bucket by design (profile images are public content) but with unguessable UUID keys. PII inventory: email, phone, date of birth, name, location. Email and phone are never exposed through any public API response — a recurring, easy mistake when a service returns a full entity by default. Every response passes through an explicit serialisation layer that whitelists fields.

Automated daily Postgres backups with 7-day retention. GDPR posture: account deletion anonymises the `users` row and soft-deletes content rather than cascading hard deletes, which would shred conversation and comment integrity for other users. Data export is **[V2]**.

Profile-view tracking (`profile_views`, Section 9.2) never surfaces viewer identity to the viewed user through any API response, in any surface — the aggregate count is the only exposed value. This is stronger than an opt-out on an identity-revealing feature; there is nothing to opt out of.

## 20.6 Known accepted risks

| Risk | Why accepted | Trigger to revisit |
| --- | --- | --- |
| Access tokens not revocable before expiry | 15-minute window; denylist infrastructure not justified | Any confirmed token theft incident |
| Socket handshake auth only at connect, not re-validated per event | Token is validated once; a revoked user's socket survives up to 15 minutes | Any confirmed account-takeover incident; mitigate earlier by disconnecting a user's sockets on suspension |
| No automated content moderation | Volume is manually reviewable | >50 reports/week |
| No 2FA | Single admin account, strong password | Any additional admin, or first credential-stuffing attempt |
| No block feature at launch | V1.1 priority #1 | Any harassment report during week-8 testing |

---

## 20.7 Regulatory posture — the jurisdictions this product actually operates in

The paragraph above frames data protection through GDPR, which is the reflex for most engineering teams and is **not the primary regime here**. Kooora Network's users are in Egypt and Saudi Arabia; its infrastructure is hosted outside both. Three regimes are therefore in scope, in descending order of practical relevance:

| Regime | Applies because | v1 obligation | Status |
| --- | --- | --- | --- |
| **Egypt — Personal Data Protection Law 151/2018** | Primary user base and the founder's own jurisdiction | Consent for collection and processing; a stated purpose; data-subject rights (access, correction, erasure); breach notification. Notably, the law contemplates **licensing/registration of data controllers** with the Data Protection Centre, and executive regulations have been slow to appear — the practical requirement has to be verified with an Egyptian lawyer, not inferred from the statute text | **Open dependency — see below** |
| **Saudi Arabia — PDPL** | Reference data seeded for Saudi Arabia; Saudi users can register from day one | Consent, purpose limitation, data-subject rights, breach notification. Data-transfer rules for processing Saudi personal data abroad are the material constraint given hosting is outside the Kingdom | Low exposure at launch (no Saudi seeding), rises with actual Saudi adoption |
| **GDPR** | Only if EU-resident users register — plausible, since Egyptian and Arab football professionals working in Europe are a natural early cohort | The posture already described in 20.5 | Covered by design, not by targeting |

**The compliance decisions v1 makes:**

1. **Consent is explicit and recorded**, not implied by registration: a checkbox for Terms and Privacy Policy at step 1, with the timestamp and policy version stored on `users`. Storing the *version* is what makes consent provable after the policy changes — a bare boolean does not.
2. **Purpose is stated narrowly.** Data is collected to build a professional profile and enable professional contact. No sale of personal data, no advertising use, no third-party sharing in v1 — stated in the Privacy Policy in both languages, in plain terms rather than legal boilerplate.
3. **Minors' data is the sharpest edge.** Players aged 12–17 are a deliberate, valuable segment (Appendix D, Q-1), and every regime above treats children's data as a special category requiring a stronger basis than adult consent. **v1 does not collect verifiable parental consent** — a knowingly accepted gap, recorded here rather than discovered later. Mitigations that do ship: minors' date of birth is never exposed publicly (only a derived age), location is city-level at most, EXIF is stripped from every image, and the 24-hour minor-report SLA above. This gap is the most likely reason a lawyer would require a change before launch, which is precisely why the review below is scheduled early rather than in week 12.
4. **Governing law and dispute venue** are stated in the Terms (Egypt), and the Terms and Privacy Policy ship in **both English and Arabic** — a policy the user cannot read is not meaningful consent, whatever its legal status.

**Open dependency, owned by the founder, needed by Week 4:** a single consultation with an Egyptian lawyer covering (a) whether controller registration is required in practice today, (b) whether the 12+ minimum age with no parental-consent mechanism is defensible under Law 151/2018, and (c) the Terms/Privacy Policy drafts. This is the one item in this document that cannot be resolved by engineering judgement, and it is scheduled at Week 4 rather than pre-launch because a negative answer on (b) changes the registration flow, the schema's age handling, and the R-19 risk posture — all of which are cheap to change at Week 4 and expensive at Week 12. **This is not legal advice; it is a specification of which questions require it.**

# 21. Performance Requirements

## 21.1 Targets at launch scale (≤10,000 users)

| Metric | Target |
| --- | --- |
| API p50 / p95 / p99 | 100 ms / 300 ms / 800 ms |
| Feed page (20 posts) p95 | 400 ms |
| Search p95 | 500 ms |
| Message send p95 (socket round trip) | 200 ms |
| Concurrent websocket connections (single instance) | 2,000 |
| Profile load p95 | 350 ms |
| First Contentful Paint (4G mobile) | < 1.8 s |
| Largest Contentful Paint | < 2.5 s |
| Time to Interactive | < 3.5 s |
| JS bundle (gzipped, initial) | < 250 KB |
| Uptime | 99.5% |

## 21.2 Database performance rules
1. **Every list query is paginated.** No unbounded `findMany` reaches production.
2. **Every foreign key used in a filter or join has an index.** Postgres does not create these automatically.
3. **No N+1.** Prisma `include` or batched `findMany` on collected ids. This is the single most common performance defect in ORM-backed applications and it appears first on the feed.
4. **Counters are cached, maintained by trigger.** Never `COUNT(*)` per row in a list.
5. **`EXPLAIN ANALYZE` any query touching more than one table**, before it ships, on seeded data — not on an empty dev database where every plan is a sequential scan and every query is fast.

## 21.3 Frontend performance
Route-based code splitting. Locale-based code splitting for translation bundles (Section 9.12) — ship only the active language, not both. Next.js `Image` with WebP and correct sizing. Virtualised feed list beyond ~50 items. Debounced search input (300 ms). Optimistic UI on like, save, and follow. Skeleton loaders rather than spinners. Prefetch the next feed page at 80% scroll depth.

## 21.4 Load expectations and capacity
Expected: 10,000 registered, 1,000 DAU, ~100 concurrent peak, ~50 posts/day, ~500 messages/day. ~100 concurrent websocket connections is trivial for a single Node process — the practical ceiling is several thousand per instance, and memory per idle socket is the binding constraint long before CPU. Sockets replace what would have been ~30–40 polling req/s with near-zero idle traffic, which is a genuine efficiency gain, not just a UX one. The first bottleneck to expect is the feed query as `posts` grows, followed by Postgres connection-pool exhaustion — both visible in Sentry and Railway metrics before they become outages, which is the point of shipping observability in week 12.

---

# 22. Non-Functional Requirements

| Category | Requirement | v1 |
| --- | --- | --- |
| **Availability** | 99.5% uptime; health check endpoint; auto-restart on failure | ✅ |
| **Scalability** | Stateless backend; Socket.IO Redis adapter in place from day one so adding instances is a config change, not a refactor | ✅ |
| **Maintainability** | Clean Architecture layering; NestJS module-per-domain; no business logic in controllers | ✅ |
| **Testability** | Unit tests on services; integration tests on auth and permissions; ≥60% coverage on critical paths | ✅ |
| **Portability** | Docker Compose for local dev (api + postgres + redis); no provider-specific lock-in beyond managed Postgres and Redis | ✅ |
| **Observability** | Sentry error tracking; structured request logging with correlation ids | ✅ |
| **Responsiveness** | Mobile-first, 320 px minimum viewport, touch targets ≥44 px | ✅ |
| **Accessibility** | WCAG 2.1 AA on core flows — scoped and defined in 22.4, not aspirational | ✅ (core flows) |
| **SEO** | Meta tags, OG tags, sitemap, `robots.txt` | Partial — full SSR public profiles in V1.1 |
| **Internationalisation** | UTF-8 throughout; full bilingual EN/AR UI with RTL (Section 9.12) | ✅ |
| **Browser support** | Chrome, Safari, Firefox, Edge — last 2 versions; iOS Safari 15+; Chrome Android | ✅ |
| **API design** | RESTful, versioned under `/api/v1`, consistent envelope, OpenAPI via `@nestjs/swagger` | ✅ |
| **Mobile readiness** | API is client-agnostic; no server-rendered HTML dependencies in the data layer | ✅ |
| **Documentation** | README, `.env.example`, schema notes, ADRs for every architectural decision | ✅ |

## 22.1 Clean Architecture in practice

The user requirement is Clean Architecture; the risk is cargo-culting it into six layers of indirection that a solo engineer then has to maintain. The pragmatic, correct interpretation for a NestJS project of this size:

```
src/
├── modules/
│   └── posts/
│       ├── posts.controller.ts     # HTTP only: parse, validate, delegate, serialise
│       ├── posts.service.ts        # ALL business rules live here
│       ├── posts.repository.ts     # Prisma access; the only file that knows about Prisma
│       ├── dto/                    # class-validator input contracts
│       └── entities/               # domain types
├── common/
│   ├── guards/  interceptors/  filters/  decorators/  pipes/
└── infrastructure/
    ├── prisma/   storage/ (R2)   mail/
```

Three rules that carry almost all of the benefit:
1. **Controllers contain no business logic.** If there is an `if` about domain rules in a controller, it is in the wrong file.
2. **Only repositories touch Prisma.** Services depend on repository interfaces. This is what makes the data layer replaceable and the services testable.
3. **Domain logic does not import framework types.** A service should not know what an HTTP request is.

Everything beyond these three — full hexagonal ports/adapters, CQRS, a separate domain package — is complexity that costs a solo engineer more than it returns at this stage. Layering discipline, not layer count, is what prevents the spaghetti.

## 22.2 Avoiding duplicated code across six roles

The six-role structure is the biggest duplication hazard in the product. Mitigations, all required:
- A single `ProfileService` with a role→repository map, rather than six parallel controllers.
- Shared base DTOs, extended per role, rather than six near-identical DTOs.
- One generic `<ProfileSection>` frontend component driven by a per-role field configuration object, rather than six hand-written profile pages.
- One `PaginationService` producing every cursor in the system.
- One `NotificationService.create()` used by every producer, rather than notification inserts scattered across modules.

If the codebase ends up with six files that differ only in a table name, the abstraction was missed and the refactor should happen immediately — it will only get more expensive.

## 22.3 Testing and quality strategy

The NFR table commits to "≥60% coverage on critical paths." A coverage number alone is a poor target — it is trivially satisfiable by testing getters and it says nothing about *which* code is worth testing. This subsection defines the method; the number is a floor, not the goal.

**The governing constraint is that there is no second engineer.** Every bug reaches production through exactly one person's attention. Tests are not a quality nicety here; they are the only reviewer that exists. But an under-resourced solo project also cannot afford comprehensive testing, so the strategy is explicitly *asymmetric*: test heavily where a silent failure is invisible and expensive, lightly where a failure is loud and cheap.

| What | Test type | Why this level, and not more or less |
| --- | --- | --- |
| **Authorisation — "user A cannot act on user B's resource"** | Integration, exhaustive across every resource type | Already identified in 20.2 as the most valuable suite in the codebase. A broken authorisation rule is silent: nothing crashes, no one reports it, and it is a breach rather than a bug. Written weeks 1–2 |
| **Auth lifecycle** — register, verify, login, refresh rotation, reuse detection, role-aware age gate | Integration | Token rotation bugs are subtle and security-relevant; the age gate is legally load-bearing (20.7) |
| **Business rules in services** — feed cursor logic, self-follow rejection, conversation pair ordering, view dedup, notification suppression | Unit, with repositories stubbed | These are pure logic with clear inputs and outputs — the cheapest tests to write and the ones that catch real regressions. This is where the Clean Architecture rules in 22.1 pay for themselves: services are testable precisely because they do not touch Prisma |
| **Database constraints** — composite PKs, CHECK constraints, unique pairs, trigger-maintained counters | Integration, against a real Postgres | Testing these against a mock proves nothing. Triggers in particular are invisible to application-level tests, and Appendix A.4 depends on them being correct |
| **Messaging over sockets** — reconnect gap-fill, no loss, no duplication | Integration + **manual, on a real device with a real network kill** | The failure mode named in 17.4 cannot be reproduced by refreshing a browser tab. This is the one place where a manual test is mandatory and an automated one is insufficient |
| **Controllers, DTO validation, serialisation whitelists** | Thin integration (happy path + one rejection each) | Cheap, and the serialisation whitelist is what prevents email/phone leaking (20.5) |
| **Frontend components, styling, RTL layout** | **Manual** | Automated visual regression testing is not worth the setup cost for one engineer. Week 9 is the dedicated pass |

**Test data.** A single seed script produces a deterministic fixture set: one user per role, one club with an admin, a follow graph, a conversation with history, and one minor player account. Deterministic seeds are what make integration tests repeatable and what let a bug be reproduced rather than described. The same script seeds the local Postgres instance used during early development.

**What is deliberately not done in v1:** end-to-end browser automation (Playwright/Cypress), load testing, mutation testing, visual regression. Each is defensible at a larger team size and none survives a cost/benefit test against 13 weeks of solo capacity. The acceptance criteria in Section 11 function as the manual QA script in week 12, which is the honest substitute.

**The trap to avoid.** The most common solo-developer failure is writing tests for the code that was easy to test (utilities, formatters) while the authorisation guards, the socket reconnect path, and the trigger-maintained counters — the three places where failures are silent — go untested because they are harder to set up. If time is short, cut tests from the bottom of the table above, never from the top.

## 22.4 Accessibility

Previously a single NFR row marked "Partial," which in practice means "unspecified" and reliably means "not done." Scoped commitment for v1:

**In scope — the four core flows** (registration, profile view/edit, feed, messaging), because these are the paths every user must traverse and a failure here excludes someone from the product entirely rather than degrading it:
- Semantic HTML with correct landmark structure — the single highest-leverage item, since it makes screen readers work largely for free and costs nothing when done from the start.
- Full keyboard operability, with a visible focus indicator. No interactive element reachable by mouse only.
- Text contrast ≥ 4.5:1; interactive controls ≥ 3:1.
- `alt` text on every meaningful image; empty `alt` on decorative ones. **User-uploaded post images:** an optional alt-text field at upload, defaulting to a sensible fallback rather than a filename.
- Form inputs with programmatically associated labels and error messages tied to their field via `aria-describedby` — the same envelope discipline as 24.1, applied to markup.
- Respect `prefers-reduced-motion`.

**Deferred, with reasoning:** a full audited AA conformance claim across every surface **[V1.1]** — auditing costs more than the remediation at this stage, and an unaudited claim is worse than none. Screen-reader testing beyond a basic NVDA/VoiceOver pass on the four core flows **[V1.1]**.

**Why this is in v1 rather than deferred wholesale.** Two reasons specific to this product. First, it shares almost all of its cost with work already scheduled: the RTL pass in Week 9 requires touching layout, focus order, and semantic structure across every surface anyway — doing accessibility in the same pass is marginal effort, whereas retrofitting it later is the same rewrite argument made for RTL in 9.12. Second, mobile-first users on inconsistent connections (5.4) benefit disproportionately from semantic, lightweight markup that degrades gracefully; accessibility work and performance work point the same direction here.

---

# 23. Edge Cases

Consolidated register of cross-cutting cases. Feature-local cases are in Section 9.

## 23.1 Data lifecycle

| # | Case | Behaviour |
| --- | --- | --- |
| EC-1 | User deletes their account | `status = DELETED`, PII anonymised, content soft-deleted, conversations show "deleted user". No hard cascade — it would corrupt other users' threads |
| EC-2 | Club admin account deleted | Club entity, page, posts, and affiliation history all survive. `club_admin_profiles.club_id` cleared |
| EC-3 | Club dissolved | `status = INACTIVE`, historical affiliations preserved and still rendered |
| EC-4 | Post deleted with active comments | Soft delete; comments retained in the database, hidden in UI |
| EC-5 | Comment deleted with replies | Renders "comment deleted"; replies remain readable |
| EC-6 | Notification target deleted | Notification renders an unavailable state, is not retroactively removed |
| EC-7 | Reference row (city/league) deprecated | Marked inactive, never deleted — FKs depend on it |

## 23.2 Concurrency

| # | Case | Behaviour |
| --- | --- | --- |
| EC-8 | Two users start a conversation simultaneously | Unique index on the ordered participant pair; loser reads the winner's row |
| EC-9 | Same registration email submitted twice | Database unique index is the arbiter; never read-then-write |
| EC-10 | Like double-submitted | Composite PK + `ON CONFLICT DO NOTHING` |
| EC-11 | Post edited while another user comments | Both succeed; comment attaches to the post, not to a content version |
| EC-12 | Post deleted while a comment is in flight | `410 Gone` with an explanatory message |
| EC-13 | Feed page requested while new posts arrive | Keyset pagination is stable — no duplicates, no skips |
| EC-14 | Counter drift | Nightly reconciliation recomputes from source tables |

## 23.3 Content and input

| # | Case | Behaviour |
| --- | --- | --- |
| EC-15 | Mixed Arabic/English content | Full UTF-8 support; per-block direction detection on render |
| EC-16 | Emoji-only post | Valid |
| EC-17 | Whitespace-only post | Rejected after trim |
| EC-18 | 3000-character post | Accepted; clamped with "see more" in feed |
| EC-19 | Corrupt or spoofed image upload | Rejected on magic-byte validation |
| EC-20 | Image with GPS EXIF | Stripped before storage |
| EC-21 | URL in post content | Linkified on render only; never stored as HTML |
| EC-22 | Very long single word (layout break) | CSS `overflow-wrap: anywhere` on all user-content containers |

## 23.4 Account state

| # | Case | Behaviour |
| --- | --- | --- |
| EC-23 | Suspended user's existing conversations | Read-only for the other participant |
| EC-24 | Suspension expires mid-session | Nightly job restores `ACTIVE`; next token refresh reflects it |
| EC-25 | Unverified user attempts to write | 403 with a resend-verification prompt |
| EC-26 | User registers, never completes step 2 | Blocked from all app surfaces except step 2; purged after 30 days if still incomplete |
| EC-27 | Admin suspends themselves | Prevented at the service layer |

## 23.5 Empty and cold-start states

| # | Case | Behaviour |
| --- | --- | --- |
| EC-28 | Feed empty at launch | Pre-seeded content before public launch — non-negotiable |
| EC-29 | New user with no follows | Global feed plus prominent suggested-users module |
| EC-30 | Search returns nothing | Names the most restrictive filter and offers to remove it |
| EC-31 | No conversations yet | Empty state links directly to search |
| EC-32 | No notifications | Encouraging empty state, not a blank panel |
| EC-33 | Profile with zero posts | Show About/Affiliations tabs instead of an empty Posts tab |

---

# 24. Error Handling

## 24.1 Response envelope

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please correct the highlighted fields.",
    "details": [{ "field": "email", "message": "Enter a valid email address." }],
    "correlationId": "req_8f3a2b1c"
  }
}
```

One shape for every error, produced by a global `AllExceptionsFilter`. A correlation id on every response is what makes a user's "it broke" report actionable — without it, support is guesswork.

## 24.2 Status code discipline

| Code | Used for | Not used for |
| --- | --- | --- |
| 400 | Malformed request, failed validation | Authorisation failures |
| 401 | Missing or expired authentication | Insufficient permission |
| 403 | Authenticated but not permitted; unverified email; suspended | Missing token |
| 404 | Resource does not exist, or exists but is invisible to this caller | Permission errors on visible resources |
| 409 | Conflict (duplicate email, duplicate club) | Validation errors |
| 410 | Target was soft-deleted | Never-existed resources |
| 413 | Payload too large | — |
| 422 | Semantically invalid (end date before start date) | Syntax errors |
| 429 | Rate limited — always with `Retry-After` | — |
| 500 | Unexpected server fault — never leaks internals | Anything predictable |

**404-not-403 rule:** for resources the caller may not even know exist (another user's draft, a suspended profile, a conversation they are not part of), return 404 rather than 403. A 403 confirms the resource exists, which is itself an information leak.

## 24.3 Error code catalogue (abbreviated)

| Code | HTTP | Meaning |
| --- | --- | --- |
| `VALIDATION_ERROR` | 400 | Field-level validation failed |
| `INVALID_CREDENTIALS` | 401 | Wrong email or password (never say which) |
| `TOKEN_EXPIRED` | 401 | Access token expired — client should refresh |
| `REFRESH_REUSE_DETECTED` | 401 | Token family revoked; re-login required |
| `EMAIL_NOT_VERIFIED` | 403 | Write action attempted before verification |
| `UNDERAGE_REGISTRATION` | 400 | Submitted `date_of_birth` is below the role's minimum age (12 for players, 18 otherwise) |
| `ACCOUNT_SUSPENDED` | 403 | Includes reason and expiry |
| `FORBIDDEN_RESOURCE` | 403 | Authenticated, not permitted |
| `NOT_FOUND` | 404 | Absent or invisible |
| `RESOURCE_GONE` | 410 | Soft-deleted target |
| `DUPLICATE_RESOURCE` | 409 | Unique constraint violated |
| `FILE_TOO_LARGE` | 413 | Over size limit |
| `UNSUPPORTED_MEDIA` | 415 | Not JPEG/PNG/WebP |
| `RATE_LIMITED` | 429 | Throttled |
| `INTERNAL_ERROR` | 500 | Logged to Sentry with the correlation id |

## 24.4 Client-side handling
`error.message` is an English-only fallback and is never rendered directly — the client always resolves `error.code` through its own EN/AR translation dictionary (Section 9.12), or Arabic users see English errors on every failed request. Field errors render inline, never as a toast — a toast for a form error makes the user hunt for the field. Global errors render as a dismissible banner. 401 triggers exactly one silent refresh-and-retry before redirecting to login with the destination preserved. Network failures trigger exponential backoff with a maximum of 3 retries on idempotent requests only — never automatically retry a POST that creates content. Every form preserves user input on failure; losing a 2,000-character post to a failed request is unforgivable and entirely avoidable.

## 24.5 Logging and alerting
Structured JSON logs with correlation id, user id, route, and duration. **Never log:** passwords, tokens, message content, or full request bodies on auth routes. Sentry captures all 5xx with stack traces and user context (id only, never PII). Alert thresholds: any 5xx spike, error rate above 1% over 5 minutes, p95 latency above 1 s, health-check failure. With a single operator, alert discipline matters more than alert coverage — an alert that fires on noise is an alert that gets muted.

---

# 25. Analytics Requirements

## 25.1 Approach
v1 uses a self-hosted, privacy-respecting analytics tool (Plausible or Umami) plus SQL queries against the production database for product metrics. No Google Analytics, no third-party ad SDKs, no user-level event pipeline. The reason is proportionality: at 1,000 users, the product questions that matter — "do people complete profiles?", "do they come back?", "does anyone message a stranger?" — are all answerable with a dozen SQL queries. A full event-tracking pipeline is a v2 investment that only pays off when there are enough users for cohort analysis to be statistically meaningful.

## 25.2 Events (page-level, anonymous)

| Event | Purpose |
| --- | --- |
| Page views by route | Which surfaces are actually used |
| Registration funnel: start → step 1 → step 2 → verified | The single most important funnel in v1 |
| Post created / comment created | Content production rate |
| Search executed (with filter categories, not values) | Whether search is used and how |
| Conversation started | BG-2 proxy |
| Profile viewed | Discovery volume. Anonymous, page-level — distinct from the removed per-user `PROFILE_VIEWED` notification (Section 9.9); this event never identifies the viewer to the viewed user, only feeds aggregate analytics |

## 25.3 Database-derived metrics (weekly SQL)
Signups by role and week · profile completeness distribution · DAU/WAU/MAU · week-1 and week-4 retention by cohort · posts per active user · likes and comments per post · follows per user · conversations started, and the share between users with no prior follow relationship (**the BG-2 metric**) · median messages per conversation · search-to-profile-view and profile-view-to-message conversion · report volume.

## 25.4 The instrumentation that actually matters
Two measurements justify their implementation cost above all others:
1. **Registration funnel drop-off by step.** If step 2 loses 40% of registrants, that single number changes the product more than anything else in this document.
2. **Cold conversation rate.** It tests assumption A-3 — whether the platform's core premise (that discovery converts into contact) holds in this market. If it is near zero at week 8, the roadmap changes before launch, not after.

## 25.5 Privacy posture
No cross-site tracking, no advertising identifiers, no PII in analytics payloads. Filter *categories* are logged, never filter *values* — knowing that scouts filter by position is a product insight; knowing which specific players a named scout searched for is surveillance. This distinction matters both ethically and, given the target market's sensitivity around recruitment, commercially.

---

# 26. Future Roadmap

## 26.1 v1.0 — Public Launch (Weeks 1–13)

Extended from the original 12 weeks to absorb bilingual EN/AR + RTL (Appendix D, Q-4) without cutting anything else. Nothing else in this table lost scope to pay for it — see the reasoning below the table for exactly where the extra week goes and why it's one week, not more.

| Week | Deliverable | Milestone |
| --- | --- | --- |
| 1 | Repo, Docker Compose, full Prisma schema + migrations (incl. bilingual reference tables), auth (register/login/JWT/refresh, role-aware minimum age), **i18n/RTL foundation** (library choice, translation file structure, logical-CSS convention established as a coding standard from day one), first deploy to Railway + Vercel | Deployed skeleton on day 5 |
| 2 | All six profiles, bilingual: create, view, edit; certifications; affiliations; avatar upload; anonymous profile-view count | Profile layer complete |
| 3 | Posts + global feed, bilingual: keyset pagination + role filter + likes | Content loop closed |
| 4 | Search and filtering (incl. bilingual club-name search) with indexed queries; comments; saved posts; Redis provisioned + reference-data cache; Egypt + Saudi reference data seeded. **Legal consultation (Section 20.7) — must happen this week, not later** | **Contacts review the bilingual registration form** — validates assumption A-4 in the language they'll actually use, before anything is built on top of it |
| 5 | Messaging part 1: conversations, REST message endpoints, history, unread counts | Messaging works without any socket — this ordering is deliberate, see below |
| 6 | Messaging part 2: Socket.IO gateway, Redis adapter, handshake auth, `message:new`, optimistic send, reconnect gap-fill | Real-time send/receive |
| 7 | Messaging part 3, bilingual: typing, presence, delivery states, degraded fallback; follow system; notifications over the same socket | Highest-risk item complete |
| 8 | UI/UX pass on the final design (both languages) + **real usage by contacts, observed not surveyed** — test sockets on real Egyptian mobile networks, in Arabic as well as English | Feature-complete; validates A-1, A-2, A-3 |
| **9 (new)** | **Bilingual & RTL hardening pass** — full visual QA in both directions, mixed-content edge cases, every validation/error message actually localized (not just the happy path), third-party components checked for native RTL support, retested with Arabic-speaking contacts specifically on this dimension. **Accessibility pass (22.4) runs in the same sweep** — same surfaces, same layout work | De-risks the v1-scope decision before it reaches hardening week |
| 10–11 | Fix everything weeks 8–9 exposed; rate limiting; full `class-validator` audit; reporting + admin panel; **Terms, Privacy Policy and Community Guidelines finalised in EN + AR** (9.10, 20.7) | Hardened |
| 12 | Sentry, health checks, auto-restart, backups; manual QA against Section 11 | Operable |
| 13 | Content seeding, soft launch to the contact network, then wider opening | **Public launch** |

Standing rule from the roadmap: if any week slips, priority collapses to auth → profiles → feed → messaging. Polish and secondary features are cut before the four load-bearing systems are touched. Bilingual/RTL work is now embedded in that same protected core, not a separable extra — a shipped feature that only works in English is not what was approved for v1.

**Why one new week, not a bolt-on 5–8 day sprint.** The original PRD costed a *retrofitted* RTL pass at 5–8 days — that number assumed English-only development for 12 weeks, then a translation pass at the end. Building bilingual-first from Week 1 instead avoids that retrofit entirely: every component is translation-aware and RTL-safe as it's built, which is cheaper in total than building English-only and rewriting later (the same argument this document already makes for the Redis adapter and for time-varying affiliations). That embedded cost isn't free, though — it shows up as reduced slack within weeks 2, 3, 4, and 7, the weeks with real frontend surface. Week 9 is the one place that cost is made explicit and dedicated, rather than hidden inside "polish" that quietly never happens.

**Why messaging is split REST-first, then sockets.** Week 5 delivers a fully working messaging feature with no websockets at all. If weeks 6–7 go badly, you launch with a manually-refreshed messaging feature rather than a broken real-time one. Building the socket layer on top of a working REST layer also enforces the architectural rule from 9.8 — the gateway calls a service that already exists and is already tested, so it cannot accidentally become a second write path.

**What was cut to pay for the extra messaging week.** Socket.IO costs roughly one week beyond the polling design. Rather than move the launch date, these P2/P3 items move to v1.1: the suggested-users feed module, single-level comment replies, the profile completeness indicator, and the club members tab. None of them are load-bearing; all of them are additive later. **This is the trade — if you also want these in v1, the launch date moves, and it should not be pretended otherwise.**

## 26.2 v1.1 — Post-launch hardening (Weeks 14–19)

Ordered by priority, and the order is deliberate. Arabic UI + RTL is no longer on this list — it moved into v1 (Section 9.12).

1. **Block user** — the safety gap knowingly shipped in v1. First, unconditionally. Consider alongside it: lightweight admin visibility on conversations where one participant is under 18, given open messaging between adults and minors is also a knowingly shipped v1 gap (Section 29.4, R-19).
2. **Notification aggregation and per-type preferences** — notification fatigue will be visible by now.
3. **Following-only feed tab** — the graph seeded by suggested-users finally gets consumed.
4. **Public profiles with SSR + SEO + OG tags** — turns every shared profile into an acquisition channel.
5. **Google OAuth** — signup friction reduction.
6. **Image attachments in messages**.
7. **Post/content search**.
8. **Cover images, vanity handles**.

## 26.3 v2 — Growth (Months 6–12)
Ranked and trending feeds · repost and quote-post · mentions and hashtags · opportunity/trial posts as a distinct post type · saved searches with alerts · endorsements · email digests and web push · admin analytics dashboard · React Native mobile apps.

## 26.4 v3 — Platform (Year 2+)
Credential verification with federation partners · club recruitment workspace (pipelines, shortlists, notes) · video with cost controls · agent and agency roles · match and performance data integration · public API · monetisation per Section 3.2 · regional expansion.

## 26.5 Technical evolution triggers
Nothing on this list is scheduled. Each is triggered by a measurement:

| Add | Trigger |
| --- | --- |
| Additional backend instances | Socket count per instance above ~2,000, or CPU sustained above 70% |
| Read replica | Read load saturating the primary |
| Elasticsearch | Relevance complaints, not latency complaints |
| Fan-out-on-write feed | Feed read latency degrading beyond index tuning |
| Background job queue | Any synchronous request blocked on slow work |
| Migration off Railway | Cost or control genuinely constraining the business |

Building any of these before its trigger is the most common way small teams spend their runway on infrastructure nobody needed.

---

# 27. MVP Definition

## 27.1 The MVP thesis
The MVP must prove one thing: **that a structured, football-native professional network converts discovery into real professional contact.** Every feature that does not serve that proof is deferred, regardless of how standard it is elsewhere.

## 27.2 In scope for v1.0

**Authentication:** two-step registration with role-specific data · email verification · JWT + rotating refresh tokens · password reset · rate limiting.

**Profiles:** six role-typed profiles · certifications (1:N) · club affiliations with dates (1:N) · avatars · completeness indicator · anonymous profile-view count · club entities and club pages.

**Internationalization:** bilingual EN/AR UI with full RTL (Section 9.12).

**Content:** text posts up to 3000 chars · up to 4 images · edit/soft-delete · likes · comments with single-level replies · saved posts.

**Feed:** global reverse-chronological, keyset-paginated · role filter · suggested-users module.

**Network:** asymmetric follow · follower/following lists.

**Messaging:** 1:1 text over Socket.IO · Redis adapter · conversation list with unread counts · read receipts · delivery states · typing indicators · online presence · reconnect gap-fill · degraded polling fallback.

**Notifications:** six event types · in-app centre · unread badge.

**Discovery:** trigram name search · structured filters across all role fields.

**Trust & safety:** reporting · admin queue · suspend/ban · admin content removal · dashboard counters.

**Caching (Redis):** reference data · unread counts · notification badge counts · rate-limit counters · presence and typing state.

**Operations:** Sentry · health checks · daily backups · Docker Compose local dev (api + postgres + redis) · OpenAPI docs.

## 27.3 Launch readiness gate
v1.0 does not launch unless **all** of the following are true:
- Every P0 acceptance criterion in Section 11 passes.
- A user of each of the six roles can complete the full loop end to end: register → verify → complete profile → post → be found in search → be messaged.
- No known authorisation defect exists (the "user A cannot act on user B's resources" suite is green).
- p95 latency is within Section 21 targets on a database seeded with ≥5,000 synthetic profiles — not on an empty development database.
- Sentry is receiving events and backups have been restore-tested at least once. An untested backup is not a backup.
- **Socket reconnection has been tested by killing the network mid-conversation on a real mobile device, not by refreshing a browser tab.** Zero messages lost, zero duplicated.
- The application still functions with Redis stopped: messages send, feed loads, only presence and typing degrade.
- The feed contains seeded content. An empty first screen is an unrecoverable first impression.
- **The full product works in Arabic with RTL**, not just English (Section 9.12). A v1 that ships English-only has not shipped v1 as scoped.
- **Terms, Privacy Policy, and Community Guidelines are published in both languages**, and the legal consultation in 20.7 has either cleared the 12+ minimum age or produced a change that has been implemented.
- **The moderation path has been exercised at least once end to end** — report filed, queued, actioned, audit row written. A moderation system first used during a real incident is a moderation system that fails during a real incident.
- The four core flows are keyboard-navigable with visible focus (22.4).

## 27.4 What would falsify the MVP
If, 90 days after launch, profile completion is below 50%, week-4 retention is below 25%, and cold conversations are near zero, the thesis is wrong and the correct response is to change the product — most likely toward a club-initiated, directory-style model — rather than to add features to a network nobody is using. Writing this down in advance is what makes it possible to act on it later, when sunk cost makes clear thinking hard.

---

# 28. Out of Scope

## 28.1 Explicitly excluded from v1, with reasoning

| Excluded | Reason | Returns |
| --- | --- | --- |
| **Video uploads** | Storage, transcoding, and bandwidth are the largest cost line in any social product and the budget cannot absorb them. Portfolio links cover the need at zero cost | V3, cost-gated |
| **Ranked / trending / personalised feed** | No engagement signal exists at launch volume; ranking on noise is worse than chronological | V2 |
| **Following-only feed** | Requires a formed follow graph; the graph is being seeded in v1 | V1.1 |
| **Repost / share** | Additional schema, additional feed semantics, additional attribution rules. Copy-link covers 80% of the need | V2 |
| **Mentions and hashtags** | Parsing, indexing, notification routing, and abuse handling for a feature with no user at launch volume | V2 |
| **Google OAuth** | Does not remove step 2, adds account-linking edge cases | V1.1 |
| **Block / mute** | **The most uncomfortable exclusion in this document.** Reporting is the v1 remedy; block is v1.1 item #1 | V1.1 |
| **Email digests, push notifications** | Requires an email service, deliverability work, and unsubscribe compliance | V2 |
| **Groups / communities** | An entirely separate product surface | V2 |
| **Job postings, trials, applications** | The natural next product, but it needs a live network first | V2 |
| **Agent / agency roles** | Sixth role taxonomy is unvalidated; adding a seventh before validation compounds the risk | V2 |
| **Multi-language content translation** (translating one user's post for another) | Distinct from the bilingual UI shipped in v1 (Section 9.12) — that's UI chrome, this is machine-translating content, which is out of scope entirely | — |
| **Mobile native apps** | Responsive web first; the API is already client-agnostic | V2 |
| **Payments, subscriptions, marketplace** | No monetisation before liquidity | V2+ |
| **Elasticsearch, Kubernetes, microservices, job queues** | Solve bottlenecks that do not exist at 1k–10k users | Trigger-based |
| **Feed caching in Redis** | Redis is in v1 for sockets, rate limits, and reference data. Caching the feed adds invalidation complexity for a query that is already fast behind a partial index. Cache what is read-heavy and cheap to invalidate — not the one surface that changes on every write | V2 |
| **Automated content moderation** | Manual review is tractable at this volume | V2 |
| **Data export / full GDPR tooling** | Deletion and anonymisation ship in v1; export does not | V2 |
| **Analytics event pipeline** | SQL plus page analytics answers every v1 question | V2 |

## 28.2 Permanently out of scope
E-commerce and merchandise · match booking or facility reservation · betting, odds, or fantasy football · live match streaming · a general-purpose (non-football) social network · anonymous or pseudonymous accounts (professional identity is the entire premise).

---

# 29. Risks

Scored as Probability × Impact, each with a specific mitigation and a named early-warning signal.

## 29.1 Product and market risks

| ID | Risk | P | I | Mitigation | Early signal |
| --- | --- | --- | --- | --- | --- |
| R-1 | **Cold-start liquidity failure** — the network is empty, so nobody stays | High | Critical | Seed a single dense local network via founder contacts; recruit coaches and clubs before players; pre-seed content before launch | Signups arriving with no second session |
| R-2 | **Cold outreach is culturally rejected** (assumption A-3) | Medium | Critical | Test explicitly in week 8; if it fails, pivot toward club-initiated flows and a directory model | Near-zero conversations between non-connected users |
| R-3 | **Registration step 2 kills conversion** | Medium | High | Measure funnel drop-off from week 1; reduce required fields if drop-off exceeds 30% — do **not** make the step skippable | Step-1-to-step-2 completion below 70% |
| R-4 | **Role taxonomy does not match reality** | Medium | High | Week-4 form review with real contacts, before anything is built on top of it | Repeated requests for unmodelled roles or fields |
| R-5 | **Ghost town feed** — profiles exist, nobody posts | High | High | Recruit coaches and analysts specifically as content producers; founder posts consistently; suggested-users module | Fewer than 5 posts per week |
| R-6 | **Scouts arrive before player density exists** and find thin results | Medium | Medium | Sequence onboarding by region; do not invite scouts until local player density is sufficient | Search sessions ending with zero results |

## 29.2 Execution risks

| ID | Risk | P | I | Mitigation | Early signal |
| --- | --- | --- | --- | --- | --- |
| R-7 | **Solo engineer — no second pair of eyes** | Certain | High | Tests on auth and permissions written in weeks 1–2, not week 12; external code review every few weeks; the acceptance criteria in Section 11 function as a QA script | Bugs found by users that a review would have caught |
| R-8 | **Socket.IO messaging overruns its three weeks** | High | High | REST-first split means week 5 alone produces a shippable messaging feature; sockets are additive on top. Sits mid-plan so overrun eats polish, not launch | Week 6 ends without a working `message:new` round trip |
| R-8b | **Silent message loss on reconnect** — the classic websocket defect | High | Critical | Mandatory `after=` gap-fill on every reconnect; tested by killing the network on a real device, not by refreshing a tab | Any user report of a missing message |
| R-9 | **Scope creep from the original feature brief** | High | High | This document's release tags are contractual; any addition must displace something of equal size | Any unplanned feature entering a sprint |
| R-10 | **Solo engineer unavailable (illness, obligation)** | Medium | Critical | Timeline has no slack — accept that the launch date moves rather than shipping the four core systems half-built | Any week fully lost |
| R-11 | **Perfectionism on UI before the core works** | Medium | Medium | The design pass is scheduled for week 8, deliberately after the core. Polishing flows that will change is rework by definition | Time spent on styling in weeks 1–6 |
| R-11b | **RTL/bilingual work surfaces late, eating the Week 9 buffer** | Medium | Medium | Bilingual-first development from Week 1 (Section 9.12) contains most of the risk, since RTL is never a from-scratch retrofit; Week 9 is a dedicated hardening pass, not the first time RTL is touched. Third-party component RTL gaps are the most likely source of a real overrun | Week 9 QA finding structural layout defects, not cosmetic ones |

## 29.3 Technical risks

| ID | Risk | P | I | Mitigation | Early signal |
| --- | --- | --- | --- | --- | --- |
| R-12 | **Schema change required after launch** | Medium | High | The 3NF work is already done; the two known deltas (`post_images`, `post_type`) are in v1 | Any modelling question with no clean answer |
| R-13 | **Socket connections exceed a single instance** | Low | Medium | Redis adapter present from day one, so scaling out is config not refactor; client pinned to the websocket transport to avoid sticky-session requirements | Socket count above ~2,000 or sustained CPU above 70% |
| R-13b | **Redis becomes a single point of failure** | Medium | High | Messages persist to Postgres and emit after; the socket layer must not hard-depend on Redis for delivery. Redis down = presence and typing degrade, nothing breaks | Any incident where a Redis blip takes messaging down |
| R-14 | **N+1 queries in the feed** | High | Medium | Explicit batched loading; `EXPLAIN ANALYZE` on seeded data before shipping | Feed latency growing with page size |
| R-15 | **Authorisation defect (IDOR)** | Medium | Critical | Owner resolved from JWT only; dedicated cross-user test suite; global default-protected guards | Any endpoint accepting a user id in its body |
| R-16 | **Image storage costs escalate** | Low | Medium | Client-side resize is mandatory; R2 has no egress fees; monitor bucket size monthly | R2 storage growing faster than user count |

## 29.4 Trust and safety risks

| ID | Risk | P | I | Mitigation | Early signal |
| --- | --- | --- | --- | --- | --- |
| R-17 | **Harassment with no block feature** | Medium | High | Reporting plus fast manual action in v1; block is v1.1 item #1; watch actively during week 8 | Any harassment report |
| R-18 | **Fake agents and scam accounts** — endemic in football | High | High | Email verification gate; reporting; `is_verified` infrastructure ready for v2 | Reports of impersonation or solicitation |
| R-19 | **Minors on the platform, with fully open messaging** | Medium | **Critical** | Minimum age is role-aware: 12 for players, 18 for every other role (Appendix D, Q-1) — **not** a uniform 16+ gate. Messaging between any two users, including an adult and a 12–17-year-old player, is **fully open in v1 with no restriction** — a conscious founder decision (Appendix D), not an oversight. No location precision beyond city; EXIF stripped from all images. Reporting is the only safeguard that exists. **Consider, without changing v1 scope:** lightweight admin visibility on conversations where one participant is under 18, as a cheap V1.1 addition that doesn't require restricting the conversation itself (added to the V1.1 priority list, Section 26.2, item 1) | Any report involving a user under 18 contacted inappropriately by an adult; any platform-policy or legal requirement mandating stronger protection |
| R-20 | **Moderation exceeds solo capacity** | Medium | Medium | Coarse, fast admin tools; report rate limits; automated classification at >50 reports/week | Report backlog older than 48 hours |

---

# 30. Success Metrics

## 30.1 North Star
**Weekly Meaningful Connections** — the count of conversations per week containing at least three messages exchanged in both directions, between users who were not already connected.

This is the North Star because it is the only metric that cannot be gamed by vanity behaviour. Signups measure marketing; posts measure content supply; likes measure habit. Only a two-sided exchange between strangers proves the platform created professional value that did not previously exist — which is precisely the claim in Section 4.

## 30.2 Launch targets (90 days post-launch)

| Metric | Target | Floor |
| --- | --- | --- |
| Registered users | 500 | 300 |
| Profile completion (all required role fields + avatar) | 65% | 50% |
| Role distribution — no role below | 5% of base | — |
| Week-1 retention | 60% | 45% |
| Week-4 retention | 40% | 25% |
| DAU / MAU | 20% | 12% |
| Posts per week | 100 | 40 |
| Users posting at least once | 30% | 20% |
| Search sessions per active user per week | 2 | 1 |
| Search → profile view conversion | 40% | 25% |
| Profile view → message conversion | 8% | 4% |
| **Cold conversations initiated (BG-2)** | 60 | 25 |
| **Weekly Meaningful Connections (North Star)** | 15/week by day 90 | 5/week |
| Reports per 100 users | < 2 | < 5 |
| Uptime | 99.5% | 99.0% |
| API p95 | < 300 ms | < 500 ms |

Falling below a floor triggers a documented review, not an incremental feature — the response to missing retention is to find out why people left, not to ship a notification.

## 30.3 Metric hierarchy

| Layer | Metrics | Question answered |
| --- | --- | --- |
| **Acquisition** | Signups by role, source, funnel completion | Can we get the right people in? |
| **Activation** | Profile completeness, first post, first follow, first search | Do they set themselves up to be found? |
| **Engagement** | DAU/MAU, posts, comments, sessions/week | Is there a reason to return? |
| **Value** | Cold conversations, Meaningful Connections, search→message conversion | Does the platform create professional value? |
| **Retention** | Week-1 / week-4 / month-3 cohort retention | Does the value persist? |
| **Health** | Uptime, p95, error rate, report rate | Is it operable and safe? |

## 30.4 Anti-metrics — deliberately not optimised
Time on site (a professional network should be efficient, not sticky) · page views (a feed can inflate this trivially) · total likes (cheap and gameable) · raw signup count without activation (the most misleading number available to an early-stage founder).

## 30.5 Review cadence
Weekly during weeks 1–12 (funnel, error rate, roadmap adherence). Weekly for the first 90 days post-launch against the table in 30.2. A full product review at day 90 that explicitly tests assumptions A-1 through A-5 from Section 4.5 and either confirms the thesis or triggers the pivot described in 27.4.

---

# Appendix A — Data Model Summary

## A.1 Tables

**Reference:** `countries`, `cities`, `leagues`, `clubs` — each with bilingual `name_en`/`name_ar` (Section 9.12)
**Identity:** `users`, `player_profiles`, `coach_profiles`, `scout_profiles`, `analyst_profiles`, `therapist_profiles`, `club_admin_profiles`, `admin_profiles`
**Career:** `certifications`, `club_affiliations`
**Content:** `posts`, `post_images`*, `post_likes`, `comments`, `saved_posts`
**Graph:** `follows`
**Messaging:** `conversations`, `messages` (with `delivered_at`)
**Signals:** `notifications`, `profile_views`†
**Governance:** `reports`, `admin_actions`, `refresh_tokens`

\* New in the original PRD — see A.3.
† New in this revision (v1.1) — see A.3.

## A.2 Key constraints

| Constraint | Table | Purpose |
| --- | --- | --- |
| PK = FK to `users.id` | All six profile tables | Enforces 1:1 structurally |
| Unique `(name_en, country_id)` | `clubs` | Prevents duplicate club entities |
| Unique `club_id` | `club_admin_profiles` | One admin per club in v1 |
| Composite PK `(user_id, post_id)` | `post_likes`, `saved_posts` | Idempotent by construction |
| Composite PK `(follower_id, following_id)` | `follows` | No duplicate follows |
| `CHECK follower_id <> following_id` | `follows` | No self-follow |
| `CHECK participant_a_id < participant_b_id` + unique pair | `conversations` | One conversation per pair, structurally |
| Unique `(post_id, position)` | `post_images` | Deterministic image ordering |
| `end_date > start_date` | `club_affiliations` | Temporal sanity |

## A.3 Deltas from the previously documented schema

| Change | Reason |
| --- | --- |
| **Add `post_images`** | Multiple images per post. Storing URLs delimited in one column would repeat the 1NF violation already corrected for `former_clubs` |
| **Add `post_type` enum on `posts`** | Single value at launch; adding a discriminator to a large table later is a far more disruptive migration |
| **Add `parent_comment_id` on `comments`** | Single-level replies |
| **Add `refresh_tokens`** | Token rotation and reuse detection |
| **Add `reports` and `admin_actions`** | Moderation and audit trail |
| **Confirm `is_verified` on `certifications`** | Unused in v1; required for v2 verification, and adding it now costs nothing |
| **Add `delivered_at` on `messages`** | Distinguishes delivered from read; meaningful only with sockets |
| **Add `last_seen_at` on `users`** | Presence must survive a Redis flush |
| **Add `date_of_birth` as required (was conditional) on `users`** | Role-aware minimum age (12 for players, 18 otherwise) cannot be enforced without it at registration |
| **Add `name_en`/`name_ar` (and `short_name_en`/`short_name_ar` on `clubs`) in place of `name`/`short_name`, on all four reference tables** | Bilingual UI moved into v1; proper nouns are data, not fixed enums (Section 9.12) |
| **Add `profile_views(id, viewer_id, viewed_user_id, viewed_at)`** | Replaces the `PROFILE_VIEWED` notification type; supports an anonymous, rolling-window view count instead of an identity-revealing per-view notification (Appendix D, Q-5) |
| **Remove `PROFILE_VIEWED` from `notification_type`** | Same reason — no per-view notification exists in this design |

## A.4 Documented 3NF exceptions

| Denormalisation | Justification | Maintenance |
| --- | --- | --- |
| `posts.likes_count`, `posts.comments_count` | Feed reads these per row; `COUNT(*)` per post is the most predictable performance failure in the product | Database triggers, plus nightly reconciliation |
| `users.followers_count`, `users.following_count` | Same, on every profile view | Trigger, same transaction as the follow |
| `conversations.last_message_at` | Conversation list sorts on it; the alternative is a correlated subquery per row | Trigger on message insert |
| `notifications.entity_id` without FK | Genuinely polymorphic and ephemeral (90-day retention); typed FK columns or per-type tables cost more than they return | Resolved at read time with a graceful fallback |

Triggers rather than application code, in every case, because a trigger cannot be bypassed by a second write path — and a second write path always eventually appears.

---

# Appendix B — API Surface Summary

All routes prefixed `/api/v1`. Full OpenAPI generated by `@nestjs/swagger`.

| Group | Routes |
| --- | --- |
| Auth | `POST /auth/register`, `/auth/register/profile`, `/auth/verify-email`, `/auth/resend-verification`, `/auth/login`, `/auth/refresh`, `/auth/logout`, `/auth/forgot-password`, `/auth/reset-password`; `GET /auth/me` |
| Users | `GET /users/:id`, `/users/:id/posts`, `/users/:id/followers`, `/users/:id/following`; `PATCH /users/me`, `/users/me/profile`; `POST /users/me/avatar/presign` |
| Certifications | `GET/POST /users/me/certifications`; `PATCH/DELETE /users/me/certifications/:id` |
| Affiliations | `GET /users/:id/affiliations`; `POST /users/me/affiliations`; `PATCH/DELETE /users/me/affiliations/:id` |
| Clubs | `GET /clubs`, `/clubs/:id`, `/clubs/:id/members`, `/clubs/:id/posts`; `PATCH /clubs/:id` |
| Posts | `POST /posts`; `GET/PATCH/DELETE /posts/:id`; `POST /posts/images/presign` |
| Feed | `GET /feed?cursor=&role=`; `GET /feed/suggested-users` |
| Engagement | `POST/DELETE /posts/:id/like`, `/posts/:id/save`; `GET/POST /posts/:id/comments`; `PATCH/DELETE /comments/:id`; `GET /users/me/saved` |
| Follow | `POST/DELETE /users/:id/follow` |
| Messaging (REST) | `GET/POST /conversations`; `GET/POST /conversations/:id/messages?before=&after=`; `POST /conversations/:id/read` |
| Messaging (socket) | C→S `message:send`, `message:read`, `typing:start`, `typing:stop`; S→C `message:new`, `message:delivered`, `message:read`, `typing`, `presence:update`, `notification:new`, `error` |
| Notifications | `GET /notifications`; `GET /notifications/unread-count`; `POST /notifications/:id/read`, `/notifications/read-all` |
| Search | `GET /search/users?q=&role=&filters...` |
| Reference | `GET /reference/countries`, `/cities`, `/leagues`, `/clubs`, `/positions` |
| Reports | `POST /reports` |
| Admin | `GET /admin/dashboard`, `/admin/reports`, `/admin/users`; `PATCH /admin/reports/:id`, `/admin/users/:id/status`; `DELETE /admin/posts/:id`, `/admin/comments/:id` |

---

# Appendix C — Enumerations

| Enum | Values |
| --- | --- |
| `user_role` | PLAYER, COACH, SCOUT, ANALYST, PHYSICAL_THERAPIST, CLUB_ADMIN |
| `user_status` | PENDING_VERIFICATION, PENDING_PROFILE, ACTIVE, SUSPENDED, BANNED, DELETED |
| `player_position` | GK, CB, LB, RB, LWB, RWB, CDM, CM, CAM, LM, RM, LW, RW, CF, ST |
| `preferred_foot` | LEFT, RIGHT, BOTH |
| `league_level` | PROFESSIONAL_1, PROFESSIONAL_2, SEMI_PRO, AMATEUR, YOUTH, UNIVERSITY |
| `coach_type` | HEAD, ASSISTANT, GOALKEEPING, FITNESS, YOUTH |
| `scout_type` | CLUB, INDEPENDENT, AGENCY |
| `analyst_type` | VIDEO, DATA, TACTICAL, OPPOSITION |
| `admin_level` | MODERATOR, SUPER_ADMIN |
| `post_type` | STANDARD *(v1)*; OPPORTUNITY, ANNOUNCEMENT *(v2)* |
| `notification_type` | POST_LIKED, POST_COMMENTED, COMMENT_REPLIED, NEW_FOLLOWER, NEW_MESSAGE, CONTENT_REMOVED, ACCOUNT_SUSPENDED |
| `report_reason` | SPAM, HARASSMENT, IMPERSONATION, INAPPROPRIATE_CONTENT, FAKE_ACCOUNT, OTHER |
| `report_status` | OPEN, UNDER_REVIEW, RESOLVED_ACTION_TAKEN, RESOLVED_NO_ACTION |

---

# Appendix D — Resolved Product Decisions

All six items below were open questions in PRD v1.0. Each is now a founder decision, recorded with reasoning rather than silently folded into the document — an investor or future collaborator should be able to see what was asked and why it was decided this way, not just the resulting rule.

| # | Question | Decision | Reasoning | Propagated to |
| --- | --- | --- | --- | --- |
| Q-1 | Is 16 the right minimum age? | **Role-aware, not uniform: 12 for players, 18 for every other role.** | Youth academy players are a real, valuable segment — exactly who benefits most from scout visibility. Other roles require professional standing that doesn't meaningfully exist below adulthood. This raises, not lowers, the safeguarding bar: see the R-19 update. | 7.3, 9.1, 24.3, 29.4 (R-19) |
| Q-2 | Should affiliations be self-asserted or invite-based? | **Self-asserted.** No change from the original default. | Matches the existing schema design; invite-based claiming is a verification layer that belongs in V2, not a v1 blocker. | No change |
| Q-3 | Which league/club dataset seeds the reference tables? | **Egypt + Saudi Arabia at launch.** MENA-wide, then global, in future versions. | Reference data is broader than v1's actual go-to-market. Saudi clubs/leagues exist in the platform from day one at zero extra architectural cost (same schema, more seed rows), but the founder's real contact network and 90-day success metrics stay Egypt-first — this is a hedge against future friction, not a GTM expansion. | 5.1, 5.3, 9.3 |
| Q-4 | Does English-only UI block adoption enough to justify RTL in v1? | **Yes. Full bilingual EN/AR + RTL moves into v1**, schedule extended from 12 to 13 weeks to absorb it without cutting anything else. | Founder's explicit call, weighed against the resulting schedule cost. Building bilingual-first from Week 1 is cheaper in total than the originally-planned V1.1 retrofit would have been — the retrofit estimate (5–8 days) was itself the argument for why this shouldn't be bolted on later. | 5.3, 9.12 (new section), 26.1, 26.2, 28.1 |
| Q-5 | Should profile-view notifications be opt-out from launch? | **Stronger than opt-out: viewer identity is never exposed, to anyone, at any point.** Redesigned as an anonymous aggregate count instead of a per-view notification with a buried toggle. | An opt-out only protects users who find the toggle. Removing the identity-revealing mechanism at the root protects everyone by default, and still preserves the engagement signal (Persona 1 / Ahmed) that motivated the original feature. | 9.2 (FR-PROF-8), 9.9, 16.1, 16.2, 20.5, Appendix A/C |
| Q-6 | Should scouts see privileged data ordinary users can't? | **Deferred to V2.** No change from the original default. | No new information changes this; revisit only once a privacy model exists to support it responsibly. | No change |

---

# Appendix E — Redis Usage Policy

Redis is in v1 for four purposes. Anything outside this list requires a documented justification, because an under-specified cache is how correctness bugs enter a system that was previously correct.

| Use | Key pattern | TTL | Invalidation | Notes |
| --- | --- | --- | --- | --- |
| Socket.IO pub/sub | Managed by `@socket.io/redis-adapter` | — | — | In place from day one so scaling out is config, not refactor |
| Presence | `presence:{userId}` (connection counter) | 45 s | Heartbeat refresh every 30 s | Counter not boolean, so multi-tab works |
| Rate limiting | `throttle:{scope}:{id}` | Window length | Automatic | Shared across instances |
| Reference data | `ref:countries`, `ref:cities:{countryId}`, `ref:leagues`, `ref:clubs` | 24 h | Explicit bust on admin write | Highest-value cache in the system: read on every registration and search, written almost never |
| Unread counts | `unread:{userId}` | 60 s | Bust on message read | Cheap to recompute, so a short TTL is safer than precise invalidation |
| Notification badge count | `notif:unread:{userId}` | 60 s | Bust on read | Same reasoning |

## Caching rules

1. **Cache read-heavy data that is either immutable or cheap to invalidate.** Reference tables qualify perfectly. The feed does not — it changes on every write, and a stale feed is a visible bug.
2. **TTL first, explicit invalidation second.** A short TTL bounds the blast radius of any invalidation you forget. Relying solely on explicit busting means one missed call produces permanently wrong data.
3. **Never cache authorisation decisions.** A cached permission is a stale permission, and a stale permission is a security defect.
4. **Postgres remains the source of truth for everything durable.** Presence is the only state that lives in Redis alone, and it is deliberately disposable — `users.last_seen_at` is the durable record.
5. **The application must run correctly with Redis stopped.** Degrade presence, typing, and cache hit rates; never degrade message delivery, auth, or the feed. Verify this in the launch readiness check (27.3).
6. **Cache keys are namespaced and versioned** (`v1:ref:clubs`) so a schema change can invalidate a whole class of keys by bumping the prefix rather than scanning.

## What is deliberately not cached in v1
Feed pages · search results · profile objects · post objects · session or auth state. Each is either fast enough behind an index or too invalidation-sensitive to be worth it at this scale. Revisit only when a specific query shows up as slow in production telemetry — never speculatively.

---

---

# Appendix F — Decision Index

This document makes roughly two dozen consequential decisions, each argued in the section where it is relevant. That is correct for reading but poor for auditing: there is no single place to see what was decided and why. This index is that place. It exists because the most expensive failure mode for a solo project is not making a wrong decision — it is silently reversing a right one six weeks later, having forgotten the reasoning.

| # | Decision | Rejected alternative | Core reason | Section |
| --- | --- | --- | --- | --- |
| D-01 | Single `users` table + six role extension tables | One wide table with nullable role columns; JSONB `profile_data` | Structural guarantees and indexability; ~35 mostly-null columns on the hottest table is unreadable and unenforceable | 7.2 |
| D-02 | One role per user, permanently | Multi-role accounts | Every query, permission check, and UI surface simplifies; the demand is unvalidated | 7.1 |
| D-03 | Clubs are independent entities, not owned by admin accounts | Club data on `club_admin_profiles` | Deleting an admin would destroy club history and every affiliation referencing it — a textbook delete anomaly | 9.3, 13.1 |
| D-04 | Reverse-chronological feed | Ranked feed | No engagement signal exists at launch to rank on; ranking without data is superstition. Transition criteria defined rather than assumed | 18.1, 18.4 |
| D-05 | Keyset (cursor) pagination | `OFFSET` | `OFFSET` degrades linearly and skips/duplicates rows under concurrent inserts — a feed is the worst case for it | 18.1, 21.2 |
| D-06 | Postgres `pg_trgm` for search | Elasticsearch | A second datastore to run, sync and pay for, solving a relevance problem that does not exist below ~100k profiles. Trigram also handles Arabic/Latin transliteration variance | 9.10, 19.2 |
| D-07 | Socket.IO + Redis adapter in v1 | HTTP polling; sockets deferred to V1.1 | Real-time is the bar WhatsApp set for these users; the Redis adapter avoids a single-instance dead end. Paid for by deferring four V1.1 items | 3.3, 17.5 |
| D-08 | Messaging built REST-first, sockets second | Sockets first | Week 5 yields a working feature; if weeks 6–7 fail, launch degrades rather than breaks. Also structurally prevents the gateway becoming a second write path | 26.1 |
| D-09 | Trigger-maintained cached counters | Application-code increments; `COUNT(*)` on read | A trigger cannot be bypassed by a second write path, and a second write path always eventually appears | A.4 |
| D-10 | `notifications.entity_id` without FK | Typed FK columns; per-type tables | Genuinely polymorphic and ephemeral (90-day retention); a documented 3NF exception rather than an accident | A.4 |
| D-11 | Images only, no video | Video posts | The single largest cost line in any social product; one minute of transcoded video exceeds a thousand profile images | 3.3 |
| D-12 | Cloudflare R2 | S3 + CloudFront | Zero egress fees, and egress dominates variable cost for a read-mostly image product | 3.3 |
| D-13 | Redis included, for three simultaneous uses | No Redis | Socket pub/sub, cross-instance rate limiting, and reference caching together justify the operational surface; any one alone would not | 3.3, Appendix E |
| D-14 | Three Clean Architecture rules, not full hexagonal | Ports/adapters, CQRS, separate domain package | Layering discipline, not layer count, prevents spaghetti; the rest costs a solo engineer more than it returns | 22.1 |
| D-15 | Role-aware minimum age: 12 players, 18 others | Uniform 16+ | Academy players are the segment that benefits most from scout visibility; other roles require adult professional standing | 9.1, D Q-1 |
| D-16 | Messaging with minors fully open | Restricted adult→minor contact | Founder decision, accepted consciously with a 24h minor-report SLA as counterweight — not an oversight | 29.4 R-19, 9.10 |
| D-17 | Anonymous profile-view count | Per-view notification naming the viewer; opt-out toggle | An opt-out only protects users who find it; removing the identity-revealing mechanism protects everyone by default while preserving the engagement signal | 9.2, D Q-5 |
| D-18 | Bilingual EN/AR + RTL in v1 | English-only UI, RTL in V1.1 | Retrofitting RTL costs more than building bilingual-first; schedule extended one week rather than cutting scope | 9.12, D Q-4 |
| D-19 | Explicit `name_en`/`name_ar` columns | Generic polymorphic `translations` table | Two languages, four tables — explicit columns keep type safety and indexability; revisit at a third language | 9.12 |
| D-20 | Error `code` translated client-side; backend stays locale-agnostic | Locale-aware backend messages | One decision avoids locale-awareness across the entire API | 9.12, 24.1 |
| D-21 | Egypt + Saudi reference data; Egypt-only go-to-market | Egypt-only data; or Saudi as a second launch market | Removes future friction at zero architectural cost without diluting the market the founder can actually service | 5.1, D Q-3 |
| D-22 | Self-asserted club affiliations | Club-invite verification | Verification is a V2 layer, not a v1 blocker | D Q-2 |
| D-23 | Asymmetric testing — heavy on silent failures, light elsewhere | Uniform coverage target | Coverage percentage is trivially gameable; authorisation and reconnect bugs are silent, styling bugs are loud | 22.3 |
| D-24 | Accessibility in v1, scoped to four core flows | Full audited AA; or defer entirely | Shares almost all its cost with the Week 9 RTL layout pass; retrofitting is the same rewrite argument as RTL | 22.4 |
| D-25 | No block feature at launch | Block in v1 | The most uncomfortable exclusion in this document. Reporting is the v1 remedy; block is V1.1 item #1, unconditionally | 28.1, 26.2 |

**How to use this index.** Before reversing any decision above, read the rejected alternative and the reason. If the reason still holds, the reversal is scope creep wearing a technical costume. If the reason no longer holds — because scale, data, or the market changed — record the new decision here with the same discipline.

---

# Appendix G — Glossary

Two vocabularies collide in this product: football and software. A reader fluent in one is rarely fluent in the other, and this document assumes both.

## Football domain

| Term | Meaning in this product |
| --- | --- |
| **Academy** | A club's youth development structure. The source of the 12–17 player cohort (D-15) |
| **Affiliation** | A time-bounded relationship between a user and a club — current or historical. Modelled with `start_date`/`end_date` rather than a single "current club" field, because careers are sequences, not states |
| **Cap** | An appearance for a national team. Not modelled in v1 |
| **Licence (UEFA/CAF A, B, Pro)** | Formal coaching qualifications. Stored as `certifications`; `is_verified` exists but is unused at launch |
| **Preferred foot** | Left / right / both. A structured filter field, not free text — the kind of attribute that makes structured profiles worth the schema cost |
| **Scout** | A professional who identifies and evaluates players for a club. Persona 3; the demand side of the platform's two-sided market |
| **Trial** | A tryout with a club. **The primary scam vector** — no legitimate trial requires an upfront fee, and the platform states this explicitly (9.10) |

## Platform and engineering

| Term | Meaning in this product |
| --- | --- |
| **3NF** | Third Normal Form. Every non-key attribute depends on the key, the whole key, and nothing but the key. Two exceptions are documented deliberately in A.4 |
| **Activation** | A registered user who completes a profile and performs one social action. Registration alone is not activation |
| **Cold start** | The two-sided liquidity problem: scouts are worthless without players and vice versa. Addressed by dense local seeding, not broad acquisition (1.5) |
| **Delete anomaly** | Losing unrelated data as a side effect of a deletion. The specific anomaly D-03 exists to prevent |
| **Keyset pagination** | Paginating by "rows after this cursor" rather than by offset. Stable under concurrent inserts (D-05) |
| **Liquidity** | Enough users on both sides that a search returns useful results. The real launch bar, not registration count |
| **North Star metric** | The single number best correlated with delivered value. Here: conversations started between users who did not previously know each other (30.1) |
| **RTL** | Right-to-left layout, required for Arabic. Distinct from translation — mirrors layout, not just text (9.12) |
| **Trigram (`pg_trgm`)** | Postgres fuzzy matching on three-character sequences. Tolerates "Mohamed"/"Mohammed"/"Muhammad" (D-06) |
| **V1 / V1.1 / V2** | Release markers used throughout. V1 = launch, V1.1 = weeks 14–19, V2 = months 6–12. The tagging exists to enforce scope discipline on a solo developer |

---

*End of document.*
