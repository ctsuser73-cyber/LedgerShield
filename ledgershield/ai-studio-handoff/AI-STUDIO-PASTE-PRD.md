# Product Requirements Document (Azure DevOps Style)

## Work item header

| Field | Value |
|---|---|
| **Work Item Type** | Epic |
| **ID** | LS-EPIC-1000 |
| **Title** | LedgerShield Payment Risk Operations Console — Functional Runnable App |
| **State** | Committed |
| **Reason** | Implementation started |
| **Priority** | 1 |
| **Severity** | 2 - High |
| **Value Area** | Business |
| **Area Path** | LedgerShield\AI-Studio-Prototype |
| **Iteration Path** | LedgerShield\Sprint-Phase-C |
| **Tags** | `prd`; `ai-studio`; `synthetic-data`; `functional-app`; `run-options`; `ado-style` |
| **Document ID** | LS-PRD-AIS-PASTE-001 |
| **Version** | **3.0.0** |
| **Contract** | `1.0` |
| **Scenario clock (UTC)** | `2024-03-09T12:00:00.000Z` |
| **Classification** | Synthetic training UI only — **not** a production payment system |

### Description

Build a **functional, runnable** multi-view web console that displays **pre-computed** synthetic payment-control decisions so analysts can triage risk, inspect evidence, reconcile by currency, and review a hash-chained audit timeline.

**Builder hard rules (non-negotiable):** Use **only** this PRD. Do **not** invent finance fields, business rules, thresholds, regulatory claims, authentication, databases, or live network services. Embed § **Data Contract / APP_DATA** as the sole in-app store. The UI **displays** decisions; it is not a new decision engine.

### Business objective

Enable Google AI Studio (and local harness) delivery of an interactive operations console that passes acceptance test cases TC-AT-01…TC-AT-15 without inventing controls.

---

## Definition of Ready (DoR)

- [x] Epic + Features + User Stories with Acceptance Criteria documented  
- [x] Golden sample data embedded (`APP_DATA`)  
- [x] Run options documented (Studio / harness / engine gates)  
- [x] Out-of-scope and security constraints explicit  
- [x] Traceability from stories → screens → test cases  

## Definition of Done (DoD)

- [ ] All 10 views navigable in Preview/Run  
- [ ] Filter, detail lookup, and evidence tabs work against `APP_DATA`  
- [ ] Disclaimer visible on every view  
- [ ] TC-AT-01…TC-AT-15 manually verified  
- [ ] No invented fields/rules beyond this PRD  
- [ ] Amounts remain minor-unit **strings**; no cross-currency FX total  

---

## Run / release configurations (ADO-style)

| Config ID | Name | Environment | How to run | Exit criteria |
|---|---|---|---|---|
| **RC-A** | Google AI Studio Preview | AI Studio Build | Paste this entire PRD → Build → **Preview/Run** | TC-AT-01…15 pass manually |
| **RC-B** | Local Playwright harness | Developer workstation | See commands below | `npm test` green (34 tests) |
| **RC-C** | Offline engine gates | Assessed engine tree | See commands below | `build.ps1` / `test.ps1` / `check.ps1` green |

### RC-A — Google AI Studio

1. Open Google AI Studio → **Build** mode.  
2. Paste **this entire file**.  
3. Prompt: *Build a functional multi-view web app per this ADO PRD; embed APP_DATA; wire all Features/User Stories.*  
4. Use **Preview / Run**.  
5. Execute Test Cases TC-AT-01…TC-AT-15.

### RC-B — Local harness

```powershell
cd ledgershield\test-package
npm install
npm run install:browsers
npm start
# http://127.0.0.1:4173
npm test
npm run test:positive
npm run test:negative
npm run test:regression
```

### RC-C — Offline engine gates

```powershell
cd ledgershield
.\scripts\build.ps1
.\scripts\test.ps1
.\scripts\check.ps1
```

> `test-package/` is the only npm tree. Assessed `python/` and `javascript/src/` remain standard-library only.

