# ADR-0001: Approved Technology Stack

- **Status:** Accepted
- **Date:** 2026-12-01
- **Decision owners:** Project owner and development lead

## Context

The existing ABHMS repository contains a single-file React prototype using CDN-loaded dependencies and browser localStorage. It has no modular build system, backend API, shared database, or server-side authentication. The target product requires public, owner, applicant, and tenant experiences backed by shared business data and enforceable server-side rules.

## Decision

Adopt the following target stack:

- React 18 + TypeScript + Vite 8 for the frontend.
- React Router 6 for role-specific routes.
- Java 21 + Spring Boot 4.2 for the backend.
- REST/JSON for browser-to-server communication.
- PostgreSQL 17 for the local development database.
- Spring Data JPA/Hibernate for persistence.
- Flyway for database schema migrations.
- Spring Security as the security foundation.
- Docker Compose for local PostgreSQL.

## Consequences

### Positive
- Clear separation between presentation, business logic, and persistence.
- Shared backend and database for all user roles.
- Strong typing and build tooling for frontend development.
- Mature transaction, validation, security, and migration ecosystem.
- Local development can use a reproducible PostgreSQL service.

### Trade-offs
- More setup and operational complexity than a static prototype.
- Authentication, deployment, backups, and database operations must be implemented and maintained.
- The legacy prototype requires a deliberate migration rather than a direct production deployment.

## Guardrails

- Keep the current prototype intact during the migration.
- Do not add business tables until the domain model is reviewed.
- Do not expose unfinished API routes; default-deny security remains in place.
- Do not claim build or runtime success until checks are executed.
- Revisit this ADR only when there is a concrete technical reason to change the approved stack.
