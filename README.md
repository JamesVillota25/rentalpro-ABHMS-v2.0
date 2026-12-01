# ABHMS v2.0 — Apartment and Boarding House Management System

ABHMS is a single-property management application intended to connect public room discovery, applicant workflows, owner administration, and tenant services to one backend and shared database.

## Repository status
- `main` preserves the original owner-dashboard prototype.
- `development` is the active engineering branch.
- The current development branch contains a foundation and project structure, not a production-ready management system.
- Do not use this scaffold for real tenant data or financial transactions.

## Approved technology stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite 8 |
| Routing | React Router 6 |
| Backend | Java 21, Spring Boot 4.2 |
| API | REST / JSON |
| Database | PostgreSQL 17 |
| Persistence | Spring Data JPA / Hibernate |
| Migrations | Flyway |
| Security | Spring Security |
| Local database | Docker Compose |

See [Architecture](./ARCHITECTURE.md) and [ADR-0001](./docs/decisions/ADR-0001-approved-technology-stack.md).

## Application experiences
1. Public website — browse approved room listings without an account.
2. Owner administration — manage rooms, applications, reservations, tenants, agreements, finance, and property operations.
3. Applicant portal — manage an applicant's own application and reservation.
4. Tenant portal — access an active tenant's own account, charges, payments, documents, and service requests.

These are role-specific experiences within one application, not separate systems.

## Repository structure

```text
.
├── .github/                 # CI, issue templates, pull request template
├── backend/                 # Spring Boot REST API
│   ├── src/main/java/       # API and domain package boundaries
│   ├── src/main/resources/  # configuration and Flyway migration location
│   └── src/test/            # automated backend tests
├── frontend/                # React + TypeScript + Vite
│   └── src/
│       ├── app/             # route/provider composition boundary
│       ├── features/        # auth, public, owner, applicant, tenant
│       └── shared/          # API, components, hooks, types
├── docs/
│   ├── decisions/           # architecture decision records
│   ├── domain/              # domain model proposals
│   └── operations/          # local runbooks and pause/resume
├── docker-compose.yml       # local PostgreSQL
├── PROJECT_CONTEXT.md
├── ARCHITECTURE.md
├── DEVELOPMENT_LOG.md
├── CONTRIBUTING.md
└── index.html               # legacy owner dashboard reference
```

The feature/domain folders are structural boundaries. They do not imply that the corresponding product features are implemented.

## Prerequisites
- Node.js 22.12+ and npm
- Java 21 JDK
- Maven 3.9+
- Docker Desktop with Docker Compose
- Git

## Local development

### 1. Start PostgreSQL
From the repository root:

```powershell
docker compose up -d postgres
docker compose ps
```

Compose has local-only fallback credentials. To customize them, copy `.env.example` to `.env` and change the values consistently with the backend environment. Never reuse development credentials outside a local environment.

### 2. Start the backend
In a second terminal:

```powershell
cd backend
mvn spring-boot:run
```

API base: `http://localhost:8080`  
Health endpoint: `GET http://localhost:8080/api/health`

Expected response:

```json
{"status":"UP","service":"abhms-api"}
```

### 3. Start the frontend
In a third terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api` requests to `http://localhost:8080`.

### 4. Stop PostgreSQL
```powershell
docker compose down
```

This preserves the named database volume. `docker compose down -v` deletes the local database volume and all its data; use it only when the data is disposable or backed up.

See the [Local Development Runbook](./docs/operations/LOCAL_DEVELOPMENT.md).

## Current frontend routes
- `/` — public home and portal links.
- `/owner` — owner portal placeholder.
- `/applicant` — applicant portal placeholder.
- `/tenant` — tenant portal placeholder.

Login, registration, authorization, and business workflows are not implemented. The backend currently denies unfinished routes.

## Quality checks
Frontend:

```powershell
cd frontend
npm run typecheck
npm run build
```

Backend:

```powershell
cd backend
mvn test
mvn package
```

The recorded GitHub Actions run passed these checks for its tested commit. PostgreSQL connectivity, local browser runtime, and production deployment have not been verified. Do not mark checks as passed unless actually executed.

## Legacy owner dashboard
The original owner dashboard remains in root `index.html` as a visual and workflow reference during migration. Its localStorage behavior is a prototype, not shared production persistence.

## Documentation index
- [Project context](./PROJECT_CONTEXT.md)
- [Current-state audit](./CURRENT_STATE_AUDIT.md)
- [Target architecture](./ARCHITECTURE.md)
- [Project roadmap](./docs/PROJECT_ROADMAP.md)
- [Development log](./DEVELOPMENT_LOG.md)
- [Domain model proposal](./docs/domain/DOMAIN_MODEL_PROPOSAL.md)
- [Financial invariants](./docs/FINANCIAL_INVARIANTS.md)
- [API conventions](./docs/API_CONVENTIONS.md)
- [Test strategy](./docs/TEST_STRATEGY.md)
- [Local development](./docs/operations/LOCAL_DEVELOPMENT.md)
- [Pause and resume record](./docs/operations/PAUSE_AND_RESUME.md)
- [Contributing](./CONTRIBUTING.md)
- [Security policy](./SECURITY.md)
- [Release readiness checklist](./docs/operations/RELEASE_READINESS.md)

Repository maintenance includes `.nvmrc`, Dependabot updates for npm/Maven/Docker/GitHub Actions, a pull request template, and structured bug/feature issue templates.

## Security notice
The backend currently exposes health endpoints only. Other routes are denied by default. Do not disable this protection to make unfinished features work. Authentication and role-based authorization must be implemented before private user-data endpoints are added.