---

## Work item hierarchy

```text
LS-EPIC-1000  LedgerShield Payment Risk Operations Console
├── LS-FEAT-1100  Shell, branding & navigation
├── LS-FEAT-1200  Executive overview & operations queue
├── LS-FEAT-1300  Payment detail & evidence panels
├── LS-FEAT-1400  Reconciliation & audit timeline
├── LS-FEAT-1500  Accessibility, security & validation
└── LS-FEAT-1600  Run-options discoverability
```

---

## Features & User Stories

### Feature LS-FEAT-1100 — Shell, branding & navigation

| Field | Value |
|---|---|
| **State** | New |
| **Priority** | 1 |
| **Area Path** | LedgerShield\AI-Studio-Prototype\UX |

#### User Story LS-US-1101 — Persistent primary navigation

**As an** operations analyst  
**I want** persistent navigation across all 10 views  
**So that** I can triage without losing context  

**Acceptance Criteria**

1. Given the app is running, When I open any view, Then a primary nav lists all 10 screens.  
2. Given I select a nav item, When the view changes, Then no reload error occurs and disclaimer remains visible.  
3. Given first viewport, When page loads, Then **LedgerShield** is hero-level brand (not nav-only) with subtitle *Payment Risk Operations Console*.

#### User Story LS-US-1102 — Synthetic disclaimer always on

**As a** compliance reviewer  
**I want** a permanent synthetic-data disclaimer  
**So that** the prototype is never mistaken for production  

**Acceptance Criteria**

1. Given any of the 10 views, When rendered, Then text equals: `Synthetic data only. Not a production payment system.`  
2. Linked test: **TC-AT-11**.

**Visual constraints:** Deep teal/slate ops look; distinct decision badges; avoid purple gradients / cream-serif / broadsheet clichés.

---

### Feature LS-FEAT-1200 — Executive overview & operations queue

| Field | Value |
|---|---|
| **State** | New |
| **Priority** | 1 |

#### User Story LS-US-1201 — Overview counts from APP_DATA

**As an** executive viewer  
**I want** exact decision counts  
**So that** I trust the synthetic scenario snapshot  

**Acceptance Criteria**

1. Given `APP_DATA.summary`, When Overview loads, Then counts are Total **6**, RC **1**, MR **2**, Repair **1**, Rejected **1**, Held **1**.  
2. Given scenario clock, When blurb shows, Then it references `2024-03-09T12:00:00.000Z`.  
3. Given Overview, When I activate CTA, Then I navigate to Queue.  
4. Linked test: **TC-AT-01**.

#### User Story LS-US-1202 — Filterable operations queue

**As an** operations analyst  
**I want** to list and filter payments by decision  
**So that** I can triage holds and rejects  

**Acceptance Criteria**

1. Given APP_DATA payments, When Queue opens, Then all six IDs PAY000001–PAY000006 appear.  
2. Given columns Payment, Currency, Amount (minor), Decision badge, Reasons, Channel, When rendered, Then values match APP_DATA (amounts as strings).  
3. Given filter = `HELD`, When applied, Then only PAY000003 remains.  
4. Given a filter with zero rows, When applied, Then empty-state copy shows (no crash).  
5. Given a row, When activated by click or keyboard (Enter/Space), Then Payment Detail opens for that `paymentId`.  
6. Linked tests: **TC-AT-02**, **TC-AT-04**, **TC-AT-12**, **TC-AT-14**.

---

### Feature LS-FEAT-1300 — Payment detail & evidence panels

| Field | Value |
|---|---|
| **State** | New |
| **Priority** | 1 |

#### User Story LS-US-1301 — Payment detail + lookup

**As an** operations analyst  
**I want** payment detail by ID  
**So that** I can inspect a single instruction  

**Acceptance Criteria**

