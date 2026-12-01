# ABHMS v2.0 — Domain Model Proposal

**Status:** Proposed for review; not yet approved or implemented  
**Date:** 2026-12-01  
**Scope:** Initial single-property release

This document translates the confirmed ABHMS business requirements into a candidate domain model. It is deliberately a proposal: no database tables or migrations should be generated from it until the owner reviews the lifecycle rules and open decisions.

## 1. Modeling principles

1. Separate identity, applicant/tenant profiles, property operations, and financial records.
2. Treat an application, reservation, and tenancy as distinct lifecycle records.
3. Do not use one editable room-status field to represent availability, reservations, occupancy, and maintenance at the same time.
4. Separate charges (amounts owed), payments (money received/submitted), and payment allocations (how money settles charges).
5. Preserve posted financial history. Corrections use adjustments or reversals and produce audit events.
6. Enforce business rules in backend services and database constraints where possible; frontend validation is only a usability layer.
7. Store money as fixed-precision decimal values, never floating-point numbers.
8. Use explicit business dates and timestamps. Persist timestamps consistently and apply the property timezone (`Asia/Manila`) when presenting operational dates.

## 2. Proposed domain areas and entities

### Identity and access

| Entity | Purpose | Key relationships |
|---|---|---|
| `UserAccount` | Login identity, password hash, account status, verified contact details | May own one applicant profile or tenant profile; owner role is assigned through access roles |
| `Role` / `UserRole` | Server-enforced role assignments | Owner, Applicant, Tenant |
| `ApplicantProfile` | Applicant-specific personal/contact details | Belongs to a user account |
| `TenantProfile` | Tenant-specific records and emergency/contact details | Belongs to a user account; linked to tenancy history |

Initial scope has one owner/admin account, but the model should not hard-code a single owner row into every business record.

### Property and room inventory

| Entity | Purpose | Key relationships |
|---|---|---|
| `Property` | Property identity, address, timezone, general settings | Has rooms and property-level settings |
| `Room` | Room number, capacity, base rent, features, operational state | Has reservations and tenancy/lease history |
| `RoomPhoto` | Public room listing images and ordering | Belongs to a room |

Room operational state should represent whether a room is active, out of service, or retired. Rental availability should be calculated from valid reservations and active leases, not manually maintained as a competing status.

### Applicant and reservation lifecycle

| Entity | Purpose | Key relationships |
|---|---|---|
| `Application` | A submitted request from an applicant, including status and review history | Belongs to an applicant profile |
| `ApplicationRoomPreference` | Ordered room preferences for an application | Belongs to an application and references a room |
| `Reservation` | Time-bounded hold on a specific room after the required approval step | References an application, applicant, and room |

Candidate application statuses: `SUBMITTED`, `UNDER_REVIEW`, `APPROVED`, `REJECTED`, `WITHDRAWN`.

Candidate reservation statuses: `PENDING`, `CONFIRMED`, `EXPIRED`, `CANCELLED`.

An approved application is not itself a tenant record. A reservation does not become a lease automatically. Expiration must be enforced by a backend process and rechecked during any room allocation transaction.

### Tenancy and agreements

| Entity | Purpose | Key relationships |
|---|---|---|
| `Lease` | Historical occupancy/tenancy contract for a tenant and room, including dates, rent terms, deposit terms, and lifecycle | References tenant, room, and optionally the originating reservation |
| `AgreementDocument` | Generated or uploaded agreement file and its version/status metadata | References a lease and a stored document |

Candidate lease statuses: `DRAFT`, `PENDING_SIGNATURE`, `ACTIVE`, `ENDED`, `TERMINATED`.

A tenant may have multiple historical leases, but room/date overlaps must be prevented. Move-in and move-out are explicit lifecycle events; ending one lease must not erase its history.

### Charges and payments

| Entity | Purpose | Key relationships |
|---|---|---|
| `Charge` | Rent, utility, fee, or other amount owed by a tenant; includes due date and billing period | Belongs to a tenant and optionally a lease |
| `Payment` | Money submitted or received, with amount, method, date, reference, verification state, and proof metadata | Belongs to a tenant; may have many allocations |
| `PaymentAllocation` | Amount of one confirmed payment applied to one charge | Links a payment and a charge |
| `FinancialAdjustment` | Auditable correction to a charge or payment, including reason and author | References the affected financial record |
| `Expense` | Owner-side operating cost, separate from tenant payments and charges | Belongs to a property |

Candidate payment methods: `CASH`, `GCASH`, `BANK_TRANSFER`, `QR_PAYMENT`.

Candidate payment states: `SUBMITTED`, `PENDING_VERIFICATION`, `CONFIRMED`, `REJECTED`, `REVERSED`.

Important rules:
- Only confirmed payments may settle charges.
- A payment may be only partially allocated; its remaining balance is tenant credit/unallocated advance.
- One payment may be allocated across multiple charges.
- A charge may be settled by multiple payments.
- Total allocations cannot exceed the confirmed payment amount.
- Allocations cannot exceed the remaining charge balance unless a separately defined credit/refund workflow permits it.
- Charge status (`UNPAID`, `PARTIAL`, `PAID`, or `CREDIT`) is derived from amount due, adjustments, and allocations; do not store it as an independently editable source of truth.
- Cash collection reports derive from confirmed cash payments, with reversals/adjustments accounted for.
- Transaction and receipt references are generated once and remain stable.

