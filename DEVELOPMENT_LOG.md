# ABHMS v2.0 — Development Log

## 2026-12-01 — Continuous integration

### Completed
- Added `.github/workflows/ci.yml` to run frontend dependency installation, TypeScript checking, and production build.
- Added backend Maven test and package jobs using Java 21.
- Aligned `@vitejs/plugin-react` with the current Vite 8 release line.

### Verification
- Added a real JUnit unit test for the health controller response.
- GitHub Actions run `46645554267` completed with conclusion `success` against commit `4dd0ae3d6424e3096e9b809d3a9315b818286b3d`.
- Frontend dependency installation, TypeScript typecheck, and Vite production build passed.
- Backend Maven test (including the health controller unit test) and package passed.
- This CI run does not start PostgreSQL or verify a live HTTP request; database connectivity and browser/API runtime checks remain pending.


This file records verified project actions and decisions. New entries must distinguish completed work from proposals and pending checks.

## 2026-12-01 — Initial full-stack foundation

### Completed
- Project owner approved React 18 + TypeScript + Vite 8, Java 21 + Spring Boot 4.2, PostgreSQL 17, REST, Spring Data JPA, Flyway, and Spring Security.
- Recorded the approved decision in `ARCHITECTURE.md` and `docs/decisions/ADR-0001-approved-technology-stack.md`.
- Added frontend package/build configuration and a minimal responsive public landing page.
- Added initial routes for public, owner, applicant, and tenant experiences.
- Added the Spring Boot API application entry point and a health endpoint at `GET /api/health`.
- Added a default-deny Spring Security filter chain: only health endpoints are public; unfinished API routes are denied.
- Added PostgreSQL/Flyway environment configuration and a Docker Compose PostgreSQL service.
- Updated the root README with setup instructions and the current implementation boundary.
- Preserved the legacy root `index.html` prototype without modification.

### Files and directories created
- `frontend/` — React + TypeScript + Vite application foundation.
- `backend/` — Spring Boot REST API foundation.
- `docker-compose.yml` — local PostgreSQL service.
- `.env.example`, `.gitignore`, `ARCHITECTURE.md`, and ADR-0001.

### Verification status
- GitHub confirms the files were committed to `development`.
- No Node.js install, TypeScript check, Vite production build, Maven build, automated test, Docker startup, API request, or browser runtime test was executed in this environment.
- Build and runtime status therefore remain **PENDING**.
- A local dependency lockfile has not yet been generated.

### Known implementation boundary
- The portal routes are placeholders, not authenticated portals.
- No user, room, applicant, reservation, tenant, agreement, charge, payment, utility, or audit entities have been implemented in the new backend.
- PostgreSQL connection settings are present, but database startup and Flyway connectivity have not been tested.
- Security is intentionally default-deny until authentication and authorization are implemented.
- The legacy prototype remains unchanged on this branch.

## 2026-12-01 — Project inheritance and repository baseline

### Completed
- Reconnected to and inspected `JamesVillota25/rentalpro-ABHMS-v2.0`.
- Verified the default branch, branch list, recent commits, pull requests, and recursive source tree.
- Confirmed that `main` currently contains only `README.md` and `index.html`.
- Inspected the source implementation and recorded the actual stack and major limitations in `CURRENT_STATE_AUDIT.md`.
- Created the `development` branch from the audited `main` baseline.
- Added project context and audit documentation on the `development` branch.

### Not done
- No application source code has been modified on `main`.
- No build, test suite, browser runtime check, or deployment was executed during the initial audit.

### Current working baseline
- Branch: `development`
- Parent baseline: `main` at `e23bd28959e4b28f50e9ce62baad43c40bd7fa14`


## 2026-12-01 — Domain modeling preparation

### Completed
- Drafted `docs/domain/DOMAIN_MODEL_PROPOSAL.md` from the confirmed business requirements.
- Documented proposed entities, relationships, lifecycle states, financial invariants, utility allocation, and unresolved owner decisions.

### Not done
- The domain proposal has not yet been approved.
- No database tables, JPA entities, or Flyway migrations have been created.
- No financial workflow has been implemented in the new application.