1. Given PAY000001, When detail opens, Then decision `RELEASE_CANDIDATE`, amountMinor `125000`, currency `USD`.  
2. Given unknown ID, When lookup submitted, Then `role="alert"` error and no fabricated record.  
3. Given detail, When shown, Then tabs/links exist for Fraud, Watchlist, Monitoring, Liquidity, Approvals.  
4. Linked tests: **TC-AT-03**, **TC-AT-13**.

#### User Story LS-US-1302 — Fraud-risk explanation

**As a** fraud analyst  
**I want** score, band, and factor table  
**So that** I can explain the outcome  

**Acceptance Criteria**

1. Given PAY000003, When Fraud panel opens, Then score **8200**, band HOLD, reason **FRD-001**, factors from APP_DATA.  
2. Given no fraud row for a payment, When panel opens, Then empty copy (not invented factors).  
3. Display bands only: `<4000` LOW · `4000–6999` REVIEW · `≥7000` HOLD.  
4. Linked test: **TC-AT-05**.

#### User Story LS-US-1303 — Synthetic watchlist review

**As a** compliance analyst  
**I want** match class and evidence  
**So that** ambiguous matches are not silently cleared  

**Acceptance Criteria**

1. Given PAY000006, When Watchlist opens, Then `SIMILARITY`, `WLS-002`, evidence tokens shown.  
2. Given ALIAS/SIMILARITY, When displayed, Then decision is not auto-changed to RELEASE_CANDIDATE.  
3. Given panel, When shown, Then copy states synthetic list only — not a real sanctions authority.  
4. Linked test: **TC-AT-06**.

#### User Story LS-US-1304 — Monitoring, liquidity, approvals

**As a** control reviewer  
**I want** monitoring alerts, liquidity evidence, and approval exceptions  
**So that** holds/rejects are explainable  

**Acceptance Criteria**

1. Given PAY000002 / PAY000003, When Monitoring opens, Then ALT-001 / ALT-002 respectively; else empty: “No monitoring alerts for this payment.”  
2. Given PAY000003 Liquidity, When opened, Then availableMinor `1000000` < requiredMinor `2500000`, `liquidityOk` false, **LIQ-001**.  
3. Given PAY000005 Approvals, When opened, Then sameActor true, maker=checker `USER_MAKER_05`, **APR-001**, decision REJECTED.  
4. Given PAY000004, When detail opens, Then REPAIR_REQUIRED, currency XYZ, **VAL-002** — do not invent decimal scale.  
5. Linked tests: **TC-AT-07**, **TC-AT-08**.

---

### Feature LS-FEAT-1400 — Reconciliation & audit timeline

| Field | Value |
|---|---|
| **State** | New |
| **Priority** | 1 |

#### User Story LS-US-1401 — Currency-specific reconciliation

**As a** treasury analyst  
**I want** per-currency totals only  
**So that** I never mis-sum FX  

**Acceptance Criteria**

1. Given Reconciliation view, When opened, Then USD, EUR, GBP panels exist with APP_DATA totals.  
2. Given UI, When inspected, Then **no** cross-currency grand-total control exists.  
3. Banner text includes: totals remain currency-specific / no cross-currency rollup.  
4. Linked test: **TC-AT-09**.

#### User Story LS-US-1402 — Audit digest chain

**As an** auditor  
**I want** a hash-chained event timeline  
**So that** I can see integrity linkage  

**Acceptance Criteria**

1. Given Audit view, When opened, Then AUD000001 and AUD000002 appear chronologically.  
2. Given first event, When inspected, Then `previousDigest` is 64 zero hex chars.  
3. Given second event, When inspected, Then `previousDigest` equals first `currentDigest`.  
4. Linked test: **TC-AT-10**.

---

### Feature LS-FEAT-1500 — Accessibility, security & validation

| Field | Value |
|---|---|
| **State** | New |
| **Priority** | 2 |

#### User Story LS-US-1501 — Accessibility baseline

**Acceptance Criteria:** Skip link; labeled inputs; keyboard nav; visible focus; readable contrast; empty states; narrow-screen stack/scroll; not placeholder-only labels. Linked: **TC-AT-14**.

