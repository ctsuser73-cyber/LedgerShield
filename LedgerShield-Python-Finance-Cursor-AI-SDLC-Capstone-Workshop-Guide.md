# LedgerShield

## Advanced Finance Cursor AI SDLC Capstone — Workshop Deployment Guide

**Case study:** Cross-border payment risk, fraud, liquidity, and compliance decision support  
**Level:** Advanced capstone  
**Recommended duration:** 30–36 hours across five training days  
**Team size:** 3–5 participants  
**Languages:** Python 3.12 and JavaScript on Node.js 20+  
**Local dependencies:** Python and Node.js standard libraries only  
**Source control:** No Git or GitHub  
**Local runtime:** No browser, database, Docker, Maven, Gradle, Jest, or package installation  
**Data:** Entirely synthetic; no real customers, accounts, transactions, or regulatory records  

---

# 1. Delivery Model and Platform Boundaries

The workshop has three separate phases.

## Phase A — Cursor-assisted engineering

Participants use Cursor to analyze requirements, create the repository, generate synthetic data, implement code, refactor, test, review, and document decisions.

Cursor AI requires approved network access. Privacy Mode affects retention and model-training treatment but does not make Cursor AI offline.

Rules:

- Use only synthetic workshop material.
- Never enter real banking, customer, payment, card, employee, or regulatory information.
- Exclude generated datasets, archives, build output, and facilitator materials with `.cursorignore`.
- Follow the organization's approved Cursor privacy and data-governance configuration.

If no network is available, Cursor can still act as an editor, but the AI-assisted capstone cannot operate as designed.

