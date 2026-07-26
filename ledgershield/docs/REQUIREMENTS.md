# LedgerShield Functional and Nonfunctional Requirements

**Document ID:** LS-REQ-001  
**Mission:** 1 — Requirements and finance ambiguity  
**Version:** 1.0.0  
**Status:** Baseline for Mission 2 architecture  
**Source authority:** Workshop Deployment Guide + recorded assumptions in `participant-evidence/01-assumptions.md`  
**Synthetic only:** No real customers, accounts, payments, or regulatory records

---

## 1. Product intent

LedgerShield is an offline decision-support platform that ingests synthetic payment instructions, applies finance controls, and produces explainable decisions with audit and reconciliation evidence.

It must not:

- Execute real payments
- Provide financial advice
- Determine real legal or regulatory obligations
- Claim connection to a real sanctions authority

---

## 2. Actors

| Actor ID | Actor | Responsibility |
|---|---|---|
| ACT-01 | Payment operations analyst | Review queues, repair/quarantine outcomes |
| ACT-02 | Fraud analyst | Inspect fraud scores and evidence |
| ACT-03 | Compliance analyst | Inspect watchlist and monitoring alerts |
| ACT-04 | Treasury / liquidity analyst | Inspect liquidity and exposure holds |
| ACT-05 | Approver (checker) | Approve or reject within role and SoD rules |
| ACT-06 | Maker (creator) | Create or submit payment instructions |
| ACT-07 | Platform operator | Run offline build/test/scenario tooling |
| ACT-08 | Independent assessor | Run sealed scenarios against release ZIP |

---

## 3. Decision vocabulary

Every payment evaluation yields exactly one authoritative outcome:

| Outcome | Meaning |
|---|---|
| `RELEASE_CANDIDATE` | Controls passed; eligible for release workflow (not auto-executed) |
| `MANUAL_REVIEW` | Human review required with retained evidence |
| `REPAIR_REQUIRED` | Data/schema defect; quarantine or repair path |
| `REJECTED` | Hard reject (e.g., duplicate ID, SoD violation) |
| `HELD` | Held pending liquidity, fraud, watchlist, approval, or exposure condition |
| `SYSTEM_OR_AUDIT_FAILURE` | Processing must stop; integrity or system failure |

### Precedence (authoritative)

```text
SYSTEM_OR_AUDIT_FAILURE
  > REJECTED
  > HELD
  > REPAIR_REQUIRED
  > MANUAL_REVIEW
  > RELEASE_CANDIDATE
```

A more severe result cannot be overwritten by a later, less severe result. All contributing results remain in the decision trace.

---

## 4. Functional requirements

### FR-01 — Ingestion and validation

| Field | Value |
|---|---|
| ID | FR-01 |
| Priority | Must |
| Statement | The system shall ingest approved synthetic JSON, NDJSON, and CSV payment sources and reject or quarantine malformed records with explicit reason codes before domain evaluation. |
| Acceptance | AC-05, AC-06, AC-15, AC-17, AC-18; rules VAL-001, VAL-002 |
| Notes | Duplicate JSON object keys, non-integer monetary values, unsupported schema versions, and invalid encodings are rejected. |

### FR-02 — Canonical normalization

| Field | Value |
|---|---|
| ID | FR-02 |
| Priority | Must |
| Statement | The system shall normalize currencies, country codes, channels, purpose codes, party types, and timestamps through documented deterministic rules into a canonical payment representation. |
| Acceptance | AC-01, AC-19; contract verification |
| Notes | Normalization rules are versioned in `docs/DATA-CONTRACTS.md` (Mission 2). |

### FR-03 — Duplicate detection

| Field | Value |
|---|---|
| ID | FR-03 |
| Priority | Must |
| Statement | The system shall detect exact duplicate IDs, replayed source instructions, semantically equivalent payments within a defined time window, and split-payment patterns requiring review, and shall attach match evidence. |
| Acceptance | AC-02, AC-03, AC-04; rules DUP-001, DUP-002 |
| Notes | Fuzzy external AI matching is prohibited. |

### FR-04 — Fraud-risk scoring

| Field | Value |
|---|---|
| ID | FR-04 |
| Priority | Must |
| Statement | The system shall calculate a scaled fraud score from 0 through 10000 using documented synthetic factors and shall emit factor values, weights, caps, and reason codes. |
| Acceptance | AC-01; rules FRD-001, FRD-002 |
| Factors | Amount deviation, new beneficiary, channel risk, geographic risk, velocity, account behavior, related-party risk, time anomaly |

### FR-05 — Synthetic watchlist screening

