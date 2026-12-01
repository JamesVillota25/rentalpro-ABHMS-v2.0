# Flyway migrations

This is the configured Flyway migration location. No business schema migration is intentionally present yet: the domain proposal contains unresolved lifecycle and financial decisions. Do not create tables or constraints until the owner approves the physical ERD and relevant business rules.

When approved, add ordered SQL migrations such as `V1__create_identity_and_access.sql`. Treat migrations as immutable after application to a shared environment; create a forward migration to correct a deployed schema.
