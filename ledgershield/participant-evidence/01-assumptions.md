# Mission 1 — Assumptions Log

**Document ID:** LS-ASM-001  
**Change request:** CR-001  
**Rule:** Every assumption is falsifiable. If facilitator materials contradict an assumption, update this log, requirements, and traceability before implementation proceeds.

---

## A-01 — Source material availability

| Field | Content |
|---|---|
| Assumption | Participant archive files (`CAPSTONE-BRIEF.md`, `SYNTHETIC-CONTROL-RULEBOOK.md`, scenario cards, etc.) were not present in the workspace at Mission 1 start. Requirements are derived from the Workshop Deployment Guide and marked for reconciliation when the archive arrives. |
| Risk | Medium — rulebook may add controls or refine similarity/thresholds |
| Mitigation | Ambiguity register; no irreversible control math in Mission 1; ADR gate in Mission 2 |
| Owner | Requirements lead |
| Expiry | Upon loading participant archive |

---

## A-02 — Contract version

| Field | Content |
|---|---|
| Assumption | Initial cross-language contract version is `1.0` as shown in the guide sample NDJSON. |
| Risk | Low |
| Mitigation | `contractVersion` required on every record; unsupported versions → exit code 4 |
| Owner | Architecture lead |

---

## A-03 — Semantic duplicate window

| Field | Content |
|---|---|
| Assumption | DUP-002 window is exactly 10 scenario minutes inclusive on both edges unless the rulebook states otherwise. |
| Risk | Low–medium |
| Mitigation | Boundary tests; scenario overrides documented per card |
| Owner | Finance-control lead |

---

## A-04 — Held payment repair path

| Field | Content |
|---|---|
| Assumption | Held payments are not edited in place inside a completed run. Remediation requires a new evaluation with a new input digest (see AMB-03). |
| Risk | Medium |
| Mitigation | State-machine ADR in Mission 2; facilitator confirmation |
| Owner | Finance-control lead |

---

## A-05 — Valuation time precedence

| Field | Content |
|---|---|
| Assumption | When payment `valueEpochMs` and scenario evaluation time differ, **scenario evaluation time** governs cut-off, velocity windows, and approval validity unless a scenario card explicitly binds a rule to payment value time. Reconciliation FX uses the explicitly supplied valuation timestamp. |
| Risk | Medium |
| Mitigation | AMB-05 open confirmation; dual-timestamp fixtures |
| Owner | Finance-control lead |

---

## A-06 — Monetary encoding in Node

| Field | Content |
|---|---|
| Assumption | Node treats authoritative monetary and epoch values as strings at all times for business decisions. Conversion to `Number` is allowed only after an explicit safe-integer range check and never for control outcomes. |
| Risk | Low (guide-aligned) |
| Mitigation | Contract tests; lint/check for prohibited numeric money fields in NDJSON |
| Owner | Node orchestration lead |

---

## A-07 — Repository package layout

| Field | Content |
|---|---|
| Assumption | Python code lives in importable package `ledgershield` under `python/src`. Node entrypoint is `javascript/src/cli.js` (facade) with modules under `javascript/src/*` for maintainability, matching workshop script expectations. |
| Risk | Low |
| Mitigation | `build.ps1` / `test.ps1` path contracts; README layout section |
| Owner | Engineering lead |

---

## A-08 — Change control without Git

| Field | Content |
|---|---|
| Assumption | Workshop assessment uses snapshot manifests, not Git history. A local Git repo may exist for the learner’s convenience but is not an acceptance artifact and must not replace `scripts/snapshot.ps1`. |
| Risk | Low |
| Mitigation | Release ZIP + SHA-256 manifest are authoritative |
| Owner | Release lead |

---

## A-09 — Performance targets

| Field | Content |
|---|---|
| Assumption | Until hardware calibration, the aspirational target remains 100,000 payments ≤ 30 seconds and ≤ 768 MB peak after warm-up; facilitator may recalibrate. |
| Risk | Low for Mission 1 |
| Mitigation | Benchmark script records environment; median of ≥5 measured runs |
| Owner | Performance lead |

---

## A-10 — AI Studio non-authority

| Field | Content |
|---|---|
| Assumption | Phase C prototype is presentation-only. Offline golden results remain authoritative; any AI Studio-invented rule is a defect. |
| Risk | Low (guide-aligned) |
| Mitigation | Fidelity report `participant-evidence/15-ai-studio-fidelity.md` |
| Owner | AI Studio handoff lead |

---

## Assumption review checklist

- [x] Assumptions documented for Mission 1
- [x] Linked from requirements and PRD
- [ ] Reconciled against participant archive (pending receipt)
- [ ] Reconciled against sealed scenario outcomes (facilitator Phase B)
