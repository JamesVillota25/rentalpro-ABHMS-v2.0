# Test Strategy

## Frontend
- TypeScript typecheck and production build on relevant changes.
- Unit tests for reusable calculations, formatters, validation, and state transitions.
- Component tests for loading, empty, error, success, and permission states.
- Browser tests for critical public, applicant, owner, and tenant journeys once implemented.

## Backend
- Unit tests for domain rules and calculation logic.
- API tests for validation, status codes, and error contracts.
- Security tests for unauthenticated, wrong-role, and cross-tenant access.
- PostgreSQL integration tests for constraints and transactions.
- Concurrency tests for room reservation/lease conflicts and payment allocation.
- Migration tests from an empty database and supported previous schema.

## Financial cases
- Full, partial, split, and advance payments.
- Submitted but unverified payments.
- Rejection and reversal.
- Allocation across multiple charges.
- Multiple payments settling one charge.
- Overpayment and credit/refund policy.
- Duplicate transaction/receipt references.
- Adjustments and audit history.
- Cash collection reports with reversals/corrections.
- Utility allocation rounding and reconciliation.

## Quality gate
A green CI build is necessary but not sufficient for production readiness. Database, authorization, concurrency, browser, backup/restore, and acceptance checks must also pass before release.
