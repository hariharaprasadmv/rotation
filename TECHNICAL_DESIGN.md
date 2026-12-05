# Technical Design: Rotation V1

**Status:** Proposed architecture; React + TypeScript + Vite scaffold created
**Product requirements:** [PRODUCT.md](./PRODUCT.md)  
**User workflows:** [USER_JOURNEYS.md](./USER_JOURNEYS.md)

## Goals and constraints

- Deliver a responsive mobile website, not a native app or installable PWA in v1.
- Keep group data private and enforce permissions in the database, not only in the UI.
- Support simultaneous games on multiple courts and maintain reliable participation and shuttle history.
- Keep the initial system small enough to build and learn incrementally while leaving room for more sports formats later.

## Proposed stack

| Area | Recommendation | Purpose |
|---|---|---|
| Web client | React, TypeScript, and Vite | Mobile-first client with static production output |
| Authentication and database | Supabase Auth and PostgreSQL | User identity, relational data, and database-enforced access policies |
| Hosting | Netlify | Production site, preview deployments, and environment configuration |
| Source control and CI | GitHub, with GitHub Actions | Reviewable changes and automated checks |

These are recommendations, not irreversible commitments. The repository currently has no application scaffold, so the framework should be confirmed before installing dependencies.

## High-level architecture

```text
Mobile browser
    |
    | HTTPS, Supabase client using public project URL and publishable/anon key
    v
Netlify static web app  ------> Supabase Auth
    |                              |
    +----------------------------> PostgreSQL with Row Level Security
                                   |
                                   +-- Transactional database functions or Edge Functions
                                       for invite redemption and coordinated assignments

GitHub pull request -> checks and review -> Netlify preview deployment
GitHub main branch  -> checks -> Netlify production deployment
```

The browser must never receive a Supabase service-role key. Store secrets only in the service that needs them, and keep production and non-production credentials separate.

## Data model outline

Use normalized relational tables and foreign keys. Names below are conceptual; exact columns and constraints belong in migrations.

- `profiles`: application profile associated with a Supabase Auth user.
- `groups`: group name and owner.
- `group_memberships`: group, user, role (`owner`, `admin`, or `member`), self-assessed level, and organizer-set working level.
- `group_invites`: group, creator, hashed token, creation/expiry/revocation timestamps, and redemption metadata.
- `sessions`: group, date/time, venue, notes, and lifecycle status.
- `session_attendance`: session, member, availability response, and actual attendance.
- `courts`: session and court label/order.
- `games`: session, court, sequence/status, and relevant timestamps.
- `game_players`: game and participating group members.
- `ability_feedback`: group, submitter, rated member, level, and timestamps.
- `shuttle_assignments`: game, assigned member, actual contributor (nullable), and outcome (`pending`, `brought`, or `none_brought`).

Game counts and actual shuttle contribution counts should initially be derived from recorded participation and shuttle rows, not maintained as duplicated counters. This avoids drift when organizers correct records. Add indexes for common access paths such as group membership, sessions by group, attendance by session, games by court/session, and history by member.

## Security and authorization

- Enable Row Level Security (RLS) on all tables containing group data.
- A user may read group data only when they are a member of that group, subject to private-field rules.
- Only the owner/admin can manage group membership, courts, sessions, and game records.
- Members may update their own availability and self-assessment; peer feedback is readable only by the owner/admin.
- Validate that feedback submitters and rated members belong to the same group.
- Enforce membership and role checks in database policies or trusted server-side functions; UI checks are only for usability.
- Store only a hash of each invitation token. Validate expiry and revocation when accepting an invite, and add membership atomically.
- Limit invite redemption to the intended group and prevent revoked/expired tokens from being used.
- Do not expose private feedback or service credentials in client-side bundles, logs, or analytics.

## Transactional rules

Some operations need a server-side transaction so concurrent organizers cannot create inconsistent data:

- Accepting an invite and creating group membership.
- Creating a game and its four player assignments, while rejecting players already in another overlapping active game.
- Assigning a shuttle-bringer from attending members with the fewest recorded actual contributions and randomizing ties.
- Recording or correcting the assigned and actual shuttle contributor.

Implement these through carefully permissioned PostgreSQL functions or Supabase Edge Functions; choose the smallest option that meets the RLS and transaction requirements. Never trust a client-provided group ID, role, contribution count, or eligibility list without validating it server-side.

## Local development and environments

- Keep database schema changes in version-controlled migrations.
- Use a non-production Supabase project for development and previews; use a separate production project.
- Configure local, preview, and production environment variables independently.
- Keep `.env` files and all service secrets out of Git.
- Start with ordinary database queries and refresh behavior. Add realtime subscriptions only if courtside workflows prove they need them.
- Treat offline write support as out of scope for v1; show clear errors and preserve unsaved user input when requests fail.

## CI, review, and deployment

1. Work on a feature branch and open a pull request.
2. GitHub Actions runs formatting/lint, type-checking, tests, and a production build.
3. Netlify creates a preview deployment for review on a mobile-sized viewport.
4. Merge to the protected `main` branch only after checks pass and the preview is accepted.
5. Netlify deploys `main` to production using production-only environment variables.
6. Apply reviewed database migrations in a controlled order; do not rely on manual schema edits in the production dashboard.

## Test strategy

- **Unit tests:** availability transitions, ability-level validation, shuttle tie-breaking, and history calculations.
- **Database tests:** RLS access boundaries, invite expiry/revocation, membership roles, and transactional game constraints.
- **Integration tests:** group invite/join, availability-to-attendance, game recording, corrections, and shuttle contribution history.
- **End-to-end tests:** primary organizer and member journeys at mobile and desktop viewport sizes.
- **Release checks:** production environment configuration, migrations, privacy policy, error visibility, and backup/recovery expectations.

## Implementation sequence

1. Confirm this stack and decisions in the workflow-validation list in `USER_JOURNEYS.md`.
2. Scaffold the client, formatting/type checks, GitHub workflow, and Netlify preview deployment; add focused tests with the first application behavior.
3. Add Supabase environments, migrations, authentication, private groups, membership, invitations, and RLS tests.
4. Build session creation, availability, attendance, courts, games, and participation history.
5. Add ability feedback, shuttle assignment/actual-contribution recording, corrections, and group history views.
6. Complete end-to-end testing, accessibility and privacy review, production setup, and launch checklist.

## Launch readiness

Before general release, decide and publish privacy and terms information, provide a way to remove an account or request group-data deletion, establish support/contact handling, verify production database backups, and test that cross-group access is denied.