#### User Story LS-US-1502 — Security & data rules

**Acceptance Criteria:** In-memory data only; no secrets/PII; fictional IDs; no live finance endpoints; lookup does not read filesystem; if CSV export added, neutralize cells starting with `= + - @`. Exact decision enums only; money as canonical integer strings `^(0|-[1-9][0-9]*|[1-9][0-9]*)$`; never float math. Linked: **TC-AT-15**.

---

### Feature LS-FEAT-1600 — Run-options discoverability

| Field | Value |
|---|---|
| **State** | New |
| **Priority** | 3 |

#### User Story LS-US-1601 — In-app run options help

**As a** platform operator  
**I want** a Help/Run-options drawer listing RC-A / RC-B / RC-C  
**So that** reviewers know how to run Studio vs local harness vs engine gates  

**Acceptance Criteria:** Informational only; does not call external systems.

---

## Scope

### In scope (exactly 10 Product Backlog screens)

| Screen ID | Title | Parent Feature |
|---|---|---|
| S01 | Executive risk overview | LS-FEAT-1200 |
| S02 | Payment operations queue | LS-FEAT-1200 |
| S03 | Payment detail | LS-FEAT-1300 |
| S04 | Fraud-risk explanation | LS-FEAT-1300 |
| S05 | Synthetic watchlist review | LS-FEAT-1300 |
| S06 | Transaction-monitoring alerts | LS-FEAT-1300 |
| S07 | Liquidity and exposure | LS-FEAT-1300 |
| S08 | Approval exceptions | LS-FEAT-1300 |
| S09 | Reconciliation | LS-FEAT-1400 |
| S10 | Audit timeline | LS-FEAT-1400 |

### Out of scope

- Real payment rails / banks / live watchlists / regulators  
- Login, SSO, secrets, API keys, databases, external fetch  
- Inventing scores/thresholds/decisions not in APP_DATA  
- Cross-currency FX totals (no rate supplied)  
- Claims of legal/regulatory completeness  

---

## Decision vocabulary (controlled list)

| Allowed value | Badge intent |
|---|---|
| `RELEASE_CANDIDATE` | Calm green |
| `MANUAL_REVIEW` | Amber |
| `REPAIR_REQUIRED` | Blue |
| `REJECTED` | Red |
| `HELD` | Orange |

**Precedence (reference panel only — do not recompute):**  
`SYSTEM_OR_AUDIT_FAILURE > REJECTED > HELD > REPAIR_REQUIRED > MANUAL_REVIEW > RELEASE_CANDIDATE`

### Reason code dictionary

| Code | Typical decision |
|---|---|
| OK-001 | RELEASE_CANDIDATE |
| VAL-001 / VAL-002 | REPAIR_REQUIRED |
| DUP-001 | REJECTED |
| DUP-002 | MANUAL_REVIEW |
| FRD-001 | HELD |
| FRD-002 | MANUAL_REVIEW |
| WLS-001 | HELD |
| WLS-002 | MANUAL_REVIEW |
| LIQ-001 / EXP-001 | HELD |
| APR-001 | REJECTED |
| APR-002 | HELD |
| CUT-001 | MANUAL_REVIEW |
| AUD-001 | Integrity failure |

---

## Test plan (ADO Test Cases)

