# Frontend Structure

The frontend will use feature-oriented organization. Existing `src/App.tsx` remains the current route entry until a route refactor is implemented and tested.

- `src/app/` — router, providers, and route composition.
- `src/features/auth/` — sign-in, registration, recovery, and account state.
- `src/features/public-site/` — public pages and room discovery.
- `src/features/owner/` — owner dashboard and management workflows.
- `src/features/applicant/` — applicant profile, application, and reservation.
- `src/features/tenant/` — tenant account, lease, charges, payments, and requests.
- `src/shared/api/` — typed API client and request/error handling.
- `src/shared/components/` — reusable accessible design-system components.
- `src/shared/hooks/` — cross-feature React hooks.
- `src/shared/types/` — shared frontend contract types.
- `src/styles/` — global tokens and shared styling.

Frontend code must not become the source of truth for business rules or financial calculations. This is an intended structure map; most feature behavior is not implemented.
