# ABHMS v2.0 — Target Architecture

## Status

**Approved target architecture:** 2026-12-01  
**Implementation status:** Foundation scaffold created; runtime verification pending.

## System shape

ABHMS is one application with one API and one relational database. Public, owner, applicant, and tenant experiences are role-specific routes and layouts, not separate disconnected products.

```text
Browser
  |
  v
React 18 + TypeScript + Vite
  |  Public / Owner / Applicant / Tenant routes
  |
  | HTTPS + JSON REST API
  v
Spring Boot API (Java 21)
  | Authentication / Authorization
  | Domain services and validation
  | Transaction boundaries
  |
  v
PostgreSQL
  |
  +-- Flyway schema migrations
```

## Approved technology choices

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite 8 |
| Routing | React Router 6 |
| Backend | Java 21, Spring Boot 4.2 |
| API | REST / JSON |
| Database | PostgreSQL 17 for local development |
| Persistence | Spring Data JPA / Hibernate |
| Schema management | Flyway |
| Security foundation | Spring Security |
| Local database | Docker Compose |

Versions are pinned or constrained in project manifests. Dependency updates must be reviewed and tested rather than applied blindly.

## Repository layout

- `frontend/` — browser application.
- `backend/` — Spring Boot API.
- `docs/decisions/` — architecture decision records.
- Root `index.html` — legacy owner-dashboard prototype; preserve as the migration reference until its replacement is reviewed and accepted.
- `docker-compose.yml` — local PostgreSQL service.

## Architectural rules

1. The browser must never connect directly to PostgreSQL.
2. All persistent business data is accessed through the backend API.
3. Business rules belong in backend domain/application services, not only in React components.
4. Financial operations must be transactional and auditable.
5. Applicant approval and tenant activation are separate lifecycle transitions.
6. Role-based access must be enforced by the backend, not merely by hiding frontend routes.
7. Use Flyway migrations for schema changes. Do not use Hibernate schema auto-update.
8. Store credentials in environment variables or a secret manager; never commit real secrets.
9. Keep the legacy dashboard available as a reference until feature parity and acceptance checks are completed.
10. Do not introduce microservices for this single-property scope without a demonstrated need.

## Current security posture

The backend scaffold permits only the health endpoints. All other routes are denied by default. Authentication, session/token strategy, account lifecycle, and role authorization are not yet implemented. Do not treat the portal placeholder routes as protected account pages.

## Current persistence posture

PostgreSQL connection settings and Flyway are configured. No business tables or entities have been created yet. The database schema will be designed after the domain model and lifecycle rules are reviewed.

## Next architecture work

1. Domain model and ERD.
2. User/account model and authentication strategy.
3. Property, room, application, reservation, tenant, and agreement lifecycle.
4. Financial ledger model: charges, payments, allocations, reversals, and audit events.
5. Utility billing allocation model and versioned rates.
6. File/document storage strategy.
7. Deployment topology, backup, monitoring, and secrets management.
