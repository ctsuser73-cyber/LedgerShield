# Acceptance Tests (AI Studio fidelity)

| ID | Check | Expected |
|---|---|---|
| AT-01 | Overview counts | Total 6; RC 1; MR 2; Repair 1; Rejected 1; Held 1 |
| AT-02 | Queue | PAY000001–PAY000006 listed |
| AT-03 | PAY000001 | RELEASE_CANDIDATE; amountMinor 125000; USD |
| AT-04 | Filter HELD | Only PAY000003 |
| AT-05 | PAY000003 fraud | Score 8200; FRD-001 |
| AT-06 | PAY000006 watchlist | SIMILARITY; WLS-002; not cleared |
| AT-07 | PAY000005 approvals | sameActor; REJECTED; APR-001 |
| AT-08 | PAY000004 | REPAIR_REQUIRED; XYZ; VAL-002 |
| AT-09 | Reconciliation | USD/EUR/GBP separate; no FX grand total |
| AT-10 | Audit | First previousDigest 64 zeros; chain linked |
| AT-11 | Disclaimer | Visible every view |
| AT-12 | Empty filter | Empty state; no crash |
| AT-13 | Unknown ID | Error alert |
| AT-14 | Keyboard | Open a queue row without mouse |
| AT-15 | Scope | No invented rules/fields beyond handoff pack |

Record results in `participant-evidence/15-ai-studio-fidelity.md` after build.
