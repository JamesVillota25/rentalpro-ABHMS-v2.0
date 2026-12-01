# Contributing to ABHMS v2.0

## Branch policy
- Keep `main` as the preserved baseline; do not develop directly on it.
- Work on `development` or a short-lived feature branch based on it.
- Integrate through a reviewed pull request.
- Never rewrite shared history or force-push without explicit approval.

## Before changing code
1. Read `PROJECT_CONTEXT.md`, `ARCHITECTURE.md`, and the relevant domain docs.
2. Inspect current source and Git history before editing.
3. Distinguish user-confirmed requirements from proposals and unknowns.
4. Prefer small, reversible changes over broad rewrites.

## Engineering rules
- Keep presentation in React and authoritative business rules in the backend.
- Never trust role, tenant ID, amount, or status supplied by the browser without server-side validation.
- Use Flyway for schema changes; never enable Hibernate schema auto-update.
- Use fixed-precision decimal types for money.
- Never silently delete or overwrite posted financial records.
- Add tests for business rules, lifecycle transitions, access control, and financial calculations.
- Never commit credentials, personal data, database dumps, or uploaded documents.
- Review dependencies before adding or upgrading them.

## Required checks
Frontend: `npm run typecheck` and `npm run build` from `frontend/`.
Backend: `mvn test` and `mvn package` from `backend/`.
Run PostgreSQL integration checks when migrations or persistence behavior change. Report exactly which checks were executed; do not claim unrun checks passed.

Update documentation and `DEVELOPMENT_LOG.md` when architecture, requirements, behavior, or setup changes.