Official reference: [Cursor security and AI request handling](https://cursor.com/en-US/security)

## Phase B — Offline engineering assessment

All participant code must build, test, and run with network access disabled.

The local solution requires no:

- Maven
- Gradle
- Jest
- npm installation
- Third-party Python or Node packages
- Docker
- Database
- Browser
- Cloud account
- API key
- Git
- GitHub

## Phase C — Google AI Studio prototype

This is a separate online phase requiring a browser, internet connection, eligible Google access, and acceptance of applicable terms.

The AI Studio result is a presentation and workflow prototype. It is not the authoritative finance decision engine.

Official references:

- [Google AI Studio Build mode](https://ai.google.dev/gemini-api/docs/aistudio-build-mode)
- [Google AI Studio full-stack development](https://ai.google.dev/gemini-api/docs/aistudio-fullstack)

---

# 2. Business Case

**Northstar Global Payments**, a fictional financial institution, processes domestic and cross-border payment instructions for synthetic retail, commercial, and institutional customers.

The institution receives payment instructions from multiple synthetic channels:

- Corporate payment files
- Retail transfer requests
- Treasury instructions
- Correspondent-bank messages
- Merchant settlements
- Refund and reversal requests
- Manual operations adjustments

Before a payment can be released, it must pass several controls:

1. File and schema validation
2. Duplicate-payment detection
3. Account and party validation
4. Fraud-risk assessment
5. Synthetic sanctions and watchlist screening
6. Transaction-monitoring rules
7. Liquidity and exposure checks
8. Cut-off and settlement-window checks
9. Approval and segregation-of-duties controls
10. Audit and reconciliation

Input data may be duplicated, contradictory, incomplete, malformed, late, or deliberately adversarial.

LedgerShield is decision-support software. It must not claim to execute real payments, provide financial advice, or determine real legal or regulatory obligations.

---

# 3. Participant Challenge

Participants must create a complete repository and implement an offline finance-control platform that:

```text
Synthetic payment sources
          ↓
Ingestion and validation
          ↓
Canonical normalization
          ↓
Duplicate detection
          ↓
Fraud and compliance screening
          ↓
Liquidity and exposure checks
          ↓
Decision orchestration
          ↓
Approval workflow
          ↓
Reconciliation and audit
          ↓
Operational reports
```

Participants receive a business brief, synthetic regulatory rulebook, acceptance criteria, scenario cards, and data-generation constraints. They do not receive a completed repository or implementation.

---

# 3A. Delivery Schedule

| Day | Focus | Participant outputs |
|---|---|---|
| Day 1 | Requirements, ambiguity, architecture, threat model | Requirements, traceability, ADRs, security model |
| Day 2 | Repository automation and synthetic-data engineering | Scripts, schemas, generator, defect manifest |
| Day 3 | Tests, Python controls, Node orchestration | Unit, contract, integration, and golden-result tests |
| Day 4 | Security, resilience, performance, incident investigation | Hardened implementation, benchmarks, RCA |
| Day 5 | Peer review, remediation, release, AI Studio handoff | Review evidence, release ZIP, handoff pack, demonstration |

Recommended teaching time is 30–36 hours. A shorter delivery must reduce dataset volume or make the AI Studio phase optional; it must not remove the independent checker, monetary-correctness tests, security scenarios, or audit validation.

---
# 4. Required Toolchain

- Cursor Desktop
- Approved Cursor account or organizational license
- Python 3.12 or later
- Node.js 20 or later
- PowerShell 7
- ZIP extraction
- Approved Cursor connectivity during Phase A
- Optional Google AI Studio access during Phase C

Verify:

```powershell
cursor --version
python --version
node --version
pwsh --version
```

---

# 5. Facilitator Distribution

## Participant archive

```text
ledgershield-capstone-brief/
├── CAPSTONE-BRIEF.md
├── FINANCE-GLOSSARY.md
├── ACCEPTANCE-CRITERIA.md
├── SYNTHETIC-CONTROL-RULEBOOK.md
├── SCENARIO-CARDS.md
├── DATA-GENERATION-CONSTRAINTS.md
├── SECURITY-REQUIREMENTS.md
├── PERFORMANCE-TARGETS.md
├── CURSOR-PROMPT-GUIDE.md
├── templates/
│   ├── ADR-TEMPLATE.md
│   ├── TEST-EVIDENCE-TEMPLATE.md
│   ├── REVIEW-TEMPLATE.md
│   ├── RCA-TEMPLATE.md
│   └── RELEASE-CHECKLIST.md
└── workspace/
    └── README.txt
```

## Facilitator-only archive

```text
ledgershield-facilitator/
├── FACILITATOR-GUIDE.md
├── EXPECTED-RULE-OUTCOMES.md
├── SEALED-SCENARIOS/
├── ADVERSARIAL-DATA/
├── INDEPENDENT-CHECKER/
├── SCORING-RUBRIC.md
├── HINT-LADDER.md
└── REFERENCE-SOLUTION/
```

Facilitator files must never be placed inside the participant Cursor workspace.

---

# 6. Participant Repository

Participants create:

```text
ledgershield/
├── .cursor/
│   └── rules/
│       ├── engineering.mdc
│       ├── finance-controls.mdc
│       ├── security.mdc
│       ├── data-governance.mdc
│       └── testing.mdc
├── docs/
│   ├── REQUIREMENTS.md
│   ├── TRACEABILITY.md
│   ├── ARCHITECTURE.md
│   ├── DATA-CONTRACTS.md
│   ├── DECISION-RULES.md
│   ├── SECURITY-MODEL.md
│   ├── OPERATIONS-RUNBOOK.md
│   └── AI-STUDIO-HANDOFF.md
├── python/
│   ├── src/
│   └── test/
├── javascript/
│   ├── src/
│   └── test/
├── synthetic-data/
│   ├── generated/
│   ├── edge-cases/
│   └── manifests/
├── scenarios/
├── expected-results/
├── reports/
├── quarantine/
├── audit/
├── checkpoints/
├── scripts/
│   ├── build.ps1
│   ├── test.ps1
│   ├── check.ps1
│   ├── generate-data.ps1
│   ├── run-scenario.ps1
│   ├── benchmark.ps1
│   ├── snapshot.ps1
│   ├── restore-snapshot.ps1
│   ├── reset-generated.ps1
│   └── package-ai-studio.ps1
├── participant-evidence/
├── change-control/
│   ├── CHANGE-JOURNAL.md
│   ├── snapshots/
│   └── manifests/
├── ai-studio-handoff/
├── .cursorignore
├── README.md
└── CAPSTONE-RUNBOOK.md
```

Recommended `.cursorignore`:

```text
build/
dist/
reports/generated/
audit/generated/
checkpoints/
change-control/snapshots/
synthetic-data/generated/large/
*.zip
__pycache__/
*.pyc
```

---

# 7. Architecture

## Python finance-control engine

Python owns all parsing and authoritative finance rules:

- Duplicate-aware JSON and NDJSON parsing using `json.loads(..., object_pairs_hook=...)`
- Constrained CSV parsing using the standard `csv` module
- Schema and canonical payment validation
- Party and account-rule evaluation
- Duplicate and replay detection
- Fraud-risk scoring
- Synthetic watchlist screening
- Transaction-monitoring rules
- Liquidity and exposure calculations
- Cut-off evaluation
- Approval-state validation
- Decision and audit-event construction

Malformed JSON, duplicate object keys, non-integer monetary values, unsupported schema versions and invalid encodings must be rejected before domain evaluation.

## JavaScript orchestration layer

Node.js owns workflow orchestration and presentation artifacts:

- Deterministic synthetic-data generation
- CLI commands and scenario selection
- Python process invocation using argument arrays
- Timeout, exit-code, stdout and stderr handling
- Canonical output verification
- Reconciliation and report generation
- Snapshot and checksum tooling
- Node test orchestration

Node must not parse untrusted financial source JSON before Python validates it. This avoids JavaScript precision loss and duplicate-key ambiguity.

## Versioned cross-language contract

Python and Node communicate through canonical NDJSON: one JSON object per UTF-8 line.

```json
{"amountMinor":"125000","channel":"CORPORATE_FILE","contractVersion":"1.0","creditorId":"PARTY0901","currency":"USD","debtorId":"PARTY0001","paymentId":"PAY000001","recordType":"PAYMENT_INPUT","valueEpochMs":"1710000000000"}
```

Contract rules:

- UTF-8 without BOM
- Canonical `\n` line endings
- One complete JSON object per line
- Maximum line size defined in `DATA-CONTRACTS.md`
- Required `contractVersion` and `recordType`
- Lexicographically sorted object keys
- Compact separators with no insignificant whitespace
- Duplicate keys rejected
- JSON numbers and non-finite values prohibited in the cross-language contract
- Monetary amounts, scaled rates, counts that may grow large, and epoch values encoded as canonical decimal strings
- Canonical integer strings match `^(0|-[1-9][0-9]*|[1-9][0-9]*)$`; leading zeros and `-0` are rejected
- Arrays retain defined business order; unordered collections are sorted before serialization
- Unknown fields handled only according to the declared schema-version policy
- Python emits canonical NDJSON; Node verifies and converts approved results into user reports

## Canonical hashing

Both languages must hash the exact UTF-8 bytes of the canonical serialization. The audit-event digest is:

```text
SHA-256(canonical event without currentDigest, including previousDigest)
```

The first event uses 64 lowercase zero characters as `previousDigest`. Digests are lowercase hexadecimal. Runtime timestamps, absolute paths, process IDs and machine-specific values are excluded from logical hashes.

## Monetary calculation rules

- Python `int` is authoritative for minor-unit amounts and scaled rates.
- `decimal.Decimal` is used only for defined division, percentage, or currency-conversion calculations.
- `Decimal` is constructed only from canonical strings or integers, never binary `float`.
- The decimal context, precision and rounding mode are explicit per rule.
- Currency decimal places come from the supplied synthetic currency catalog.
- Unsupported currencies are rejected; two decimal places are never assumed.
- Node treats authoritative monetary and epoch values as strings. Conversion to `Number` is allowed only after an explicit safe-integer range check and never for business decisions.
- Reconciliation is currency-specific unless a synthetic rate, rate source and valuation timestamp are supplied.
## Deterministic time

Business rules use a scenario-supplied UTC evaluation time. They must not call the system clock directly. Dates use ISO `YYYY-MM-DD`; instants use epoch-millisecond strings. All maps, sets and grouped results are explicitly sorted before output. The generator uses a documented algorithm and seed rather than implementation-default randomness. Logical outputs must not contain absolute paths, process IDs, locale-formatted numbers or wall-clock timestamps.

---

# 7A. Exact Local Commands

The team must standardize the Python launcher during preflight. On Windows, use `python` only after confirming it resolves to Python 3.12+. Do not mix `python` and `py` inside participant scripts.

## Build and syntax validation

`build.ps1` performs validation; it does not install or compile third-party software. It must:

1. Resolve and verify the repository root.
2. Create only the approved `build/` directory.
3. Set `PYTHONPYCACHEPREFIX` to `build/pycache` and run `python -m compileall -q python/src python/test`.
4. Run `node --check` against every `.js` file under `javascript/src` and `javascript/test`.
5. Fail immediately with a nonzero exit code.

## Test command

`test.ps1` must resolve the repository root, set `PYTHONPATH` to `python/src`, enumerate Node test files deterministically, and then run in order:

```powershell
$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$env:PYTHONPATH = Join-Path $repoRoot 'python\src'
$env:PYTHONUTF8 = '1'
$env:PYTHONDONTWRITEBYTECODE = '1'

python -m unittest discover -s (Join-Path $repoRoot 'python\test') -p 'test_*.py'
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

$nodeTests = @(Get-ChildItem -LiteralPath (Join-Path $repoRoot 'javascript\test') -Filter '*.test.js' -File | Sort-Object FullName | ForEach-Object FullName)
if ($nodeTests.Count -eq 0) { throw 'No Node test files found.' }
node --test @nodeTests
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

node (Join-Path $repoRoot 'javascript\src\cli.js') verify-contract
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
node (Join-Path $repoRoot 'javascript\src\cli.js') verify-determinism
exit $LASTEXITCODE
```

## Runtime environment

Scripts must set or verify:

```text
PYTHONUTF8=1
PYTHONDONTWRITEBYTECODE=1 during formal tests
TZ=UTC where supported; business logic still uses the scenario clock
```

Scripts must pass file paths as discrete process arguments and must never concatenate an untrusted value into a shell command.

## Network prohibition check

Production code must not import or use Python `socket`, `urllib`, `http.client`, `ftplib`, `smtplib`, or Node `http`, `https`, `net`, `tls`, `dgram`, `dns`, or `fetch`. The checker scans for these and the facilitator also runs Phase B with network disabled.

---

# 8. Synthetic Finance Data

Participants create a seeded deterministic generator.

## Minimum volume

- 20,000 synthetic parties
- 30,000 synthetic accounts
- 100,000 payment instructions
- 5,000 beneficiary records
- 250 synthetic institutions
- 1,000 liquidity positions
- 500 approval users
- 250 synthetic control rules
- 500 synthetic watchlist entries
- 50 named failure scenarios

The facilitator may reduce volume after hardware calibration. The sealed functional assessment uses the baseline-size profile; performance assessment uses the large profile. Participants must support `small`, `baseline`, and `large` generation profiles.`r`n`r`nThe generator uses a documented nonzero 32-bit seed and the `xorshift32` algorithm. Each state transition is normalized with unsigned `>>> 0` semantics in Node. IDs and record order are derived from stable counters, never directory enumeration order.

## Required entities

### Party

- Synthetic party ID
- Party type
- Country code
- Risk category
- Onboarding state
- Synthetic identifiers
- Related-party links

### Account

- Synthetic account ID
- Party ID
- Currency
- Status
- Available balance in minor units
- Daily limit
- Risk flags

### Payment

- Payment ID
- Source instruction ID
- Debtor
- Creditor
- Amount in minor units
- Currency
- Value time
- Channel
- Purpose code
- Origin country
- Destination country
- Free-text reference

### Control rule

- Rule ID
- Rule category
- Applicability
- Threshold
- Time window
- Required evidence
- Result
- Reason code
- Precedence

### Approval event

- Event ID
- Payment ID
- Actor
- Role
- Action
- Scenario time
- Input digest
- Previous-event digest
- Current-event digest

## Mandatory controlled defects

- Duplicate payment IDs
- Semantically duplicate payments with different IDs
- Replayed instructions
- Missing party references
- Closed debtor account
- Unsupported currency
- Incorrect currency decimal scale
- Negative or zero amount
- Oversized monetary integer exceeding the configured business limit
- Invalid country code
- Missing beneficiary information
- Conflicting watchlist matches
- Circular related-party ownership
- Out-of-order approvals
- Same user creates and approves a payment
- Approval after cut-off
- Insufficient liquidity
- Exposure limit breach
- Partial file
- Malformed CSV or JSON
- Unsupported schema version
- Oversized remittance text
- CSV formula injection
- Path traversal attempt
- Audit-chain tampering

Every defect is recorded in a deterministic defect manifest.

---

# 8A. Mandatory Synthetic Control Baseline

The facilitator rulebook may add controls, but it must include these stable rules so all teams implement the same minimum behavior.

| Rule ID | Condition | Required result |
|---|---|---|
| VAL-001 | Missing required field or invalid schema | `REPAIR_REQUIRED` or record quarantine |
| VAL-002 | Unsupported currency or invalid minor-unit scale | `REPAIR_REQUIRED` |
| DUP-001 | Repeated payment ID or source instruction ID | `REJECTED` |
| DUP-002 | Same debtor, creditor, currency and amount within 10 scenario minutes | `MANUAL_REVIEW` unless an approved recurrence marker exists |
| FRD-001 | Fraud score at or above 7000 | `HELD` |
| FRD-002 | Fraud score from 4000 through 6999 | `MANUAL_REVIEW` |
| WLS-001 | Exact normalized synthetic watchlist match | `HELD` |
| WLS-002 | Alias or configured similarity match | `MANUAL_REVIEW` |
| LIQ-001 | Insufficient account or currency liquidity | `HELD` |
| EXP-001 | Counterparty or institution exposure exceeded | `HELD` |
| APR-001 | Maker and checker are the same actor | `REJECTED` |
| APR-002 | Missing required approval or expired approval | `HELD` |
| CUT-001 | Payment arrives after configured cut-off | `MANUAL_REVIEW` or next-window routing according to the scenario |
| AUD-001 | Audit-chain mismatch | Stop processing with exit code 7 |

## Decision precedence

When controls disagree, the authoritative order is:

```text
SYSTEM_OR_AUDIT_FAILURE
    > REJECTED
    > HELD
    > REPAIR_REQUIRED
    > MANUAL_REVIEW
    > RELEASE_CANDIDATE
```

A more severe result cannot be overwritten by a later, less severe result. Every contributing result remains in the decision trace.

## Similarity rule

The synthetic watchlist uses a deterministic normalized-token similarity defined in `SYNTHETIC-CONTROL-RULEBOOK.md`. The rulebook must specify Unicode normalization, case folding, punctuation removal, token ordering, alias handling, threshold and tie behavior. Participants must not ask an online model to decide whether a name matches.

## State isolation and idempotency

- Each scenario runs in its own output directory.
- Re-running a completed scenario with the same run ID returns the prior verified result or fails safely; it must not duplicate audit events.
- A different input digest with an existing run ID is rejected.
- Temporary files are written under the approved run directory and atomically renamed only after validation.

---
# 9. Functional Requirements

## FR-01 — Ingestion and validation

Ingest approved synthetic JSON and CSV. Reject or quarantine malformed records with explicit reason codes.

## FR-02 — Canonical normalization

Normalize currencies, country codes, channels, purpose codes, party types, and timestamps through documented rules.

## FR-03 — Duplicate detection

Detect:

- Exact duplicate IDs
- Replayed source instructions
- Semantically equivalent payments within a defined time window
- Split-payment patterns requiring review

Every match must explain its evidence. Fuzzy external AI matching is prohibited.

## FR-04 — Fraud-risk scoring

Calculate a 0–10000 scaled score using synthetic factors:

- Amount deviation
- New beneficiary
- Channel risk
- Geographic risk
- Velocity
- Account behavior
- Related-party risk
- Time anomaly

Every result includes factor values, weights, caps, and reason codes.

## FR-05 — Synthetic sanctions/watchlist screening

Screen only against the supplied synthetic watchlist.

The system must:

- Normalize names through documented rules.
- Distinguish exact, alias, and configured similarity matches.
- Preserve match evidence.
- Send ambiguous matches to review.
- Never claim connection to a real sanctions authority.

## FR-06 — Transaction monitoring

Evaluate synthetic rules for:

- Velocity
- Structuring patterns
- Circular transfers
- Rapid movement of funds
- Dormant-account activity
- High-risk corridor activity
- Unexpected beneficiary concentration

## FR-07 — Liquidity and exposure

Validate:

- Available account balance
- Currency liquidity
- Institution-level exposure
- Counterparty exposure
- Daily payment limit
- Settlement-window capacity

## FR-08 — Approval workflow

Enforce:

- Maker-checker separation
- Role authorization
- Approval sequence
- Approval validity window
- Additional approval for configured thresholds
- Rejection and repair states

## FR-09 — Decision orchestration

Produce one of:

```text
RELEASE_CANDIDATE
MANUAL_REVIEW
REPAIR_REQUIRED
REJECTED
HELD
```

The decision must include reason codes and contributing controls. It must not execute a real payment.

## FR-10 — Reconciliation

Reconcile:

- Input count and value
- Accepted count and value
- Held count and value
- Rejected count and value
- Output count and value
- Duplicate exclusions
- Currency-specific totals

No cross-currency total may be calculated without an explicit synthetic exchange-rate rule and valuation timestamp.

## FR-11 — Audit

Create a SHA-256-chained append-only audit trail for material decisions and approvals.

## FR-12 — Reporting

Generate:

- Operations queue
- Fraud-review queue
- Compliance-review queue
- Liquidity and exposure report
- Approval exception report
- Reconciliation report
- Audit timeline
- Executive risk summary

## FR-13 — Recovery

Detect partial output, corrupt checkpoint, duplicate execution, invalid Python output, timeout, and audit mismatch.

---

# 10. Nonfunctional Requirements

- Offline build, test, and runtime
- No third-party dependencies
- Deterministic logical output
- Integer or explicitly scaled monetary arithmetic
- No source-data mutation
- No real financial data
- Explainable decisions
- Safe file paths
- Bounded input sizes
- Repeatable clean build
- Requirements-to-test traceability
- Tamper-evident audit events
- Performance measured after warm-up
- No undisclosed network use
- No claim of regulatory or legal completeness

---

# 11. Change Control Without Git

Participants implement snapshot-based change control.

Before each mission:

```powershell
.\scripts\snapshot.ps1 -ChangeId CR-001 -Description "Initial architecture"
```

Each snapshot includes:

- Relative file path
- File size
- SHA-256 digest
- Change-request ID
- Expected file scope
- Requirements affected
- Validation plan

Generated data, Python bytecode, archives, and previous snapshots must be excluded.

---

# 12. Participant Missions

## Mission 1 — Requirements and finance ambiguity

Create:

```text
docs/REQUIREMENTS.md
docs/TRACEABILITY.md
participant-evidence/01-ambiguity-register.md
participant-evidence/01-assumptions.md
```

Resolve or record questions such as:

- What is a duplicate?
- Which control has precedence?
- Can a held payment be repaired?
- How is a currency threshold interpreted?
- Which valuation time applies?
- What constitutes maker-checker separation?

## Mission 2 — Architecture and threat modeling

Design:

- Python/Node boundary
- Canonical NDJSON contract
- Monetary model
- Virtual clock
- Error model
- Quarantine model
- Approval state machine
- Audit chain
- Checkpoint and recovery behavior

## Mission 3 — Repository automation

Create:

```powershell
.\scripts\build.ps1
.\scripts\test.ps1
.\scripts\check.ps1
.\scripts\generate-data.ps1
.\scripts\reset-generated.ps1
```

All must run from the repository root without downloading anything.

## Mission 4 — Synthetic-data engineering

Generate baseline, edge-case, adversarial, and performance datasets with stable IDs and defect manifests.

Prove that identical seed and scenario inputs produce identical logical manifests.

## Mission 5 — Tests before implementation

Create:

- Python `unittest` suites
- Node `node:test` suites
- Contract tests
- Monetary-boundary tests
- Golden-result scenarios
- Negative tests
- Determinism tests

## Mission 6 — Finance-control implementation

Implement:

- Validation
- Normalization
- Duplicate detection
- Fraud scoring
- Synthetic watchlist screening
- Transaction monitoring
- Liquidity and exposure
- Approval workflow
- Decision orchestration
- Audit generation

## Mission 7 — Cross-language integration

Node must invoke Python with argument arrays, enforce a timeout, validate outputs, and map exit codes:

```text
0  Success
2  Invalid command
3  Input validation failure
4  Unsupported contract version
5  Control-rule failure
6  Corrupt or incomplete output
7  Audit-chain failure
8  Timeout
9  Unexpected internal failure
```

## Mission 8 — Security hardening

Investigate:

- Path traversal
- Command argument injection
- Oversized input
- Malformed encoding
- CSV formula injection
- Audit tampering
- Approval-event replay
- Sensitive-field leakage
- Unexpected object keys
- Resource exhaustion
- Integer overflow
- Unsafe temporary files

Every finding requires reproduction, impact, correction, regression test, and residual risk.

## Mission 9 — Performance engineering

Suggested calibrated target:

```text
Process 100,000 payment instructions in ≤30 seconds
Peak process memory ≤768 MB
```

Use warm-up runs and at least five measured runs. Report the median. Logical outputs must remain identical after optimization.

## Mission 10 — Resilience and fault injection

Test:

- Missing file
- Partial file
- Corrupt file
- Python process failure
- Python process timeout
- Invalid output
- Duplicate execution
- Interrupted reconciliation
- Corrupt checkpoint
- Audit mismatch

## Mission 11 — Finance incident investigation

The facilitator injects a scenario in which:

- A replayed high-value payment is not detected.
- Available liquidity is overstated.
- The same user creates and approves the payment.
- Reconciliation still appears balanced because two defects offset each other.

Participants must reproduce, trace, identify the first incorrect transformation, add regression tests, apply the minimum correction, and write a formal RCA.

## Mission 12 — Peer review without Git

Teams exchange sanitized snapshot ZIPs.

Review:

- Financial correctness
- Monetary precision
- Control precedence
- Test strength
- Security
- Data integrity
- Determinism
- Performance
- Explainability
- Traceability

## Mission 13 — Review remediation

Map every finding:

| Finding | Decision | Code or test change | Verification | Evidence |
|---|---|---|---|---|

## Mission 14 — Release readiness

Produce:

- Clean build
- Test report
- Security report
- Performance report
- Known limitations
- Operations runbook
- Release notes
- Release checklist
- SHA-256 manifest
- Reproducible release ZIP

## Mission 15 — Google AI Studio handoff

Create:

```text
ai-studio-handoff/
├── PRODUCT-SPEC.md
├── UI-REQUIREMENTS.md
├── SCREEN-MAP.md
├── USER-FLOWS.md
├── DATA-SCHEMAS.md
├── SAMPLE-DATA.json
├── GOLDEN-RESULTS.json
├── VALIDATION-RULES.md
├── ACCESSIBILITY.md
├── SECURITY-CONSTRAINTS.md
├── ACCEPTANCE-TESTS.md
└── MASTER-BUILD-PROMPT.md
```

Only synthetic, sanitized, size-limited information may be included.

---

# 13. Mandatory Acceptance Scenarios

| ID | Scenario | Required outcome |
|---|---|---|
| AC-01 | Valid baseline payment | Complete trace and `RELEASE_CANDIDATE` |
| AC-02 | Exact duplicate ID | Rejected or held with duplicate reason |
| AC-03 | Semantic duplicate | Manual review with match evidence |
| AC-04 | Similar but legitimate payments | Kept separate |
| AC-05 | Unsupported currency | Repair or rejection; no assumed decimals |
| AC-06 | Amount beyond configured business limit | Safe validation failure without truncation |
| AC-07 | Watchlist ambiguity | Manual review; no silent clearance |
| AC-08 | Velocity breach | Monitoring reason recorded |
| AC-09 | Insufficient liquidity | Payment held |
| AC-10 | Exposure breach | Payment held with calculated evidence |
| AC-11 | Maker-checker violation | Approval rejected |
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

# 14. Quality Gates

## Gate 1 — Requirements

All requirements have IDs, acceptance criteria, and traceability.

## Gate 2 — Offline build

```powershell
.\scripts\build.ps1
```

Passes with network disabled.

## Gate 3 — Tests

```powershell
.\scripts\test.ps1
```

Runs Python, Node, integration, negative, security, and determinism tests.

## Gate 4 — Repository check

```powershell
.\scripts\check.ps1
```

Verifies:

- No Maven or Gradle files
- No `node_modules`
- No package lock
- No virtual environment or third-party Python package
- No prohibited runtime networking
- No real-looking financial data
- Complete traceability
- Valid audit chain
- Required evidence present

## Gate 5 — Independent assessment

The facilitator runs sealed scenarios against a clean participant release ZIP.

## Gate 6 — Determinism

Identical seed, virtual time, and scenario produce identical logical hashes.

## Gate 7 — Monetary correctness

No binary floating-point is used for money. Scale, currency, rounding, overflow, and aggregation rules pass.

## Gate 8 — Security and resilience

All mandatory adversarial and failure scenarios are handled safely.

## Gate 9 — Performance

The team meets the calibrated target without changing logical results.

## Gate 10 — Release

The release ZIP matches its manifest and rebuilds cleanly.

## Gate 11 — AI Studio fidelity

The prototype matches offline golden results and contains no invented finance rules.

---

# 15. Google AI Studio Prototype

## Prototype scope

Build a **LedgerShield Payment Risk Operations Console** showing:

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

The prototype uses sanitized sample data and golden results. It must not connect to a real bank, payment rail, account, watchlist, or regulatory service.

## Master build prompt

```text
Build a professional financial-operations prototype named LedgerShield.

Use only the supplied synthetic schemas, sample records, validation
rules and golden results. Do not invent financial fields, business
rules, regulatory claims, authentication, databases, integrations or
network services.

Create these views:
1. Executive risk overview
2. Payment operations queue
3. Payment detail
4. Fraud-risk explanation
5. Synthetic watchlist review
6. Transaction-monitoring alerts
7. Liquidity and exposure
8. Approval exceptions
9. Reconciliation
10. Audit timeline

Clearly distinguish RELEASE_CANDIDATE, MANUAL_REVIEW,
REPAIR_REQUIRED, REJECTED and HELD.

Display control reason codes, score components and evidence. Preserve
currency codes and minor-unit precision. Never combine currencies
without an explicitly supplied synthetic valuation rule.

Provide accessible labels, keyboard navigation, visible focus,
readable contrast, empty states, error states and narrow-screen
behavior.

Use deterministic local sample-data mode. Do not connect to real
financial systems or expose secrets. State prominently that the app
uses synthetic data and is not a production payment system.
```

## Fidelity assessment

Create:

```text
participant-evidence/15-ai-studio-fidelity.md
```

| Requirement | Offline result | AI Studio result | Status | Correction | Limitation |
|---|---|---|---|---|---|

---

# 16. Scoring

| Area | Weight |
|---|---:|
| Requirements and traceability | 10% |
| Architecture and contracts | 10% |
| Synthetic-data engineering | 10% |
| Python finance engine | 12% |
| JavaScript orchestration | 10% |
| Test effectiveness | 15% |
| Security and resilience | 10% |
| Monetary correctness, determinism, and performance | 8% |
| Incident investigation | 5% |
| Review and release evidence | 5% |
| AI Studio fidelity | 5% |

## Passing standard

A team must achieve at least 75% overall and pass every mandatory gate: offline build, monetary correctness, audit integrity, security baseline, determinism, independent sealed scenarios, and release reproducibility. AI Studio fidelity may be assessed separately when Phase C is optional.
## Automatic failure

- Real financial or personal data is used.
- A prohibited dependency is introduced.
- Money is calculated with binary floating point.
- Currency scale is assumed without validation.
- Source data is silently changed.
- Tests are weakened to force a pass.
- Same input produces inconsistent logical output.
- Audit tampering is undetected.
- Maker-checker violations are allowed.
- Cursor-generated claims are not verified.
- Facilitator expected results are copied into the solution.
- AI Studio invents finance controls that are accepted as approved.

---

# 17. Final Deliverables

```text
Participant-created repository
Cursor rules
Requirements and traceability
Architecture and decision records
Threat model
Synthetic-data generator
Synthetic datasets and defect manifests
Python finance-control engine
Python unittest suites
JavaScript orchestration
Node tests
Canonical cross-language contract
Security assessment
Resilience report
Performance report
Finance incident RCA
Peer review
Review remediation
Operations runbook
Release notes
Known limitations
Release checklist
SHA-256 release manifest
Release ZIP
AI Studio handoff pack
AI Studio prototype
AI Studio fidelity report
Final team demonstration
```

---

# 17A. Cursor Working Protocol

For each mission, participants must:

1. Create a change request and snapshot.
2. Provide Cursor only the relevant synthetic files and requirements.
3. Ask Cursor to state assumptions and intended file scope before editing.
4. Inspect every changed file.
5. Run focused tests, then the full test suite.
6. Record commands and exact observed results.
7. Reject unsupported claims and unnecessary abstractions.
8. Update traceability and the change journal.

Recommended rotating roles:

- Requirements and finance-control lead
- Python implementation lead
- Node orchestration and reporting lead
- Test and independent-validation lead
- Security, resilience, and release lead

No participant may approve their own high-risk change without peer review.

# 17B. Facilitator Deployment Checklist

## Before delivery

- [ ] Build participant and facilitator archives separately.
- [ ] Verify Python 3.12+, Node.js 20+, PowerShell 7, and Cursor on every machine.
- [ ] Confirm approved Cursor connectivity and privacy configuration.
- [ ] Run the reference solution with network disabled.
- [ ] Calibrate small, baseline, and large profiles.
- [ ] Verify all synthetic identifiers and `example.test` addresses are fictional.
- [ ] Validate the sealed checker against the reference solution and at least one intentionally broken solution.
- [ ] Confirm reset and restore scripts cannot target paths outside the workspace.
- [ ] Confirm the AI Studio phase is optional when account or regional access is unavailable.

## Formal assessment sequence

1. Team creates a final snapshot and release ZIP.
2. Facilitator copies the release ZIP to a clean assessment folder.
3. Network is disabled.
4. Facilitator extracts the ZIP and verifies its SHA-256 digest.
5. `build.ps1`, `test.ps1`, and `check.ps1` run from the clean root.
6. The sealed checker runs small functional and adversarial scenarios.
7. The calibrated performance profile runs separately.
8. Facilitator records evidence and reconnects the network only after Phase B ends.

## Destructive-script safety

`reset-generated.ps1` and `restore-snapshot.ps1` must resolve every target to an absolute path, confirm it is below the repository root, reject the repository root itself, print the exact target, and require explicit confirmation unless invoked by the sealed automated assessment with a documented noninteractive flag.

---
# 18. Completion Standard

A team completes LedgerShield only when it demonstrates:

1. A coherent participant-created repository.
2. Deterministic synthetic finance data.
3. A standard-library-only Python and JavaScript solution.
4. Exact monetary and currency handling.
5. A valid canonical cross-language contract.
6. Explainable fraud, compliance, liquidity, and approval decisions.
7. Safe handling of malformed and adversarial input.
8. Segregation-of-duties enforcement.
9. Currency-specific reconciliation.
10. A tamper-evident audit chain.
11. Offline clean build and tests.
12. Passing sealed facilitator scenarios.
13. Evidence-based security and performance work.
14. A defensible finance-incident RCA.
15. A reproducible release package.
16. A sanitized AI Studio prototype validated against golden results.

The central lesson is:

> Cursor can accelerate financial software engineering, but monetary correctness, traceable controls, deterministic tests, independent assessment, security, auditability, and human review remain the sources of confidence.






