# ABHMS v2.0 — Project Context

## Project identity

**Name:** Apartment and Boarding House Management System (ABHMS) v2.0  
**Repository:** https://github.com/JamesVillota25/rentalpro-ABHMS-v2.0  
**Production/demo URL:** https://jamesvillota25.github.io/rentalpro-ABHMS-v2.0/  
**Original baseline:** `main` at `e23bd28959e4b28f50e9ce62baad43c40bd7fa14`  
**Active development branch:** `development`

## Product goal

Build a reliable property-management application for a single apartment/boarding-house property. The system should reduce missed rent collections, utility allocation errors, disorganized records, untracked maintenance, and room-vacancy problems.

## Product structure

The intended product is **one application and one shared data system**, with role-specific experiences:

1. Public website / public client portal — browse available rooms without signing in; sign-in is required to apply or reserve.
2. Owner administration dashboard — manage property operations, applications, reservations, tenants, agreements, billing, payments, expenses, documents, and reports.
3. Applicant portal — applicants can access and track their own application and reservation information.
4. Tenant portal — active tenants can access their own tenancy, charges, payment history, documents, and service requests.

Do not create separate repositories or disconnected applications for these experiences unless a documented technical reason is approved. Applicant approval and tenant activation are distinct lifecycle events.

## Confirmed business requirements

- One property and one owner/admin account for the initial product scope.
- Responsive desktop and mobile access.
- Public room listings; login required to submit an application or reservation.
- Owner-assisted account registration where required.
- Separate applicant and active-tenant states.
- Electronic payment submissions (QR/bank transfer) are manually verified by the owner.
- Cash payments can be manually recorded by the owner and must appear in financial and cash-collection reports.
- Support partial payments and advance payments.
- Separate charges, payments, and payment allocations; do not treat a payment as a charge.
- Generate unique transaction and receipt references.
- Utility allocation must support individual consumption, equal sharing, and custom allocation.
- Preserve financial history. Do not silently overwrite or delete posted financial records.
- Correct financial mistakes through reversals/adjustments with an audit trail.
- Reservation expiration and room availability must remain consistent with reservations and active leases.
- Sensitive owner and financial actions require an audit trail.

## Approved technology architecture

The project owner approved this stack on 2026-12-01. The decision is recorded in `ARCHITECTURE.md` and `docs/decisions/ADR-0001-approved-technology-stack.md`.

- Frontend: React 18 + TypeScript + Vite 8.
- Routing: React Router 6.
- Backend: Java 21 + Spring Boot 4.2.
- API: REST/JSON.
- Database: PostgreSQL 17.
- Persistence: Spring Data JPA/Hibernate.
- Schema migrations: Flyway.
- Security foundation: Spring Security.
- Local database service: Docker Compose.

## Design direction

- Professional, restrained, minimal, and functional.
- Preserve the existing Owner Dashboard's useful visual language and business context unless a deliberate redesign is approved.
- Light surfaces, high-contrast charcoal text, restrained blue accent, and semantic status colors.
- Avoid gradients, glassmorphism, excessive shadows, decorative illustrations, excessive color, and generic decorative SaaS styling.
- Do not migrate styling frameworks or discard existing design structures without a reasoned proposal and approval.

## Engineering principles

- Inspect the current source before changing it.
- Prefer incremental, reversible changes over broad rewrites.
- Keep business rules out of presentation components.
- Treat financial calculations and lifecycle transitions as domain logic requiring tests.
- Never claim a build, test, deployment, or runtime check passed unless it was actually executed.
- Mark findings as VERIFIED, USER-CONFIRMED, INFERRED, or UNKNOWN.
- Keep `main` stable. Develop on a working branch and use reviewed pull requests for integration.
- Update project documentation when architecture, requirements, or implementation status changes.

## Current implementation boundary

The original owner dashboard remains in root `index.html` as a legacy prototype and migration reference. The new frontend, backend, and database setup are foundations only. Authentication, domain entities, migrations, business workflows, and production deployment are not yet implemented.

## Source-of-truth hierarchy

1. Current repository source and Git history for implementation facts.
2. Explicit user-confirmed requirements for product intent.
3. Project documentation and approved architecture decisions.
4. Prior conversation summaries as historical context only.
5. Technical inference, clearly labelled as inference.

Never invent missing decisions from the deleted developer conversation.
