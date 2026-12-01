# ABHMS v2.0 — Target Architecture

## Status
**Approved target architecture:** 2026-12-01  
**Implementation status:** Foundation scaffold and module boundaries created; runtime verification pending.

## System shape
ABHMS is one application with one API and one relational database. Public, owner, applicant, and tenant experiences are role-specific routes and layouts, not separate disconnected products.

```text
Browser
  |
React 18 + TypeScript + Vite
  | Public / Owner / Applicant / Tenant experiences
  | HTTPS + JSON REST API
Spring Boot API (Java 21)
  | Authentication / Authorization
  | Domain services and validation
  | Transaction boundaries
PostgreSQL
  | Flyway schema migrations
```

## Approved technology choices

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite 8 |
| Routing | React Router 6 |
| Backend | Java 21, Spring Boot 4.2 |
| API | REST / JSON |
| Database | PostgreSQL 17 |
| Persistence | Spring Data JPA / Hibernate |
| Schema management | Flyway |
| Security foundation | Spring Security |
| Local database | Docker Compose |

## Repository and module boundaries
- `frontend/src/app` — router and application composition.
- `frontend/src/features` — auth, public site, owner, applicant, tenant.
- `frontend/src/shared` — API client, components, hooks, and shared types.
- `backend/src/main/java/com/abhms/api/config` — Spring configuration.
- Backend domain packages: `common`, `identity`, `property`, `applications`, `reservations`, `tenancy`, `finance`, `utilities`, `operations`, `documents`, and `audit`.
- `backend/src/main/resources/db/migration` — Flyway migration location.
- `docs/decisions` — architecture decision records.
- `docs/domain` — domain model and data-design proposals.
- Root `index.html` — legacy owner-dashboard prototype; preserve as a migration reference until replacement is reviewed and accepted.

The module folders define intended ownership boundaries. They do not indicate that those business features are already implemented.

## Architectural rules
1. The browser must never connect directly to PostgreSQL.
2. Persistent business data is accessed through the backend API.
3. Business rules belong in backend domain/application services, not only in React components.
4. Financial operations must be transactional and auditable.
5. Applicant approval and tenant activation are separate lifecycle transitions.
6. Role-based access must be enforced by the backend, not merely by hiding frontend routes.
7. Use Flyway migrations for schema changes. Do not use Hibernate schema auto-update.
8. Store credentials in environment variables or a secret manager; never commit real secrets.
9. Keep the legacy dashboard available until feature parity and acceptance checks are completed.
10. Do not introduce microservices for this single-property scope without a demonstrated need.

## Current security posture
The backend permits only health endpoints. All other routes are denied by default. Authentication, session/token strategy, account lifecycle, and role authorization are not yet implemented. Portal routes are placeholders, not protected account pages.

## Current persistence posture
PostgreSQL connection settings and Flyway are configured. No business tables or entities have been created. The database schema must follow owner review of the domain model and lifecycle rules.

## Next architecture work
1. Approve the domain model and physical ERD.
2. Decide account model and authentication strategy.
3. Design property, room, application, reservation, tenant, and agreement lifecycle.
4. Design financial ledger: charges, payments, allocations, reversals, and audit events.
5. Design utility billing allocation and historical rate preservation.
6. Decide document storage, retention, and access rules.
7. Define deployment topology, backups, monitoring, and secrets management.