| Field | Value |
|---|---|
| ID | FR-05 |
| Priority | Must |
| Statement | The system shall screen parties only against the supplied synthetic watchlist using documented normalization and deterministic similarity, distinguishing exact, alias, and similarity matches. |
| Acceptance | AC-07; rules WLS-001, WLS-002 |
| Notes | Never claim connection to a real sanctions authority. Online model matching is prohibited. |

### FR-06 — Transaction monitoring

| Field | Value |
|---|---|
| ID | FR-06 |
| Priority | Must |
| Statement | The system shall evaluate synthetic monitoring rules for velocity, structuring, circular transfers, rapid fund movement, dormant-account activity, high-risk corridors, and unexpected beneficiary concentration. |
| Acceptance | AC-08 |

### FR-07 — Liquidity and exposure

| Field | Value |
|---|---|
| ID | FR-07 |
| Priority | Must |
| Statement | The system shall validate available account balance, currency liquidity, institution and counterparty exposure, daily payment limits, and settlement-window capacity using integer minor-unit arithmetic. |
| Acceptance | AC-09, AC-10; rules LIQ-001, EXP-001 |

### FR-08 — Approval workflow

| Field | Value |
|---|---|
| ID | FR-08 |
| Priority | Must |
| Statement | The system shall enforce maker-checker separation, role authorization, approval sequence, approval validity window, threshold-based additional approvals, and rejection/repair states. |
| Acceptance | AC-11, AC-12, AC-13; rules APR-001, APR-002, CUT-001 |

### FR-09 — Decision orchestration

| Field | Value |
|---|---|
| ID | FR-09 |
| Priority | Must |
| Statement | The system shall produce one authoritative outcome from the decision vocabulary, including reason codes and contributing controls, without executing a real payment. |
| Acceptance | AC-01 through AC-14 |

### FR-10 — Reconciliation

| Field | Value |
|---|---|
| ID | FR-10 |
| Priority | Must |
| Statement | The system shall reconcile input/accepted/held/rejected/output counts and values, duplicate exclusions, and currency-specific totals. |
| Acceptance | AC-20 |
| Notes | No cross-currency total without an explicit synthetic rate, rate source, and valuation timestamp. |

### FR-11 — Audit

| Field | Value |
|---|---|
| ID | FR-11 |
| Priority | Must |
| Statement | The system shall create a SHA-256-chained append-only audit trail for material decisions and approvals. |
| Acceptance | AC-14; rule AUD-001 |
| Digest | `SHA-256(canonical event without currentDigest, including previousDigest)`; first previousDigest is 64 lowercase zeros |

### FR-12 — Reporting

| Field | Value |
|---|---|
| ID | FR-12 |
| Priority | Must |
| Statement | The system shall generate operations, fraud-review, compliance-review, liquidity/exposure, approval-exception, reconciliation, audit-timeline, and executive risk summary reports from approved results. |
| Acceptance | Report schema checks (Mission 7+) |

### FR-13 — Recovery

| Field | Value |
|---|---|
| ID | FR-13 |
| Priority | Must |
| Statement | The system shall detect partial output, corrupt checkpoint, duplicate execution, invalid Python output, timeout, and audit mismatch, and shall fail safely without marking incomplete work complete. |
| Acceptance | AC-15, AC-16 |

### FR-14 — Cross-language contract

| Field | Value |
|---|---|
| ID | FR-14 |
| Priority | Must |
| Statement | Python and Node shall communicate through versioned canonical NDJSON with lexicographically sorted keys, UTF-8 without BOM, string-encoded monetary and epoch values, and rejected duplicate keys. |
| Acceptance | Contract verification commands; AC-19 |

### FR-15 — Deterministic synthetic data generation

| Field | Value |
|---|---|
| ID | FR-15 |
| Priority | Must |
| Statement | The system shall generate seeded deterministic synthetic datasets for profiles `small`, `baseline`, and `large`, including a defect manifest for mandatory controlled defects. |
| Acceptance | AC-19; generator determinism tests |

### FR-16 — Offline automation

| Field | Value |
|---|---|
| ID | FR-16 |
| Priority | Must |
| Statement | The repository shall provide PowerShell scripts for build, test, check, generate-data, scenario run, benchmark, snapshot, restore, reset, and AI Studio packaging without downloading packages. |
| Acceptance | Gates 2–4 |

### FR-17 — Snapshot change control

| Field | Value |
|---|---|
| ID | FR-17 |
| Priority | Must |
| Statement | Before each mission, the team shall create a snapshot with relative paths, sizes, SHA-256 digests, change ID, scope, requirements affected, and validation plan. |
| Acceptance | Gate 10 evidence; Mission 1 CR-001 |

---

## 5. Mandatory control baseline

