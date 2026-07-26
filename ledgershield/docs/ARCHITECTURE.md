# Architecture (Mission 2 placeholder)

**Status:** Outline only — detailed ADRs land in Mission 2.

## Intended runtime topology

```text
Node CLI / scenario runner
        │
        │  argv array + timeouts
        ▼
Python finance-control engine
        │
        │  canonical NDJSON (stdout/files)
        ▼
Node verification + reports + audit packaging
```

## Package boundaries

| Area | Path | Owns |
|---|---|---|
| Ingestion | `python/src/ledgershield/ingestion` | JSON/CSV/NDJSON parse, quarantine |
| Validation | `python/src/ledgershield/validation` | Schema, currency scale, bounds |
| Normalization | `python/src/ledgershield/normalization` | Canonical field mapping |
| Controls | `python/src/ledgershield/controls` | DUP/FRD/WLS/TM/LIQ/EXP/CUT |
| Decision | `python/src/ledgershield/decision` | Precedence merge + trace |
| Approval | `python/src/ledgershield/approval` | SoD + approval state machine |
| Audit | `python/src/ledgershield/audit` | Digest chain |
| Reconciliation | `python/src/ledgershield/reconciliation` | Currency-specific totals |
| Contracts | `python/src/ledgershield/contracts` | NDJSON canonicalize/verify |
| Orchestration | `javascript/src/orchestration` | Process lifecycle |
| Generation | `javascript/src/generation` | Seeded synthetic data |
| Reporting | `javascript/src/reporting` | Operator artifacts |
| Verification | `javascript/src/verification` | Contract + determinism checks |
| CLI | `javascript/src/cli.js` | Command facade |

## Open design work (Mission 2)

- Threat model
- Error and quarantine model
- Approval state machine
- Checkpoint / recovery behavior
- Exact DATA-CONTRACTS.md freeze
