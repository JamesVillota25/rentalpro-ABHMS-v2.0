# Financial Invariants

**Status:** High-level rules confirmed; detailed accounting policy still requires owner decisions.

## Core record separation
- **Charge:** what the tenant owes.
- **Payment:** money submitted or received.
- **Payment allocation:** how much of a confirmed payment settles a specific charge.
- **Financial adjustment:** an auditable correction/reversal linked to the original record.

These are separate records and must not be collapsed into one mutable balance field.

## Required controls
1. Only confirmed payments can be allocated to charges.
2. A payment can be partially allocated; the remainder is tracked as unallocated tenant credit until its disposition is defined.
3. A payment can settle multiple charges; a charge can be settled by multiple payments.
4. Total allocations must never exceed the confirmed payment amount.
5. Allocations must not exceed the remaining charge balance unless an approved credit/refund process applies.
6. Charge balance/status is derived from charge amount, approved adjustments, and allocations.
7. Posted financial records are not silently overwritten or deleted.
8. Corrections require a reason, actor, timestamp, original-record reference, and audit event.
9. Cash reports use confirmed cash receipts and account for reversals/adjustments.
10. Receipt and transaction references remain stable and unique.

## Decisions still required
- Whether overpayments remain tenant credit, can be refunded, or support both.
- Refund approval and recording process.
- Rent generation schedule and due-date policy.
- Whether/how posted utility charges may be corrected.
- Treatment of deposits, forfeitures, and deposit application to rent/damages.
- Report recognition rules and reconciliation cut-off.

Do not calculate financial balances by summing arbitrary mutable status fields. Define and test calculations from source financial records.