| Test Case ID | Title | Steps (summary) | Expected | Maps to |
|---|---|---|---|---|
| TC-AT-01 | Overview counts | Open S01 | Counts 6/1/2/1/1/1 | LS-US-1201 |
| TC-AT-02 | Queue lists six | Open S02 | PAY000001–006 | LS-US-1202 |
| TC-AT-03 | Baseline detail | Open PAY000001 | RELEASE_CANDIDATE, 125000, USD | LS-US-1301 |
| TC-AT-04 | Filter HELD | Filter HELD | Only PAY000003 | LS-US-1202 |
| TC-AT-05 | Fraud hold | PAY000003 Fraud | Score 8200, FRD-001 | LS-US-1302 |
| TC-AT-06 | Watchlist ambiguity | PAY000006 Watchlist | SIMILARITY, WLS-002, not cleared | LS-US-1303 |
| TC-AT-07 | SoD reject | PAY000005 Approvals | sameActor, REJECTED, APR-001 | LS-US-1304 |
| TC-AT-08 | Unsupported CCY | PAY000004 | REPAIR_REQUIRED, XYZ, VAL-002 | LS-US-1304 |
| TC-AT-09 | Recon no FX | Open S09 | USD/EUR/GBP only | LS-US-1401 |
| TC-AT-10 | Audit chain | Open S10 | zeros → linked digests | LS-US-1402 |
| TC-AT-11 | Disclaimer | Visit all views | Disclaimer present | LS-US-1102 |
| TC-AT-12 | Empty filter | Filter zero-match | Empty state | LS-US-1202 |
| TC-AT-13 | Unknown ID | Lookup bad ID | Alert, no fabricate | LS-US-1301 |
| TC-AT-14 | Keyboard open | Focus row, Enter | Detail opens | LS-US-1202 / 1501 |
| TC-AT-15 | No invented rules | Review UI fields | Only PRD/APP_DATA | LS-US-1502 |

---

## Risks & dependencies

| ID | Type | Description | Mitigation |
|---|---|---|---|
| RISK-01 | Scope | Model invents finance rules | Hard rules + TC-AT-15 |
| RISK-02 | Data | Float money display | String minor units only |
| RISK-03 | Compliance | Looks like real sanctions UI | Synthetic disclaimer + copy |
| DEP-01 | Data | APP_DATA embedded below | Paste-file self-contained |
| DEP-02 | Optional | Local harness / engine gates | RC-B / RC-C |

---

## Traceability matrix (summary)

| Requirement / Story | Screens | Test Cases |
|---|---|---|
| LS-US-1101/1102 | All | TC-AT-11 |
| LS-US-1201 | S01 | TC-AT-01 |
| LS-US-1202 | S02 | TC-AT-02,04,12,14 |
| LS-US-1301–1304 | S03–S08 | TC-AT-03,05,06,07,08,13 |
| LS-US-1401/1402 | S09–S10 | TC-AT-09,10 |
| LS-US-1501/1502 | All | TC-AT-14,15 |

---

## Studio build instruction (PBI implementation note)

**Title:** Implement LS-EPIC-1000 functional console  

Build a **functional, runnable** LedgerShield Payment Risk Operations Console implementing Features LS-FEAT-1100…1600. Embed APP_DATA below as `const APP_DATA = {…}`. Wire navigation, filter, lookup, and evidence tabs. Match golden decisions exactly. Always show synthetic disclaimer. Do not invent finance rules. Deliver Preview/Run-ready UI that satisfies TC-AT-01…TC-AT-15.

**Tech notes:** SPA (HTML/CSS/JS or Studio framework); no backend required for RC-A; optional Help drawer for RC-A/B/C.

---

## Document control

| Version | Date | Authoring note |
|---|---|---|
| 1.0.0 | 2026-07-26 | Initial AI Studio PRD pack |
| 2.0.0 | 2026-07-26 | Functional-app paste PRD + run options |
| **3.0.0** | 2026-07-26 | **ADO-style** Epic/Feature/User Story/AC/Test Cases + RC-A/B/C |

**Repo companions (optional when this file is pasted alone):**  
`SAMPLE-DATA.json`, `GOLDEN-RESULTS.json`, `test-package/`, `scripts/build.ps1|test.ps1|check.ps1`

---

## Data Contract — Embedded APP_DATA (sole in-app data source — copy verbatim)

