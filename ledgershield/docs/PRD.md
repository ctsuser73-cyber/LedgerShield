# LedgerShield Product Requirements Document (PRD)

| Field | Value |
|---|---|
| Product | LedgerShield |
| Document ID | LS-PRD-001 |
| Version | 1.0.0 |
| Status | Draft — ready for internal review / later publication |
| Classification | Synthetic workshop product; not a production banking system |
| Audience | Product, engineering, risk, compliance training facilitators, assessors |
| Related | `docs/REQUIREMENTS.md`, `docs/TRACEABILITY.md`, `participant-evidence/01-*.md` |

---

## 1. Executive summary

LedgerShield is an offline decision-support product that evaluates synthetic domestic and cross-border payment instructions for **Northstar Global Payments**, a fictional institution. Before a payment can be considered releasable, LedgerShield runs validation, duplicate detection, fraud scoring, synthetic watchlist screening, transaction monitoring, liquidity and exposure checks, cut-off evaluation, and maker-checker approval controls.

The product produces an explainable decision, currency-specific reconciliation, and a tamper-evident audit trail. It does **not** move money, connect to real banks, or assert real regulatory determinations.

**North star outcome:** Train and assess engineering teams on building financially careful, testable, auditable control software with AI-assisted development—without sacrificing monetary correctness, determinism, or human review.

---

## 2. Problem statement

Cross-border payment operations must apply multiple controls under messy input conditions: duplicated files, malformed messages, adversarial payloads, liquidity pressure, and segregation-of-duties constraints. Typical failures in software projects include:

- Floating-point money and assumed currency scales
- Ambiguous duplicate definitions
- Unexplained model-like matching
- Weak auditability
- Hidden network or package dependencies that break offline assessment

LedgerShield forces teams to confront these failure modes with a sealed, offline, dual-language architecture.

---

## 3. Goals and non-goals

### Goals

1. Deliver an offline Python finance-control engine and Node orchestration layer with a canonical NDJSON contract.
2. Make every material decision explainable (reason codes, evidence, contributing controls).
3. Guarantee deterministic logical outputs for identical seed, scenario clock, and inputs.
4. Enforce maker-checker separation and a hash-chained audit log.
5. Prove quality through automated gates, golden scenarios, adversarial cases, and independent sealed assessment.
6. Optionally hand off sanitized artifacts to a Google AI Studio UI prototype without inventing finance rules.

### Non-goals

- Real payment execution or payment-rail connectivity
- Real sanctions / KYC / AML vendor integration
- Production authentication, multi-tenant SaaS, or cloud ops
- Third-party package ecosystems in the assessed runtime
- Treating AI-generated claims as authoritative without tests

---

## 4. Users and primary jobs

| Persona | Job to be done |
|---|---|
| Payment operations analyst | Triage queues; understand why an item is held, rejected, or needs repair |
| Fraud analyst | Inspect score factors and evidence; escalate true high-risk cases |
| Compliance analyst | Review watchlist and monitoring alerts without silent clearance |
| Treasury analyst | Understand liquidity and exposure holds with calculated evidence |
| Approver | Approve/reject within role, sequence, and SoD constraints |
| Platform operator | Run offline build/test/scenario tooling and produce release evidence |
| Assessor | Validate a clean release ZIP against sealed scenarios with network off |

---

## 5. Product principles

1. **Money is exact** — integer minor units; explicit Decimal only where defined; never binary floats for decisions.
2. **Python decides; Node orchestrates** — avoid JS precision and duplicate-key ambiguity on untrusted finance JSON.
3. **Severity wins** — decision precedence is total and irreversible toward leniency.
4. **Explain or it did not happen** — no silent clears; retain contributing control results.
5. **Determinism is a feature** — scenario clock, sorted outputs, seeded generator.
6. **Offline by design** — no packages, no network imports, no cloud keys in Phase B.
7. **Synthetic only** — fictional parties, accounts, and watchlists.
8. **Human review remains the confidence source** — Cursor accelerates; tests and review authorize.

---

## 6. Scope

### In scope (MVP capstone)

```text
Synthetic sources → ingest/validate → normalize → duplicates →
fraud/compliance → liquidity/exposure → decision → approval →
reconciliation/audit → operational reports
```

Including:

- Seeded synthetic data generation (`small` / `baseline` / `large`)
- Mandatory controlled defects and defect manifests
- Snapshot-based change control
- Security and resilience handling for adversarial inputs
- Performance measurement against calibrated targets
- Release ZIP with SHA-256 manifest
- Optional AI Studio handoff pack and fidelity report

### Out of scope

Listed in `docs/REQUIREMENTS.md` §8.

---

## 7. User-visible outcomes

For each evaluated payment, operators can see:

- Authoritative decision label
- Reason codes and contributing controls
- Fraud score components (when applicable)
- Watchlist match class (exact / alias / similarity) and evidence
- Liquidity / exposure calculations that caused holds
- Approval exceptions (SoD, expiry, cut-off, replay)
- Reconciliation totals by currency
- Audit timeline with digest chain integrity status

Decision labels:

`RELEASE_CANDIDATE` · `MANUAL_REVIEW` · `REPAIR_REQUIRED` · `REJECTED` · `HELD`

---

## 8. Functional capability map

