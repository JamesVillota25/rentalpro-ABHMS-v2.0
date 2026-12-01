# Security Policy

## Project status
ABHMS v2.0 is under development and is not approved for production use. The current backend exposes health endpoints only; unfinished API routes are denied by default.

## Reporting a vulnerability
Do not publish exploit details, credentials, personal information, or sensitive production data in a public issue. Use GitHub's private vulnerability reporting / Security Advisories feature for this repository when available. If unavailable, contact the repository owner privately through an established channel.

## Contributor requirements
- Never commit secrets or real tenant/applicant data.
- Enforce authorization on the server for every private resource.
- Validate all input server-side.
- Keep financial and access-sensitive actions auditable.
- Treat uploaded files as untrusted input.
- Use HTTPS and managed secrets in shared deployments.
