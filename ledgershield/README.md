# LedgerShield

Offline finance-control platform for synthetic cross-border payment risk, fraud, liquidity, and compliance decision support.

**Status:** Mission 1 complete (requirements, ambiguity, assumptions, publishable PRD)  
**Runtime:** Python 3.12+ and Node.js 20+ standard libraries only  
**Source control:** Snapshot-based change control (no Git required for the workshop solution)

## What this is

LedgerShield evaluates synthetic payment instructions and produces explainable decisions:

`RELEASE_CANDIDATE` | `MANUAL_REVIEW` | `REPAIR_REQUIRED` | `REJECTED` | `HELD`

It does **not** execute real payments, provide financial advice, or determine real legal/regulatory obligations.

## Repository layout

```text
ledgershield/
├── docs/                    # PRD, requirements, architecture, contracts
├── python/src/ledgershield/ # Authoritative finance-control engine
├── python/test/             # Python unittest suites
├── javascript/src/          # Orchestration, CLI, reporting, generation
├── javascript/test/         # Node node:test suites
├── test-package/            # Playwright UI/API harness (npm allowed here only)
├── synthetic-data/          # Schemas, manifests, generated/edge datasets
├── scenarios/               # Named scenario definitions
├── expected-results/        # Golden results for acceptance scenarios
├── scripts/                 # Offline build / test / check / snapshot tooling
├── participant-evidence/    # Mission evidence artifacts
├── change-control/          # Change journal, manifests, snapshots
└── ai-studio-handoff/       # Sanitized Phase C handoff pack
```

### Maintainability conventions

| Concern | Convention |
|---|---|
| Finance rules | Only under `python/src/ledgershield/` |
| Process orchestration | Only under `javascript/src/` |
| UI/API Playwright QA | Only under `test-package/` (isolated npm) |
| Cross-language I/O | Canonical NDJSON contracts in `docs/DATA-CONTRACTS.md` |
| Evidence | One mission folder prefix in `participant-evidence/` |
| Changes | `CR-NNN` snapshots before each mission |

## Quick start (offline engine)

```powershell
cd ledgershield
.\scripts\build.ps1
.\scripts\test.ps1
.\scripts\check.ps1
```

## UI / API testing (Playwright)

```powershell
cd ledgershield\test-package
npm install
npm run install:browsers
npm test
```

Harness: http://127.0.0.1:4173 — see [`test-package/README.md`](test-package/README.md).  
`check.ps1` ignores `test-package` dependency manifests so the offline assessed engine stays clean.

## Mission progress

| Mission | Focus | Status |
|---|---|---|
| 1 | Requirements, ambiguity, PRD | Complete |
| 2 | Architecture and threat model | Pending |
| 3+ | Automation, data, tests, controls | Pending |

## Documents to publish

- Product Requirements Document: [`docs/PRD.md`](docs/PRD.md)
- Functional requirements: [`docs/REQUIREMENTS.md`](docs/REQUIREMENTS.md)
- Traceability matrix: [`docs/TRACEABILITY.md`](docs/TRACEABILITY.md)

## Safety

Synthetic data only. No real customers, accounts, cards, or regulatory records.
