# ABHMS v2.0 — Development Log

This log records committed work and verified checks. Proposed or placeholder structures are not described as implemented features.

## 2026-12-01 — Repository foundation and handoff preparation

### Repository and branch
- Audited the original repository baseline on `main`.
- Created and used `development` for the new engineering foundation.
- Preserved the original root `index.html` prototype as a migration reference.
- No direct application changes were made to `main`.

### Implemented foundation
- React 18 + TypeScript + Vite 8 frontend application.
- React Router 6 routes for public home, owner, applicant, and tenant placeholders.
- Vite development proxy from `/api` to the Spring Boot API.
- Java 21 + Spring Boot 4.2 backend application.
- `GET /api/health` endpoint.
- Spring Security default-deny policy: health endpoints are public; other routes are denied.
- PostgreSQL 17 Docker Compose service and Spring datasource/Flyway configuration.
- JUnit health-controller test.
- GitHub Actions CI workflow for frontend typecheck/build and backend test/package.

### Verified CI
- GitHub Actions run: [46645554267](https://github.com/JamesVillota25/rentalpro-ABHMS-v2.0/actions/runs/46645554267).
- Result: success for tested commit `4dd0ae3d6424e3096e9b809d3a9315b818286b3d`.
- Frontend dependency installation, TypeScript typecheck, and Vite production build passed.
- Backend Maven test (including the health-controller unit test) and package passed.
- Latest GitHub Actions run [46649612096](https://github.com/JamesVillota25/rentalpro-ABHMS-v2.0/actions/runs/46649612096) completed with success for the handoff-structure commit. Both frontend typecheck/build and backend test/package jobs passed, including the new Java package boundary files.
- CI did not start PostgreSQL, execute a live HTTP request, or test the browser in a real runtime.

### Domain preparation
- Drafted `docs/domain/DOMAIN_MODEL_PROPOSAL.md`.
- The proposal remains unapproved.
- No business JPA entities, business tables, or Flyway migrations have been created.
- No authentication, application, reservation, tenancy, financial, utility, or operational workflows have been implemented.

### Handoff structure added
- Contribution and security guidance.
- GitHub issue and pull-request templates.
- Editor and Git text-format configuration.
- Frontend feature-oriented structure map and feature boundaries.
- Backend domain package boundaries.
- API conventions, financial invariants, test strategy, and project roadmap.
- Local development and pause/resume runbooks.
- Flyway migration and test-resource guidance.

### Current verification gaps
- Local Docker/PostgreSQL startup and backend connection remain unverified.
- Local browser runtime remains unverified.
- No frontend dependency lockfile has been committed.
- Production deployment has not started.

## Next work when resumed
1. Verify the local development environment.
2. Review and approve the domain model and resolve its open decisions.
3. Produce the physical ERD and data dictionary.
4. Implement and test the first Flyway schema.
5. Build authentication and server-side authorization before private user workflows.


## 2026-12-01 — Repository maintenance and handoff infrastructure

### Completed
- Added `.nvmrc` to record the recommended Node.js version.
- Added Dependabot configuration for npm, Maven, Docker, and GitHub Actions dependency proposals.
- Added pull request, bug report, and feature request templates.
- Added a release-readiness checklist that explicitly records the current project as not production-ready.
- Updated the root README documentation index and repository-maintenance notes.

### Verification boundary
- GitHub accepted the file commits on `development`.
- GitHub Actions run [46649806856](https://github.com/JamesVillota25/rentalpro-ABHMS-v2.0/actions/runs/46649806856) completed successfully for commit `46b4c8625c6fbd7cd168e55e6ddba2e6a742f57c`; both frontend typecheck/build and backend test/package jobs passed, including the project-structure and maintenance files.
- No application feature, database schema, migration, or production deployment was added.

- Consolidated GitHub templates to one pull-request template and one YAML form each for bug reports and feature requests; removed duplicate Markdown templates.