| Capability | Requirement IDs | MVP |
|---|---|---|
| Ingestion & validation | FR-01 | Yes |
| Canonical normalization | FR-02 | Yes |
| Duplicate / replay detection | FR-03 | Yes |
| Fraud-risk scoring | FR-04 | Yes |
| Synthetic watchlist screening | FR-05 | Yes |
| Transaction monitoring | FR-06 | Yes |
| Liquidity & exposure | FR-07 | Yes |
| Approval / SoD workflow | FR-08 | Yes |
| Decision orchestration | FR-09 | Yes |
| Reconciliation | FR-10 | Yes |
| Audit chain | FR-11 | Yes |
| Reporting | FR-12 | Yes |
| Recovery / idempotency | FR-13 | Yes |
| Cross-language contract | FR-14 | Yes |
| Synthetic data platform | FR-15 | Yes |
| Offline automation | FR-16 | Yes |
| Snapshot change control | FR-17 | Yes |

Detailed statements, control rules, and acceptance scenarios: `docs/REQUIREMENTS.md`.

---

## 9. Experience requirements (Phase C prototype)

When Phase C is enabled, the **LedgerShield Payment Risk Operations Console** presents:

1. Executive risk overview  
2. Payment operations queue  
3. Payment detail  
4. Fraud-risk explanation  
5. Synthetic watchlist matches  
6. Transaction-monitoring alerts  
7. Liquidity and exposure  
8. Approval exceptions  
9. Reconciliation  
10. Audit timeline  

Prototype constraints:

- Sanitized sample data and golden results only
- Accessible labels, keyboard navigation, visible focus, readable contrast
- Narrow-screen behavior and empty/error states
- Prominent synthetic-data disclaimer
- No invented finance fields or rules

---

## 10. Technical constraints (non-negotiable)

| Constraint | Detail |
|---|---|
| Languages | Python 3.12+, Node.js 20+ |
| Dependencies | Standard libraries only |
| OS tooling | PowerShell 7 scripts |
| Persistence | Local files; no database |
| Network | Prohibited in production code and Phase B assessment |
| Contract | Canonical NDJSON, sorted keys, string money/epochs |
| Time | Scenario UTC clock only for business rules |
| Hashing | SHA-256 audit chain; lowercase hex digests |
| Change control | Snapshots + manifests (Git not required for assessment) |

---

## 11. Quality bar and acceptance

### Mandatory gates

1. Requirements IDs + traceability complete  
2. Offline `build.ps1`  
3. Offline `test.ps1`  
4. Offline `check.ps1`  
5. Independent sealed scenarios  
6. Determinism  
7. Monetary correctness  
8. Security and resilience baseline  
9. Calibrated performance (when assessed)  
10. Reproducible release ZIP  
11. AI Studio fidelity (when Phase C assessed)

### Passing standard

≥ 75% weighted score **and** all mandatory gates. Automatic failures include real data, third-party deps, float money, assumed currency decimals, non-determinism, undetected audit tamper, SoD bypass, and accepting invented AI Studio rules.

### Acceptance scenarios

AC-01 … AC-20 as listed in `docs/REQUIREMENTS.md` §7.

---

## 12. Success metrics (workshop)

| Metric | Target |
|---|---|
| Mandatory gate pass rate | 100% of mandatory gates |
| Overall rubric score | ≥ 75% |
| Determinism | Identical logical hashes on rerun |
| Audit integrity | 100% tamper detection on AC-14 fixtures |
| SoD enforcement | 100% APR-001 rejection on same-actor approve |
| Performance (calibrated) | Median ≤ target after warm-up |
| Evidence completeness | All Mission 1–15 artifacts present for release |

---

## 13. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Ambiguous finance rules | Ambiguity register + assumptions log + ADR freeze |
| AI hallucination of controls | Tests-first; reject unverified claims; independent checker |
| JS numeric precision | Python authoritative; Node string money; contract verify |
| Hidden dependencies | `check.ps1` scans; offline assessment |
| Non-determinism | Scenario clock; sorted serialization; seeded xorshift32 |
| Audit/reconciliation false comfort | Chained digests; currency-specific totals; RCA mission |

---

## 14. Rollout plan (training delivery)

| Day | Focus | Publishable outputs |
|---|---|---|
| 1 | Requirements, ambiguity, architecture kickoff | This PRD, requirements, traceability, evidence |
| 2 | Repo automation + synthetic data | Generator, schemas, defect manifest |
| 3 | Tests + Python controls + Node orchestration | Passing unit/contract/integration suites |
| 4 | Security, resilience, performance, RCA | Hardened build + reports |
| 5 | Peer review, release, AI Studio handoff | Release ZIP + demo |

---

## 15. Publishing notes

This PRD is safe to publish as a **synthetic training product specification** provided that:

- All examples remain fictional (`PARTY*`, `PAY*`, `example.test`-style identifiers)
- Disclaimers remain visible in README, PRD, and any UI prototype
- No facilitator sealed answers or real customer data are included
- Version and status fields are updated when assumptions are reconciled with the participant archive

### Suggested public abstract

> LedgerShield is a synthetic, offline payment-control training platform. Teams build a Python decision engine and Node orchestration layer that validate payments, score fraud risk, screen a synthetic watchlist, enforce liquidity and maker-checker controls, and emit explainable decisions with a tamper-evident audit chain—using standard libraries only.

---

## 16. Document control

| Version | Date | Change |
|---|---|---|
| 1.0.0 | 2026-07-26 | Mission 1 baseline PRD authored from workshop guide + recorded assumptions |

**Approvals (workshop team):**

| Role | Name | Date | Signature |
|---|---|---|---|
| Requirements / finance-control lead | | | |
| Python implementation lead | | | |
| Node orchestration lead | | | |
| Test / validation lead | | | |
| Security / release lead | | | |