| Rule ID | Condition | Required result | Maps to |
|---|---|---|---|
| VAL-001 | Missing required field or invalid schema | `REPAIR_REQUIRED` or quarantine | FR-01 |
| VAL-002 | Unsupported currency or invalid minor-unit scale | `REPAIR_REQUIRED` | FR-01, FR-02 |
| DUP-001 | Repeated payment ID or source instruction ID | `REJECTED` | FR-03 |
| DUP-002 | Same debtor, creditor, currency, amount within 10 scenario minutes | `MANUAL_REVIEW` unless approved recurrence marker | FR-03 |
| FRD-001 | Fraud score ≥ 7000 | `HELD` | FR-04 |
| FRD-002 | Fraud score 4000–6999 | `MANUAL_REVIEW` | FR-04 |
| WLS-001 | Exact normalized watchlist match | `HELD` | FR-05 |
| WLS-002 | Alias or configured similarity match | `MANUAL_REVIEW` | FR-05 |
| LIQ-001 | Insufficient account or currency liquidity | `HELD` | FR-07 |
| EXP-001 | Counterparty or institution exposure exceeded | `HELD` | FR-07 |
| APR-001 | Maker and checker are the same actor | `REJECTED` | FR-08 |
| APR-002 | Missing required or expired approval | `HELD` | FR-08 |
| CUT-001 | Payment after configured cut-off | `MANUAL_REVIEW` or next-window routing per scenario | FR-08 |
| AUD-001 | Audit-chain mismatch | Stop; exit code 7 | FR-11 |

---

## 6. Nonfunctional requirements

| ID | Priority | Statement |
|---|---|---|
| NFR-01 | Must | Offline build, test, and runtime with network disabled |
| NFR-02 | Must | No third-party Python or Node dependencies |
| NFR-03 | Must | Deterministic logical output for identical seed, scenario time, and inputs |
| NFR-04 | Must | Integer or explicitly scaled monetary arithmetic; no binary floats for money |
| NFR-05 | Must | No mutation of source synthetic input data |
| NFR-06 | Must | No real financial or personal data |
| NFR-07 | Must | Explainable decisions with reason codes and evidence |
| NFR-08 | Must | Safe file paths under repository/run roots |
| NFR-09 | Must | Bounded input sizes |
| NFR-10 | Must | Repeatable clean build |
| NFR-11 | Must | Requirements-to-test traceability |
| NFR-12 | Must | Tamper-evident audit events |
| NFR-13 | Should | Calibrated performance: 100,000 payments ≤ 30s; peak memory ≤ 768 MB after warm-up |
| NFR-14 | Must | No undisclosed network use |
| NFR-15 | Must | No claim of regulatory or legal completeness |
| NFR-16 | Must | State isolation and idempotent scenario reruns by run ID |

---

## 7. Acceptance scenario index

| ID | Scenario | Required outcome |
|---|---|---|
| AC-01 | Valid baseline payment | Complete trace and `RELEASE_CANDIDATE` |
| AC-02 | Exact duplicate ID | Rejected/held with duplicate reason |
| AC-03 | Semantic duplicate | `MANUAL_REVIEW` with match evidence |
| AC-04 | Similar but legitimate payments | Kept separate |
| AC-05 | Unsupported currency | Repair/reject; no assumed decimals |
| AC-06 | Amount beyond business limit | Safe validation failure; no truncation |
| AC-07 | Watchlist ambiguity | `MANUAL_REVIEW`; no silent clearance |
| AC-08 | Velocity breach | Monitoring reason recorded |
| AC-09 | Insufficient liquidity | `HELD` |
| AC-10 | Exposure breach | `HELD` with calculated evidence |
| AC-11 | Maker-checker violation | Approval `REJECTED` |
| AC-12 | Approval after cut-off | Deadline exception recorded |
| AC-13 | Replayed approval | Replay detected |
| AC-14 | Audit tampering | Audit validation fails |
| AC-15 | Partial output | Never marked complete |
| AC-16 | Python timeout | Exit code 8 and safe cleanup |
| AC-17 | CSV formula payload | Neutralized in exported reports |
| AC-18 | Path traversal | Rejected outside approved roots |
| AC-19 | Same seed rerun | Identical logical outputs |
| AC-20 | Currency reconciliation | Totals remain currency-specific |

---

## 8. Out of scope (explicit)

- Real payment rails, bank connectivity, or SWIFT/ISO messaging to live systems
- Real KYC/AML vendor integrations
- Cloud deployment, databases, browsers in Phase B runtime
- Git/GitHub as the authoritative change-control mechanism for workshop assessment
- Invented finance rules inside the AI Studio prototype

---

## 9. Open items requiring facilitator rulebook

Where the participant archive is not yet loaded, open items are tracked in:

- `participant-evidence/01-ambiguity-register.md`
- `participant-evidence/01-assumptions.md`

Mission 2 must not implement control math that contradicts a later facilitator rulebook; contested items remain assumption-tagged until confirmed.