### Utility billing

| Entity | Purpose | Key relationships |
|---|---|---|
| `UtilityBillingRun` | Billing period, utility type, source bill/total, allocation method, and calculation settings | Belongs to a property |
| `UtilityMeterReading` | Room-level previous/current readings and consumption for a utility period | Belongs to a billing run and room |
| `UtilityAllocation` | Final allocated amount and calculation basis for a tenant/lease/room | Belongs to a billing run and becomes a charge |

Candidate allocation methods:
- `INDIVIDUAL_METER`
- `EQUAL_SHARE`
- `CUSTOM`

Persist the applied rate, meter values, allocation inputs, and calculation result so that historical utility charges can be explained even if current rates or tenant occupancy later change.

### Operations and records

| Entity | Purpose |
|---|---|
| `MaintenanceRequest` | Tenant/owner maintenance request, priority, status, assigned person, and timestamps |
| `StoredDocument` | Metadata for an uploaded/generated file, storage key, media type, size, and ownership/access scope |
| `Announcement` | Owner-authored announcement with audience and publication period |
| `Notification` | In-app notification for a specific account |
| `AuditEvent` | Append-only record of sensitive actions, actor, target, timestamp, and structured before/after context |

Actual file bytes should live in an object/file storage service, not as large blobs in ordinary relational rows. The database stores metadata and a storage key.

## 3. High-level relationship map

```mermaid
erDiagram
    USER_ACCOUNT ||--o| APPLICANT_PROFILE : has
    USER_ACCOUNT ||--o| TENANT_PROFILE : has
    PROPERTY ||--o{ ROOM : contains
    APPLICANT_PROFILE ||--o{ APPLICATION : submits
    APPLICATION ||--o{ APPLICATION_ROOM_PREFERENCE : ranks
    ROOM ||--o{ APPLICATION_ROOM_PREFERENCE : preferred
    APPLICATION ||--o{ RESERVATION : may_create
    APPLICANT_PROFILE ||--o{ RESERVATION : holds
    ROOM ||--o{ RESERVATION : reserved
    TENANT_PROFILE ||--o{ LEASE : signs
    ROOM ||--o{ LEASE : occupied_by
    LEASE ||--o{ CHARGE : generates
    TENANT_PROFILE ||--o{ CHARGE : owes
    TENANT_PROFILE ||--o{ PAYMENT : submits
    PAYMENT ||--o{ PAYMENT_ALLOCATION : allocates
    CHARGE ||--o{ PAYMENT_ALLOCATION : settled_by
    PROPERTY ||--o{ UTILITY_BILLING_RUN : bills
    UTILITY_BILLING_RUN ||--o{ UTILITY_METER_READING : records
    UTILITY_BILLING_RUN ||--o{ UTILITY_ALLOCATION : distributes
    UTILITY_ALLOCATION ||--|| CHARGE : creates
    PROPERTY ||--o{ EXPENSE : incurs
    LEASE ||--o{ AGREEMENT_DOCUMENT : documents
    USER_ACCOUNT ||--o{ NOTIFICATION : receives
    USER_ACCOUNT ||--o{ AUDIT_EVENT : performs
```

This is a conceptual relationship map, not a final physical schema. Some relationships and cardinalities need owner confirmation before implementation.

## 4. Critical invariants to enforce

1. A room cannot have overlapping confirmed reservations and active leases for conflicting dates.
2. A room cannot have two overlapping active leases.
3. An expired reservation cannot block a room indefinitely.
4. Tenant activation requires an explicit approval/activation process and a valid tenancy record.
5. A confirmed payment cannot be silently edited or deleted.
6. Payment allocation totals must remain within payment and charge balances.
7. Only authorized owner actions may confirm/reject submitted electronic payments or record cash received.
8. Every financial reversal/adjustment must include a reason, actor, timestamp, and link to the original record.
9. Utility calculations must be reproducible from saved readings, rates, allocation rules, and occupancy inputs.
10. Tenant-facing queries must be scoped to the authenticated tenant identity on the backend.
11. Applicant-facing queries must be scoped to the authenticated applicant identity on the backend.
12. Public endpoints expose only intentionally public listing data, never private tenant/applicant information.

## 5. Open decisions before physical database design

These decisions are not safely inferable from the current prototype. They require owner confirmation before the schema and lifecycle APIs are finalized.

1. Can one applicant maintain more than one active application at a time?
2. Can one application produce more than one reservation, or must it be limited to one room reservation?
3. Is a reservation deposit required? If yes, is it refundable and how is it applied to the first charge?
4. Does lease activation require a signed agreement, owner confirmation, deposit, or a combination?
5. Can one tenant hold more than one active room lease at the same time?
6. How should overpayments be handled: tenant credit, refund, or both?
7. Should rent charges be generated automatically on a scheduled date, manually by the owner, or support both?
8. Which billing periods and due-date rules apply to rent and utilities?
9. Can utility billing runs be revised before posting, and what approval is required after charges have been posted?
10. What document retention and access rules apply to IDs, contracts, payment proof, and receipts?

## 6. Next step

Review and approve or correct this proposal. After approval, produce the physical ERD, table definitions, constraints, indexes, and Flyway migration plan. Do not create production schema migrations until the open decisions affecting relationships and financial behavior are resolved.
