# API Conventions

**Status:** Initial standards; refine as resources are implemented.

## General
- Base path: `/api`.
- Use REST resources and JSON request/response bodies.
- Use plural resource names and stable identifiers.
- Use ISO-8601 timestamps with timezone/offset where timestamps are required.
- Use explicit business dates for due dates and billing periods.
- Property presentation timezone: `Asia/Manila`.
- Do not expose persistence entities directly; use request/response DTOs.
- Validate request bodies server-side and return consistent errors.
- Never expose stack traces, SQL, secrets, or internal details.

## HTTP behavior
- Use standard HTTP methods and status codes.
- Use `201 Created` for successful resource creation where appropriate.
- Use `400 Bad Request` for malformed/invalid input.
- Use `401 Unauthorized` for unauthenticated requests and `403 Forbidden` for authenticated but unauthorized requests.
- Use `404 Not Found` when a resource does not exist or must not be disclosed.
- Use `409 Conflict` for state or concurrency conflicts.

## Security and ownership
- Derive the acting account from the authenticated server-side principal.
- Never accept a tenant/applicant identity from the browser as proof of ownership.
- Scope every applicant/tenant query by the authenticated identity in the backend.
- Public endpoints return only explicitly public fields.
- Apply authorization to operations, downloads, and exports.

## Financial endpoints
- Map money to fixed-precision decimal types; never use binary floating point.
- A payment submission is not a confirmed payment.
- Confirmation, allocation, reversal, and adjustment must be explicit commands with transaction boundaries and audit records.
- Do not implement generic update/delete endpoints for posted financial records.

## Errors
Use a consistent error response with a stable machine-readable code, human-readable message, optional field errors, and a trace/correlation identifier. Do not return sensitive details.
