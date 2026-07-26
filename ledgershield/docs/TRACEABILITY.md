# LedgerShield Requirements Traceability Matrix

**Document ID:** LS-TRC-001  
**Mission:** 1  
**Version:** 1.0.0  
**Linked requirements:** `docs/REQUIREMENTS.md`  
**Linked PRD:** `docs/PRD.md`

## How to use

- Every Must requirement maps to at least one acceptance criterion or quality gate.
- Test columns are filled as Missions 5–10 land concrete suites.
- Status values: `Specified` → `Designed` → `Implemented` → `Verified`

---

## Functional requirement traceability

| Req ID | Control / rule IDs | Acceptance | Planned tests | Evidence / artifacts | Status |
|---|---|---|---|---|---|
| FR-01 | VAL-001, VAL-002 | AC-05, AC-06, AC-15, AC-17, AC-18 | `test_ingestion_*`, contract negatives | `docs/REQUIREMENTS.md` | Specified |
| FR-02 | VAL-002 | AC-01, AC-19 | `test_normalization_*` | `docs/DATA-CONTRACTS.md` (M2) | Specified |
| FR-03 | DUP-001, DUP-002 | AC-02, AC-03, AC-04 | `test_duplicates_*` | Ambiguity AMB-01 | Specified |
| FR-04 | FRD-001, FRD-002 | AC-01 | `test_fraud_score_*` | Ambiguity AMB-07 | Specified |
| FR-05 | WLS-001, WLS-002 | AC-07 | `test_watchlist_*` | Ambiguity AMB-08 | Specified |
| FR-06 | (scenario rules) | AC-08 | `test_monitoring_*` | Rulebook pending | Specified |
| FR-07 | LIQ-001, EXP-001 | AC-09, AC-10 | `test_liquidity_*`, `test_exposure_*` | Ambiguity AMB-04, AMB-05 | Specified |
| FR-08 | APR-001, APR-002, CUT-001 | AC-11, AC-12, AC-13 | `test_approval_*` | Ambiguity AMB-03, AMB-06 | Specified |
| FR-09 | Precedence order | AC-01–AC-14 | `test_decision_precedence_*` | Ambiguity AMB-02 | Specified |
| FR-10 | Currency-specific totals | AC-20 | `test_reconciliation_*` | Ambiguity AMB-05 | Specified |
| FR-11 | AUD-001 | AC-14 | `test_audit_chain_*` | Architecture M2 | Specified |
| FR-12 | Report set | Report schema ACs | `test_reporting_*` | AI Studio handoff later | Specified |
| FR-13 | Recovery behaviors | AC-15, AC-16 | `test_recovery_*` | Exit codes 6–8 | Specified |
| FR-14 | NDJSON contract 1.0 | Contract verify, AC-19 | `verify-contract`, Node+Py contract tests | `docs/DATA-CONTRACTS.md` (M2) | Specified |
| FR-15 | Generator profiles | AC-19 | Determinism + manifest tests | `synthetic-data/` | Specified |
| FR-16 | Offline scripts | Gates 2–4 | Script smoke in `check.ps1` | `scripts/` | Specified |
| FR-17 | Snapshot change control | Gate 10 | Snapshot manifest schema test | `change-control/` | Specified |

---

## Nonfunctional requirement traceability

| Req ID | Gate / AC | Planned verification | Status |
|---|---|---|---|
| NFR-01 | Gate 2, Phase B | Offline build/test run | Specified |
| NFR-02 | Gate 4 (`check.ps1`) | Dependency and lockfile scan | Specified |
| NFR-03 | Gate 6, AC-19 | Determinism verify command | Specified |
| NFR-04 | Gate 7 | Monetary boundary tests | Specified |
| NFR-05 | Gate 4 | Source immutability checks | Specified |
| NFR-06 | Gate 4, auto-fail | Synthetic-data pattern scan | Specified |
| NFR-07 | Review rubric | Decision trace schema tests | Specified |
| NFR-08 | AC-18 | Path traversal tests | Specified |
| NFR-09 | AC-06, security suite | Oversized input tests | Specified |
| NFR-10 | Gate 2, Gate 10 | Clean rebuild from release ZIP | Specified |
| NFR-11 | Gate 1 | This matrix completeness check | Specified |
| NFR-12 | Gate 8, AC-14 | Audit tamper tests | Specified |
| NFR-13 | Gate 9 | Benchmark median of ≥5 runs | Specified |
| NFR-14 | Gate 4, Gate 8 | Prohibited import scan | Specified |
| NFR-15 | Docs + UI copy | Disclaimer presence check | Specified |
| NFR-16 | Resilience suite | Idempotent rerun tests | Specified |

---

## Control baseline ↔ acceptance map

| Rule ID | Primary AC | Severity outcome |
|---|---|---|
| VAL-001 | AC-05, AC-15 | `REPAIR_REQUIRED` / quarantine |
| VAL-002 | AC-05 | `REPAIR_REQUIRED` |
| DUP-001 | AC-02 | `REJECTED` |
| DUP-002 | AC-03 | `MANUAL_REVIEW` |
| FRD-001 | AC-01 (negative path) | `HELD` |
| FRD-002 | AC-01 (review path) | `MANUAL_REVIEW` |
| WLS-001 | AC-07 | `HELD` |
| WLS-002 | AC-07 | `MANUAL_REVIEW` |
| LIQ-001 | AC-09 | `HELD` |
| EXP-001 | AC-10 | `HELD` |
| APR-001 | AC-11 | `REJECTED` |
| APR-002 | AC-11, AC-12 | `HELD` |
| CUT-001 | AC-12 | `MANUAL_REVIEW` / next window |
| AUD-001 | AC-14 | Stop / exit 7 |

---

## Mission 1 completeness checklist

| Artifact | Path | Present |
|---|---|---|
| Requirements | `docs/REQUIREMENTS.md` | Yes |
| Traceability | `docs/TRACEABILITY.md` | Yes |
| Ambiguity register | `participant-evidence/01-ambiguity-register.md` | Yes |
| Assumptions | `participant-evidence/01-assumptions.md` | Yes |
| Publishable PRD | `docs/PRD.md` | Yes |
| Change journal entry | `change-control/CHANGE-JOURNAL.md` | Yes |

---

## Coverage summary (Mission 1)

| Category | Count | Specified | Verified |
|---|---:|---:|---:|
| Functional requirements | 17 | 17 | 0 |
| Nonfunctional requirements | 16 | 16 | 0 |
| Control baseline rules | 14 | 14 | 0 |
| Acceptance scenarios | 20 | 20 | 0 |

Verification counts rise as tests and sealed assessments land in later missions.