```json
{
  "meta": {
    "product": "LedgerShield",
    "disclaimer": "Synthetic data only. Not a production payment system.",
    "contractVersion": "1.0",
    "scenarioClockUtc": "2024-03-09T12:00:00.000Z"
  },
  "summary": {
    "totalPayments": 6,
    "releaseCandidate": 1,
    "manualReview": 2,
    "repairRequired": 1,
    "rejected": 1,
    "held": 1,
    "executiveBlurb": "Counts reflect the latest synthetic scenario run at scenario clock 2024-03-09T12:00:00.000Z."
  },
  "payments": [
    {
      "paymentId": "PAY000001",
      "debtorId": "PARTY0001",
      "creditorId": "PARTY0901",
      "amountMinor": "125000",
      "currency": "USD",
      "channel": "CORPORATE_FILE",
      "decision": "RELEASE_CANDIDATE",
      "reasonCodes": ["OK-001"],
      "fraudScore": 1200,
      "watchlistMatch": null,
      "liquidityOk": true,
      "maker": "USER_MAKER_01",
      "checker": "USER_CHECKER_02"
    },
    {
      "paymentId": "PAY000002",
      "debtorId": "PARTY0002",
      "creditorId": "PARTY0902",
      "amountMinor": "500000",
      "currency": "USD",
      "channel": "RETAIL_TRANSFER",
      "decision": "MANUAL_REVIEW",
      "reasonCodes": ["FRD-002", "DUP-002"],
      "fraudScore": 4500,
      "watchlistMatch": "ALIAS",
      "liquidityOk": true,
      "maker": "USER_MAKER_01",
      "checker": "USER_CHECKER_02"
    },
    {
      "paymentId": "PAY000003",
      "debtorId": "PARTY0003",
      "creditorId": "PARTY0903",
      "amountMinor": "2500000",
      "currency": "EUR",
      "channel": "TREASURY",
      "decision": "HELD",
      "reasonCodes": ["LIQ-001", "FRD-001"],
      "fraudScore": 8200,
      "watchlistMatch": null,
      "liquidityOk": false,
      "maker": "USER_MAKER_03",
      "checker": "USER_CHECKER_04"
    },
    {
      "paymentId": "PAY000004",
      "debtorId": "PARTY0004",
      "creditorId": "PARTY0904",
      "amountMinor": "10000",
      "currency": "XYZ",
      "channel": "MERCHANT",
      "decision": "REPAIR_REQUIRED",
      "reasonCodes": ["VAL-002"],
      "fraudScore": 0,
      "watchlistMatch": null,
      "liquidityOk": null,
      "maker": "USER_MAKER_01",
      "checker": null
    },
    {
      "paymentId": "PAY000005",
      "debtorId": "PARTY0005",
      "creditorId": "PARTY0905",
      "amountMinor": "75000",
      "currency": "USD",
      "channel": "CORPORATE_FILE",
      "decision": "REJECTED",
      "reasonCodes": ["DUP-001", "APR-001"],
      "fraudScore": 2100,
      "watchlistMatch": null,
      "liquidityOk": true,
      "maker": "USER_MAKER_05",
      "checker": "USER_MAKER_05"
    },
    {
      "paymentId": "PAY000006",
      "debtorId": "PARTY0006",
      "creditorId": "PARTYWLS1",
      "amountMinor": "330000",
      "currency": "GBP",
      "channel": "CORRESPONDENT",
      "decision": "MANUAL_REVIEW",
      "reasonCodes": ["WLS-002"],
      "fraudScore": 3100,
      "watchlistMatch": "SIMILARITY",
      "liquidityOk": true,
      "maker": "USER_MAKER_02",
      "checker": "USER_CHECKER_01"
    }
  ],
  "fraudExplanations": {
    "PAY000001": {
      "paymentId": "PAY000001",
      "fraudScore": 1200,
      "band": "LOW",
      "factors": [
        { "factorId": "AMT_DEV", "label": "Amount deviation", "rawValue": "1.1", "weight": 200, "contribution": 200, "capped": false },
        { "factorId": "CH_RISK", "label": "Channel risk", "rawValue": "CORPORATE_FILE", "weight": 300, "contribution": 300, "capped": false },
        { "factorId": "GEO", "label": "Geographic risk", "rawValue": "LOW", "weight": 200, "contribution": 200, "capped": false },
        { "factorId": "VEL", "label": "Velocity", "rawValue": "1", "weight": 250, "contribution": 250, "capped": false },
        { "factorId": "TIME", "label": "Time anomaly", "rawValue": "0", "weight": 250, "contribution": 250, "capped": false }
      ],
      "reasonCodes": []
    },
    "PAY000002": {
      "paymentId": "PAY000002",
      "fraudScore": 4500,
      "band": "REVIEW",
      "factors": [
        { "factorId": "AMT_DEV", "label": "Amount deviation", "rawValue": "2.4", "weight": 900, "contribution": 900, "capped": false },
        { "factorId": "NEW_BEN", "label": "New beneficiary", "rawValue": "true", "weight": 800, "contribution": 800, "capped": false },
        { "factorId": "CH_RISK", "label": "Channel risk", "rawValue": "RETAIL_TRANSFER", "weight": 700, "contribution": 700, "capped": false },
        { "factorId": "VEL", "label": "Velocity", "rawValue": "3", "weight": 1100, "contribution": 1100, "capped": false },
        { "factorId": "REL", "label": "Related-party risk", "rawValue": "MEDIUM", "weight": 1000, "contribution": 1000, "capped": false }
      ],
      "reasonCodes": ["FRD-002"]
    },
    "PAY000003": {
      "paymentId": "PAY000003",
      "fraudScore": 8200,
      "band": "HOLD",
      "factors": [
        { "factorId": "AMT_DEV", "label": "Amount deviation", "rawValue": "4.8", "weight": 2000, "contribution": 2000, "capped": false },
        { "factorId": "CH_RISK", "label": "Channel risk", "rawValue": "TREASURY", "weight": 1500, "contribution": 1500, "capped": false },
        { "factorId": "GEO", "label": "Geographic risk", "rawValue": "HIGH", "weight": 1200, "contribution": 1200, "capped": false },
        { "factorId": "VEL", "label": "Velocity", "rawValue": "2", "weight": 1800, "contribution": 1800, "capped": false },
        { "factorId": "ACCT", "label": "Account behavior", "rawValue": "ANOMALY", "weight": 1700, "contribution": 1700, "capped": false }
      ],
      "reasonCodes": ["FRD-001"]
    },
    "PAY000005": {
      "paymentId": "PAY000005",
      "fraudScore": 2100,
      "band": "LOW",
      "factors": [
        { "factorId": "AMT_DEV", "label": "Amount deviation", "rawValue": "1.0", "weight": 700, "contribution": 700, "capped": false },
        { "factorId": "CH_RISK", "label": "Channel risk", "rawValue": "CORPORATE_FILE", "weight": 700, "contribution": 700, "capped": false },
        { "factorId": "VEL", "label": "Velocity", "rawValue": "1", "weight": 700, "contribution": 700, "capped": false }
      ],
      "reasonCodes": []
    },
    "PAY000006": {
      "paymentId": "PAY000006",
      "fraudScore": 3100,
      "band": "LOW",
      "factors": [
        { "factorId": "AMT_DEV", "label": "Amount deviation", "rawValue": "1.5", "weight": 1000, "contribution": 1000, "capped": false },
        { "factorId": "GEO", "label": "Geographic risk", "rawValue": "MEDIUM", "weight": 1000, "contribution": 1000, "capped": false },
        { "factorId": "CH_RISK", "label": "Channel risk", "rawValue": "CORRESPONDENT", "weight": 1100, "contribution": 1100, "capped": false }
      ],
      "reasonCodes": []
    }
  },
  "watchlistReviews": {
    "PAY000002": {
      "paymentId": "PAY000002",
      "matchClass": "ALIAS",
      "subjectName": "NORTHSTAR TRADING LLC",
      "listEntryId": "WL-0042",
      "evidence": ["alias: NORTH STAR TRADING", "tokenOverlap=1.00"],
      "reasonCodes": ["WLS-002"],
      "decisionImpact": "MANUAL_REVIEW"
    },
    "PAY000006": {
      "paymentId": "PAY000006",
      "matchClass": "SIMILARITY",
      "subjectName": "SYNTHETIC WATCH PARTY",
      "listEntryId": "WL-0188",
      "evidence": ["tokens: SYNTHETIC,WATCH,PARTY", "score=0.86"],
      "reasonCodes": ["WLS-002"],
      "decisionImpact": "MANUAL_REVIEW"
    }
  },
  "monitoringAlerts": [
    {
      "alertId": "ALT-001",
      "paymentId": "PAY000002",
      "ruleId": "TM-VEL-01",
      "category": "VELOCITY",
      "message": "3 retail transfers in 10 scenario minutes for debtor PARTY0002",
      "evidence": ["windowMinutes=10", "count=3", "channel=RETAIL_TRANSFER"]
    },
    {
      "alertId": "ALT-002",
      "paymentId": "PAY000003",
      "ruleId": "TM-COR-01",
      "category": "HIGH_RISK_CORRIDOR",
      "message": "Treasury corridor flagged in synthetic rulebook",
      "evidence": ["channel=TREASURY", "corridor=SYNTH-EU-1"]
    }
  ],
  "liquidityExposure": {
    "PAY000001": {
      "paymentId": "PAY000001",
      "currency": "USD",
      "availableMinor": "5000000",
      "requiredMinor": "125000",
      "dailyLimitMinor": "10000000",
      "institutionExposureMinor": "2000000",
      "institutionLimitMinor": "20000000",
      "liquidityOk": true,
      "exposureOk": true,
      "reasonCodes": []
    },
    "PAY000003": {
      "paymentId": "PAY000003",
      "currency": "EUR",
      "availableMinor": "1000000",
      "requiredMinor": "2500000",
      "dailyLimitMinor": "5000000",
      "institutionExposureMinor": "9000000",
      "institutionLimitMinor": "10000000",
      "liquidityOk": false,
      "exposureOk": true,
      "reasonCodes": ["LIQ-001"]
    }
  },
  "approvalExceptions": {
    "PAY000001": {
      "paymentId": "PAY000001",
      "maker": "USER_MAKER_01",
      "checker": "USER_CHECKER_02",
      "sameActor": false,
      "missingApproval": false,
      "afterCutoff": false,
      "replayDetected": false,
      "reasonCodes": []
    },
    "PAY000004": {
      "paymentId": "PAY000004",
      "maker": "USER_MAKER_01",
      "checker": null,
      "sameActor": false,
      "missingApproval": true,
      "afterCutoff": false,
      "replayDetected": false,
      "reasonCodes": ["APR-002"]
    },
    "PAY000005": {
      "paymentId": "PAY000005",
      "maker": "USER_MAKER_05",
      "checker": "USER_MAKER_05",
      "sameActor": true,
      "missingApproval": false,
      "afterCutoff": false,
      "replayDetected": false,
      "reasonCodes": ["APR-001"]
    }
  },
  "reconciliation": {
    "currencySpecific": true,
    "totals": {
      "USD": { "inputCount": 4, "inputValueMinor": "710000", "heldCount": 0, "rejectedCount": 1, "releaseCount": 1 },
      "EUR": { "inputCount": 1, "inputValueMinor": "2500000", "heldCount": 1, "rejectedCount": 0, "releaseCount": 0 },
      "GBP": { "inputCount": 1, "inputValueMinor": "330000", "heldCount": 0, "rejectedCount": 0, "releaseCount": 0 }
    }
  },
  "audit": [
    {
      "eventId": "AUD000001",
      "paymentId": "PAY000001",
      "action": "DECISION",
      "previousDigest": "0000000000000000000000000000000000000000000000000000000000000000",
      "currentDigest": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
    },
    {
      "eventId": "AUD000002",
      "paymentId": "PAY000002",
      "action": "DECISION",
      "previousDigest": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      "currentDigest": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
    }
  ]
}
```

**END OF ADO-STYLE PASTE PRD**

