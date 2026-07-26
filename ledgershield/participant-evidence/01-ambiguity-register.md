# Mission 1 — Ambiguity Register

**Document ID:** LS-AMB-001  
**Change request:** CR-001  
**Purpose:** Record finance and control ambiguities, provisional resolutions, and validation needed before implementation freezes.

Status legend:

- `Resolved (guide)` — Workshop guide is authoritative
- `Assumed` — Provisional team resolution; confirm against facilitator rulebook
- `Open` — Blocked on facilitator materials / scenario cards

---

## AMB-01 — What is a duplicate?

| Field | Content |
|---|---|
| Question | What constitutes a duplicate payment? |
| Options | (a) Exact payment ID only (b) Source instruction replay (c) Semantic twin within time window (d) All of the above as distinct rules |
| Resolution | **(d)** Distinct rules: DUP-001 for repeated payment ID or source instruction ID → `REJECTED`; DUP-002 for same debtor, creditor, currency, and amount within **10 scenario minutes** → `MANUAL_REVIEW` unless an approved recurrence marker exists. Similar but legitimate payments must remain separate (AC-04). |
| Status | Resolved (guide) |
| Impact | FR-03, AC-02, AC-03, AC-04 |
| Validation | Golden scenarios for exact ID, source replay, semantic window edge (±10 minutes), recurrence marker present/absent |

---

## AMB-02 — Which control has precedence?

| Field | Content |
|---|---|
| Question | When controls disagree, which outcome wins? |
| Resolution | Authoritative order: `SYSTEM_OR_AUDIT_FAILURE` > `REJECTED` > `HELD` > `REPAIR_REQUIRED` > `MANUAL_REVIEW` > `RELEASE_CANDIDATE`. Later less-severe results cannot overwrite. All contributing results stay in the decision trace. |
| Status | Resolved (guide) |
| Impact | FR-09 |
| Validation | Multi-control conflict fixtures (e.g., VAL repair + FRD hold → HELD; DUP reject + FRD hold → REJECTED) |

---

## AMB-03 — Can a held payment be repaired?

| Field | Content |
|---|---|
| Question | May a `HELD` payment move to `REPAIR_REQUIRED` or be edited in place? |
| Provisional resolution | `HELD` is not silently mutated. Repair applies to schema/data defects (`REPAIR_REQUIRED` / quarantine). A held payment may enter a **new** evaluation run only after an explicit repair or approval event that produces a new input digest. Same run ID + different digest is rejected (idempotency). |
| Status | Assumed |
| Impact | FR-08, FR-09, FR-13, NFR-16 |
| Needs confirmation | Facilitator rulebook repair state machine and whether HELD→RELEASE within same run is ever allowed |
| Validation | State-machine tests; duplicate-execution and digest-mismatch tests |

---

## AMB-04 — How is a currency threshold interpreted?

| Field | Content |
|---|---|
| Question | Are thresholds in major units, minor units, or currency-scaled decimals? |
| Provisional resolution | All monetary thresholds and balances are **integer minor units** for the currency’s catalog scale. Unsupported currencies are rejected; **two decimal places are never assumed**. Oversized integers beyond configured business limit fail validation without truncation (AC-06). |
| Status | Assumed (aligned with guide monetary rules; exact catalog pending) |
| Impact | FR-01, FR-07, NFR-04, VAL-002 |
| Needs confirmation | Synthetic currency catalog and per-rule threshold encoding in rulebook |
| Validation | Currency scale matrix tests; overflow/limit tests |

---

## AMB-05 — Which valuation time applies?

| Field | Content |
|---|---|
| Question | For FX/reconciliation and exposure, which timestamp is authoritative? |
| Provisional resolution | Business rules use **scenario-supplied UTC evaluation time** (`valueEpochMs` / scenario clock). Cross-currency totals require an explicit synthetic rate, rate source, **and** valuation timestamp. System wall clock is forbidden for business decisions. |
| Status | Assumed |
| Impact | FR-07, FR-10, AC-20 |
| Needs confirmation | Whether payment value time or scenario evaluation time wins when both present and differ |
| Validation | Twin fixtures differing only by valuation timestamp; currency-specific totals |

---

## AMB-06 — What constitutes maker-checker separation?

| Field | Content |
|---|---|
| Question | How is segregation of duties enforced? |
| Resolution | Maker (creator) and checker (approver) must be different actors (APR-001 → `REJECTED` if same). Approvals require authorized role, valid sequence, and validity window (APR-002). Out-of-order approvals and approval after cut-off are controlled defects. Approval replay must be detected (AC-13). |
| Status | Resolved (guide) |
| Impact | FR-08, AC-11, AC-12, AC-13 |
| Validation | Same-user create/approve; role missing; expired approval; replayed approval event |

---

## AMB-07 — Fraud score boundaries

| Field | Content |
|---|---|
| Question | Are FRD thresholds inclusive? |
| Resolution | Score ≥ 7000 → `HELD` (FRD-001). Score from **4000 through 6999** → `MANUAL_REVIEW` (FRD-002). Below 4000 contributes no FRD hold/review by itself. |
| Status | Resolved (guide) |
| Impact | FR-04 |
| Validation | Boundary tests at 3999, 4000, 6999, 7000 |

---

## AMB-08 — Watchlist similarity authority

| Field | Content |
|---|---|
| Question | Who decides whether a name matches? |
| Resolution | Only the deterministic normalized-token similarity defined in `SYNTHETIC-CONTROL-RULEBOOK.md`. Participants must not ask an online model to decide. Exact → HELD; alias/similarity → MANUAL_REVIEW; ambiguity must not silently clear (AC-07). |
| Status | Resolved (guide); algorithm details Open until rulebook loaded |
| Impact | FR-05 |
| Validation | Exact, alias, below-threshold, and tie-behavior fixtures once rulebook arrives |

---

## AMB-09 — Cut-off routing

| Field | Content |
|---|---|
| Question | Is late arrival always MANUAL_REVIEW or sometimes next-window routing? |
| Resolution | CUT-001 allows `MANUAL_REVIEW` **or** next-window routing **according to the scenario**. |
| Status | Resolved (guide); per-scenario behavior Open |
| Impact | FR-08, AC-12 |
| Validation | Scenario-tagged cut-off cards |

---

## AMB-10 — Quarantine vs REPAIR_REQUIRED

| Field | Content |
|---|---|
| Question | When is a record quarantined vs labeled REPAIR_REQUIRED? |
| Provisional resolution | Unparseable / unsafe records (malformed JSON/CSV, encoding failures, path traversal attempts, oversized lines) go to **quarantine** with reason codes and do not enter domain evaluation. Parseable but schema-invalid domain records receive `REPAIR_REQUIRED` (VAL-001/002). |
| Status | Assumed |
| Impact | FR-01 |
| Needs confirmation | Facilitator quarantine schema |
| Validation | Malformed vs schema-invalid fixture pair |

---

## Summary counts

| Status | Count |
|---|---:|
| Resolved (guide) | 6 |
| Assumed | 4 |
| Open (detail pending) | 0 standalone; details nested under AMB-05, AMB-08, AMB-09 |

No Open item blocks Mission 1 documentation. Assumed items **do** block hard-coding of contested math in Mission 6 until facilitator confirmation or ADR acceptance.
