# Backend Structure

Base package: `com.abhms.api`.

- `config` — Spring configuration and cross-cutting setup.
- `common` — shared error handling, identifiers, clocks, and API conventions.
- `identity` — accounts, authentication, and access roles.
- `property` — property and room inventory.
- `applications` — applicant profiles and application review.
- `reservations` — room holds, expiry, and conflict prevention.
- `tenancy` — tenant profiles, leases, and agreements.
- `finance` — charges, payments, allocations, adjustments, and reports.
- `utilities` — utility readings, billing runs, and allocations.
- `operations` — maintenance, announcements, and notifications.
- `documents` — document metadata and access control.
- `audit` — append-only audit events.

As domains are implemented, each should own its API/controller, application/service, domain, and persistence concerns where appropriate. Avoid generic abstractions without a real use case. These packages are structural boundaries only; domain behavior and entities are not yet implemented.
