# Release Readiness Checklist

This checklist applies before any shared test deployment or production release. A successful CI run alone is not approval to release.

## Product and workflow
- [ ] All in-scope requirements are approved by the project owner.
- [ ] Public, owner, applicant, and tenant journeys meet acceptance criteria.
- [ ] Applicant approval, reservation, and tenant activation remain distinct.
- [ ] Room availability and concurrent reservation/lease rules are verified.

## Security
- [ ] Authentication and password/session handling are reviewed.
- [ ] Backend authorization is enforced for every protected operation.
- [ ] Applicant and tenant records are scoped to the authenticated account.
- [ ] Uploads, downloads, exports, and administrative actions are authorized.
- [ ] Secrets are stored outside source control.
- [ ] Dependency and vulnerability review is complete.

## Data and finance
- [ ] Production schema is created only through reviewed Flyway migrations.
- [ ] Financial invariants and decimal precision are covered by tests.
- [ ] Posted financial records are corrected through auditable reversals/adjustments.
- [ ] Payment verification and allocation are transactionally safe.
- [ ] Utility calculations, rounding, and reconciliation are verified.
- [ ] Backup and restore have been tested against a recoverable database copy.

## Quality and operations
- [ ] Frontend typecheck and production build pass.
- [ ] Backend tests and package pass.
- [ ] PostgreSQL integration and migration tests pass.
- [ ] Critical browser journeys pass.
- [ ] Error handling, logging, monitoring, and health checks are reviewed.
- [ ] Production environment variables and deployment configuration are reviewed.
- [ ] Rollback and incident procedures are documented.

## Approval
- [ ] Project owner has reviewed the release candidate.
- [ ] Deployment target and release commit are recorded.
- [ ] Explicit deployment approval has been obtained.

## Current project status
As of the foundation stage, ABHMS is not release-ready. Authentication, domain workflows, business schema, production deployment, and operational controls remain incomplete.
