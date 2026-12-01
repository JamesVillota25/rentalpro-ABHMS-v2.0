# Project Pause and Resume Record

**Pause baseline:** 2026-12-01  
**Working branch:** `development`  
**Protected baseline:** `main`

## State at pause
- The original owner-dashboard prototype remains preserved in root `index.html` and on `main`.
- React 18 + TypeScript + Vite frontend foundation exists.
- Java 21 + Spring Boot API foundation exists.
- PostgreSQL 17 local Docker Compose configuration exists.
- API health endpoint exists.
- Spring Security permits health checks and denies other routes.
- GitHub Actions CI passed frontend typecheck/build and backend test/package for the recorded CI run.
- Domain model proposal exists but is not approved.
- No business entities, business database migrations, authentication, or production workflows exist.

## Before resuming
1. Fetch the latest repository state; do not assume this record is still the latest commit.
2. Read `README.md`, `PROJECT_CONTEXT.md`, `ARCHITECTURE.md`, `DEVELOPMENT_LOG.md`, and this document.
3. Inspect the latest `development` tree and recent commits.
4. Confirm local Node, Java, Maven, and Docker versions.
5. Start PostgreSQL, API, and frontend; run health, browser, and database connectivity checks.
6. Review and resolve the open decisions in `docs/domain/DOMAIN_MODEL_PROPOSAL.md`.
7. Update the roadmap and development log before implementing features.

## First implementation milestone after resumption
Approve the domain model and physical ERD, then create the initial Flyway schema and PostgreSQL integration tests. Do not invent deposit, lease activation, overpayment, or billing rules.

## Branch safety
Continue on `development` or a feature branch based on it. Do not directly edit `main`. Do not delete branches, rewrite history, or remove the legacy prototype as part of routine resumption.
