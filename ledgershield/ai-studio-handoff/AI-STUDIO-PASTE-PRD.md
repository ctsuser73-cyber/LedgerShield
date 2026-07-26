# LedgerShield — AI Studio Paste PRD (Functional Runnable App)

| Field | Value |
|---|---|
| Document ID | LS-PRD-AIS-PASTE-001 |
| Version | **2.0.0** |
| Product | LedgerShield Payment Risk Operations Console |
| Goal | **Functional app with run options** — interactive console, not a static mock |
| Data authority | Embedded `APP_DATA` JSON below (sole in-app data source) |
| Contract | `1.0` · Scenario clock UTC `2024-03-09T12:00:00.000Z` |
| Classification | Synthetic training UI only — **not** a production payment system |

> **Builder hard rules:** Use **only** this document. Do **not** invent finance fields, business rules, thresholds, regulatory claims, auth, databases, or live network services. Embed the JSON in §19 as the only data store. The UI **displays** pre-computed decisions; it does not become a new decision engine.

---

## 0. Run options (how to run)

### Option A — Google AI Studio (Build / preview)

1. Open [Google AI Studio](https://aistudio.google.com/) → **Build** mode (or equivalent app builder).
2. Paste **this entire file** as the product requirements / build brief.
3. Instruct the model: *“Build a functional multi-view web app per this PRD; embed §19 JSON as APP_DATA; wire all 10 views and interactions.”*
4. Use Studio **Preview / Run** to operate the app: navigate views, filter queue, open payment detail, open Fraud/Watchlist/Monitoring/Liquidity/Approvals tabs.
5. Manually verify acceptance tests AT-01…AT-15 (§17).
6. Export or screenshot for fidelity notes — do not claim regulatory completeness.

### Option B — Local Playwright harness (functional reference app)

```powershell
cd ledgershield\test-package
npm install
npm run install:browsers
npm start
```

- UI + API: **http://127.0.0.1:4173**
- Full suite: `npm test`
- By layer: `npm run test:api` · `npm run test:ui`
- By tag: `npm run test:positive` · `npm run test:negative` · `npm run test:regression`
- Report: `npm run report`

### Option C — Offline engine quality gates (assessed finance engine)

```powershell
cd ledgershield
.\scripts\build.ps1
.\scripts\test.ps1
.\scripts\check.ps1
```

Phase B: no third-party deps in `python/` / `javascript/src/`. `test-package/` is the only npm tree.

---

## 1. Product one-liner

An **interactive** operations console that loads synthetic payment-control results and lets analysts triage queues, inspect fraud/watchlist/liquidity/approval evidence, reconcile by currency, and review a hash-chained audit timeline.

---

## 2. Functional behavior (must work when Run/Preview)

| Capability | Required behavior |
|---|---|
| Navigation | Persistent nav; switch all 10 views without reload errors |
| Overview | Render counts from `summary` exactly |
| Queue | List all 6 payments; filter by decision; empty state when zero rows |
| Open detail | Click/keyboard row → detail for that `paymentId` |
| Lookup | Form loads payment by ID; unknown ID → `role="alert"` error |
| Detail tabs | Fraud / Watchlist / Monitoring / Liquidity / Approvals for selected payment |
| Empty panels | Clear empty copy when no fraud/watchlist/alerts/liquidity/approval row |
| Reconciliation | Three currency panels; **no** cross-currency total control |
| Audit | Chronological events; show digest chain |
| Disclaimer | Visible on **every** view |
| State | Client-side only; filter/lookup over in-memory `APP_DATA` |

**Run affordances in UI (recommended):** subtle footer or Help panel listing Options A/B/C from §0 (Studio preview vs local harness vs engine gates) — informational only.

---

## 3. Scope lock

### In scope — exactly 10 views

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

### Out of scope

- Real payment rails / banks / live watchlists / regulators  
- Login, SSO, secrets, API keys, databases, external fetch  
- Inventing scores, thresholds, or decisions not in §19  
- Cross-currency FX totals (no rate supplied → never combine)  
- Claiming legal/regulatory completeness  

---

## 4. Branding & visual

| Rule | Requirement |
|---|---|
| Brand | **LedgerShield** hero-level (not nav-only) |
| Subtitle | Payment Risk Operations Console |
| Disclaimer | `Synthetic data only. Not a production payment system.` |
| Look | Deep teal/slate ops atmosphere; distinct decision badges |
| Avoid | Generic purple gradients, cream-serif terracotta, broadsheet clichés |

---

## 5. Decision vocabulary (exact strings)

| Decision | Badge intent |
|---|---|
| `RELEASE_CANDIDATE` | Calm green |
| `MANUAL_REVIEW` | Amber |
| `REPAIR_REQUIRED` | Blue |
| `REJECTED` | Red |
| `HELD` | Orange |

Precedence (reference panel only — do not recompute):

```text
SYSTEM_OR_AUDIT_FAILURE > REJECTED > HELD > REPAIR_REQUIRED > MANUAL_REVIEW > RELEASE_CANDIDATE
```

Fraud bands (display only): `<4000` LOW · `4000–6999` REVIEW (`FRD-002`) · `≥7000` HOLD (`FRD-001`).

---

## 6. Screen map & interactions

| ID | View | Must show / do |
|---|---|---|
| S01 | Overview | Six counts; blurb with scenario clock; CTA → Queue |
| S02 | Queue | Columns: Payment, Currency, Amount (minor), Decision, Reasons, Channel; filter select; row → S03 |
| S03 | Detail | Full payment fields + tabs to S04–S08 |
| S04 | Fraud | Score, band, factor table from `fraudExplanations` |
| S05 | Watchlist | Match class, evidence; copy: synthetic list only, not a real sanctions authority |
| S06 | Monitoring | Alerts for payment; else “No monitoring alerts for this payment.” |
| S07 | Liquidity | available/required/limits as **strings**; highlight LIQ-001 |
| S08 | Approvals | maker/checker + sameActor / missingApproval / afterCutoff / replayDetected chips |
| S09 | Reconciliation | USD / EUR / GBP; banner: currency-specific, no cross-currency rollup |
| S10 | Audit | Events; first `previousDigest` = 64 zeros; chain link visible |

---

## 7. User flows (verify on Run)

1. **Triage:** Overview → filter HELD → only PAY000003 → Fraud 8200 + Liquidity LIQ-001  
2. **Watchlist:** PAY000006 → SIMILARITY / WLS-002 → never auto-clear to release  
3. **SoD:** PAY000005 → REJECTED / APR-001 / maker === checker  
4. **Repair:** PAY000004 → REPAIR_REQUIRED / XYZ / VAL-002 → do not invent decimals  
5. **Recon:** S09 → three currencies, no grand FX total  
6. **Audit:** S10 → zero digest → chain to second event  
7. **Errors:** empty filter state; unknown ID alert  

---

## 8. Encoding rules

- `amountMinor` and all monetary fields: **strings**, pattern `^(0|-[1-9][0-9]*|[1-9][0-9]*)$`  
- Never use binary float for money display math  
- Supported sample currencies: USD, EUR, GBP; XYZ = unsupported  
- `watchlistMatch: null` = none; `checker: null` = missing  

---

## 9. Reason code dictionary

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
| CUT-001 | MANUAL_REVIEW / next-window |
| AUD-001 | Integrity failure |

---

## 10. Golden payments (must match §19)

| paymentId | decision | ccy | amountMinor | key reasons |
|---|---|---|---:|---|
| PAY000001 | RELEASE_CANDIDATE | USD | 125000 | OK-001 |
| PAY000002 | MANUAL_REVIEW | USD | 500000 | FRD-002, DUP-002 · ALIAS · score 4500 |
| PAY000003 | HELD | EUR | 2500000 | LIQ-001, FRD-001 · score 8200 · liquidityOk false |
| PAY000004 | REPAIR_REQUIRED | XYZ | 10000 | VAL-002 |
| PAY000005 | REJECTED | USD | 75000 | DUP-001, APR-001 · same actor |
| PAY000006 | MANUAL_REVIEW | GBP | 330000 | WLS-002 · SIMILARITY |

Overview counts: Total **6** · RC **1** · MR **2** · Repair **1** · Rejected **1** · Held **1**

---

## 11. Accessibility

Skip link; labeled controls; keyboard nav + Enter/Space on rows; visible focus; contrast; `role="alert"` errors; visible labels (not placeholder-only); empty states; narrow-screen stack/scroll.

---

## 12. Security

In-memory/local data only; no secrets; fictional IDs only; no real bank/sanctions claims; lookup must not read filesystem; if CSV export added, neutralize cells starting with `= + - @`.

---

## 13. Validation (UI)

No invented records; exact decision enums; unknown ID errors; ALIAS/SIMILARITY never silent-clear; no FX grand total; client filter over `APP_DATA` only.

---

## 14. Acceptance tests (AT-01…AT-15)

| ID | Expected |
|---|---|
| AT-01 | Overview counts match §10 |
| AT-02 | Queue lists PAY000001–PAY000006 |
| AT-03 | PAY000001 → RELEASE_CANDIDATE, 125000, USD |
| AT-04 | Filter HELD → only PAY000003 |
| AT-05 | PAY000003 fraud score 8200, FRD-001 |
| AT-06 | PAY000006 SIMILARITY, WLS-002, not cleared |
| AT-07 | PAY000005 sameActor, REJECTED, APR-001 |
| AT-08 | PAY000004 REPAIR_REQUIRED, XYZ, VAL-002 |
| AT-09 | Recon USD/EUR/GBP separate; no FX total |
| AT-10 | Audit first previousDigest 64 zeros; chain linked |
| AT-11 | Disclaimer every view |
| AT-12 | Empty filter → empty state |
| AT-13 | Unknown ID → alert |
| AT-14 | Keyboard open a queue row |
| AT-15 | No invented rules/fields beyond this PRD |

---

## 15. Tech shape for Studio build

- Single-page app (HTML/CSS/JS or framework of Studio’s choice)  
- `const APP_DATA = { ... }` from §19  
- No backend required for Studio preview  
- Optional: document Option B/C in an in-app “Run options” drawer  

---

## 16. Master instruction (same file)

Build a **functional, runnable** LedgerShield Payment Risk Operations Console. Embed §19 as `APP_DATA`. Implement all 10 views with working navigation, filter, detail lookup, and evidence tabs. Match golden decisions exactly. Show the synthetic disclaimer always. Do not invent finance rules. Deliver preview-ready UI that passes AT-01…AT-15 when exercised manually.

---

## 17. Document control

| Version | Date | Notes |
|---|---|---|
| 1.0.0 | 2026-07-26 | Initial AI Studio PRD pack |
| **2.0.0** | 2026-07-26 | **Paste-ready functional-app PRD** with Run options (Studio / harness / engine gates) and embedded SAMPLE-DATA |

---

## 18. Companion paths (repo; optional if this file alone is pasted)

- `ai-studio-handoff/SAMPLE-DATA.json` (same as §19)  
- `ai-studio-handoff/GOLDEN-RESULTS.json`  
- `test-package/` local harness  
- `scripts/build.ps1|test.ps1|check.ps1`  

---

## 19. Embedded APP_DATA (sole in-app data source — copy verbatim)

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

**END OF PASTE PRD**
