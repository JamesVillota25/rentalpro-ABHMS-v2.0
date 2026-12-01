# ABHMS v2.0 — Apartment and Boarding House Management System

ABHMS is a single-property management application intended to connect public room discovery, applicant workflows, owner administration, and tenant services to one backend and shared database.

## Repository status

- `main` preserves the original owner-dashboard prototype.
- `development` is the active engineering branch.
- The new frontend and backend foundations are under construction.
- Do not use the current development scaffold as a production system.

## Approved technology stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite 8 |
| Routing | React Router 6 |
| Backend | Java 21, Spring Boot 4.2 |
| API | REST / JSON |
| Database | PostgreSQL 17 |
| Persistence | Spring Data JPA |
| Migrations | Flyway |
| Security | Spring Security |
| Local database | Docker Compose |

See [ARCHITECTURE.md](./ARCHITECTURE.md) and [ADR-0001](./docs/decisions/ADR-0001-approved-technology-stack.md).

## Application experiences

1. Public website — browse room listings without an account.
2. Owner administration — manage rooms, applications, reservations, tenants, agreements, finance, and operations.
3. Applicant portal — manage an applicant's own application and reservation.
4. Tenant portal — access an active tenant's own account, charges, payments, documents, and requests.

These are role-specific experiences within one application, not separate systems.

## Repository structure

```text
.
├── backend/                 # Spring Boot REST API
├── frontend/                # React + TypeScript + Vite
├── docs/decisions/          # Architecture decision records
├── docker-compose.yml       # Local PostgreSQL
├── PROJECT_CONTEXT.md
├── CURRENT_STATE_AUDIT.md
├── ARCHITECTURE.md
├── DEVELOPMENT_LOG.md
└── index.html               # Legacy owner dashboard reference
```

## Prerequisites

- Node.js 22.12+ (recommended for the current Vite toolchain)
- npm
- Java 21 JDK
- Maven 3.9+
- Docker Desktop with Docker Compose

## Local development

### 1. Start PostgreSQL

From the repository root:

```bash
docker compose up -d postgres
```

The default local-only database values are configured in `docker-compose.yml` and documented in `.env.example`. These defaults are for local development only. Do not reuse them in a shared or production environment.

### 2. Start the backend

In a terminal:

```bash
cd backend
mvn spring-boot:run
```

The API runs at `http://localhost:8080`.

Health endpoint:

```text
GET http://localhost:8080/api/health
```

Expected response:

```json
{"status":"UP","service":"abhms-api"}
```

### 3. Start the frontend

In another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

The frontend development server proxies `/api` requests to the backend at `http://localhost:8080`.

## Available frontend routes

- `/` — public home and portal links.
- `/owner` — owner portal foundation placeholder.
- `/applicant` — applicant portal foundation placeholder.
- `/tenant` — tenant portal foundation placeholder.

These are route/layout foundations only. Login, registration, authorization, and business workflows are not yet implemented.

## Quality checks

Frontend:

```bash
cd frontend
npm run typecheck
npm run build
```

Backend:

```bash
cd backend
mvn test
mvn package
```

Do not mark checks as passed unless they have actually been executed.

## Legacy owner dashboard

The original owner dashboard remains in the root `index.html` and is preserved as a visual and workflow reference during migration. Its localStorage-based behavior is a prototype, not shared production persistence.

## Project documentation

- [Project context](./PROJECT_CONTEXT.md)
- [Current-state audit](./CURRENT_STATE_AUDIT.md)
- [Target architecture](./ARCHITECTURE.md)
- [Development log](./DEVELOPMENT_LOG.md)
- [Technology decision](./docs/decisions/ADR-0001-approved-technology-stack.md)

## Security notice

The backend scaffold currently exposes only the health endpoint. Other API routes are denied by default. Do not disable this protection to make unfinished features work. Authentication and role-based authorization must be implemented before any user-facing data endpoints are added.
