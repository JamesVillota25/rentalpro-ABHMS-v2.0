# ABHMS v2.0 — Development Roadmap

**Status:** Planning baseline; sequence may change after owner review.

A phase is not complete merely because a folder or document exists.

## Phase 0 — Engineering foundation
- [x] Preserve the legacy owner dashboard on `main`.
- [x] Create the `development` branch.
- [x] Establish the approved frontend/backend/database stack.
- [x] Add frontend and backend build foundations.
- [x] Add local PostgreSQL configuration.
- [x] Add GitHub Actions CI and a health-controller unit test.
- [ ] Complete local Docker/database/API/browser verification.
- [ ] Generate and commit a frontend dependency lockfile from a verified Node environment.

## Phase 1 — Domain and database design
- [ ] Review and approve the domain model.
- [ ] Resolve application/reservation cardinality.
- [ ] Resolve reservation deposit, refund, and application rules.
- [ ] Resolve lease activation requirements.
- [ ] Resolve concurrent active lease policy.
- [ ] Resolve tenant-credit and refund behavior.
- [ ] Resolve rent generation and due-date rules.
- [ ] Resolve utility billing posting and correction rules.
- [ ] Resolve document retention/access rules.
- [ ] Produce approved physical ERD and data dictionary.
- [ ] Create reviewed Flyway migrations and database constraints.

## Phase 2 — Identity and access
- [ ] Define account lifecycle and owner-assisted registration.
- [ ] Select and document session/token strategy.
- [ ] Implement authentication and secure password handling.
- [ ] Implement backend role and resource-level authorization.
- [ ] Add recovery/contact-verification rules and access-control tests.

## Phase 3 — Property inventory and public experience
- [ ] Property settings and room inventory.
- [ ] Room photos and public listing controls.
- [ ] Availability calculation and conflict prevention.
- [ ] Public room listing UI and API.

## Phase 4 — Applicant and reservation lifecycle
- [ ] Applicant profile and application submission.
- [ ] Owner review and decision history.
- [ ] Reservation creation, expiry, cancellation, and room locking.
- [ ] Deposit workflow, if approved.
- [ ] Applicant portal.

## Phase 5 — Tenant and lease lifecycle
- [ ] Tenant activation from approved application/reservation.
- [ ] Lease and agreement records.
- [ ] Move-in, renewal, move-out, and termination.
- [ ] Tenant portal and server-side data scoping.

## Phase 6 — Finance and utilities
- [ ] Charge generation and billing periods.
- [ ] Payment submission and owner verification.
- [ ] Cash payment recording.
- [ ] Payment allocation, partial payments, and advance credits.
- [ ] Reversals, adjustments, receipts, and audit trail.
- [ ] Individual, equal-share, and custom utility allocation.
- [ ] Reconciliation and financial reports.

## Phase 7 — Operations and records
- [ ] Maintenance requests.
- [ ] Announcements and notifications.
- [ ] Document upload, access, retention, and backup.
- [ ] Expenses and operational reports.

## Phase 8 — Migration, acceptance, and deployment
- [ ] Map legacy prototype workflows and data.
- [ ] Review visual and functional parity with the owner dashboard.
- [ ] Run security, financial, integration, and acceptance testing.
- [ ] Configure production secrets, backups, monitoring, and deployment.
- [ ] Perform restore test and production-readiness review.
- [ ] Deploy only after explicit owner approval.

## Definition of done
A feature is complete only when its business rules, authorization, validation, persistence, tests, UI states, error handling, documentation, and acceptance criteria are implemented and verified. A placeholder route or entity folder is not a completed feature.
