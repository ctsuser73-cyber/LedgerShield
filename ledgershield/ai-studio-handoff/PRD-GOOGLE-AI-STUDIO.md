# LedgerShield — Google AI Studio Product Requirements Document (PRD)

| Field | Value |
|---|---|
| Document ID | LS-PRD-AIS-001 |
| Version | 1.1.0 |
| Audience | Google AI Studio Build mode |
| Product | LedgerShield Payment Risk Operations Console |
| Mode | Deterministic local sample-data prototype |
| Classification | Synthetic training UI only — not a production payment system |
| Contract version | `1.0` |
| Scenario clock (UTC) | `2024-03-09T12:00:00.000Z` |
| Prefer for paste | **`AI-STUDIO-PASTE-PRD.md` v2.0.0** (functional app + run options + embedded data) |

> **Hard rule for the builder:** Use only this PRD’s schemas, sample records, validation rules, and golden results. Do **not** invent finance fields, business rules, regulatory claims, authentication, databases, live integrations, or network services.

---

## 1. One-sentence product

An operations console that displays **pre-computed synthetic payment-control decisions** so analysts can triage risk, review evidence, reconcile by currency, and inspect a hash-chained audit timeline.

---

## 2. Scope lock

### In scope (exactly 10 views)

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

### Explicitly out of scope

- Real payment execution / payment rails / bank connectivity  
- Real sanctions, KYC, AML, or regulatory authority connections  
- Login, SSO, roles backend, secrets, API keys  
- Databases, cloud storage, live fetch to external hosts  
- Inventing thresholds, scores, or decisions not in golden data  
- Cross-currency totals unless a synthetic rate + valuation timestamp is supplied (none supplied → **never** combine currencies)  
- Claiming legal/regulatory completeness  

### Prototype authority

Offline golden results in this PRD are authoritative. The UI **displays** decisions; it does not become a new decision engine.

---

## 3. Branding & first viewport

| Rule | Requirement |
|---|---|
| Brand | **LedgerShield** is the hero-level product name (not only nav text) |
| Subtitle | Payment Risk Operations Console |
| Disclaimer (always visible) | `Synthetic data only. Not a production payment system.` |
| First viewport content budget | Brand + one headline + short supporting line + primary nav/CTA into queue + atmosphere — no dense stats dump competing with brand |
| Stats | Decision counts appear in Overview, not as sticky clutter over a hero |

Visual direction (avoid AI-generic purple/cream/newspaper clichés): deep teal/slate operations atmosphere, high-contrast decision badges, clear tabular triage.

---

## 4. Personas (UI jobs only)

| Persona | Primary job in this console |
|---|---|
| Operations analyst | Filter queue; open payment; see decision + reason codes |
| Fraud analyst | Read fraud score factors for a payment |
| Compliance analyst | Review watchlist match class + evidence; no silent clearance |
| Treasury analyst | See liquidity/exposure holds with calculated evidence |
| Approver / control reviewer | See SoD / cut-off / missing-approval exceptions |
| Executive viewer | Read overview counts and risk summary |

---

## 5. Decision vocabulary (must render distinctly)

| Decision | Meaning | Badge intent |
|---|---|---|
| `RELEASE_CANDIDATE` | Controls passed; candidate for release workflow (not auto-executed) | Success / calm green |
| `MANUAL_REVIEW` | Human review required with evidence | Warning / amber |
| `REPAIR_REQUIRED` | Schema/data defect; repair/quarantine path | Info / blue |
| `REJECTED` | Hard reject | Danger / red |
| `HELD` | Held for fraud/liquidity/watchlist/approval/exposure | Alert / orange |

### Precedence (display as reference panel; do not recompute)

```text
SYSTEM_OR_AUDIT_FAILURE > REJECTED > HELD > REPAIR_REQUIRED > MANUAL_REVIEW > RELEASE_CANDIDATE
```

---

## 6. Screen map

| ID | Screen | Route / nav label | Primary content |
|---|---|---|---|
| S01 | Executive risk overview | Overview | Counts by decision; short executive risk blurb from golden summary |
| S02 | Payment operations queue | Queue | Filterable table of all payments |
| S03 | Payment detail | Detail | Full payment record + links/sections to S04–S08 |
| S04 | Fraud-risk explanation | Fraud | Score 0–10000, factors, weights, caps, reason codes |
| S05 | Synthetic watchlist review | Watchlist | Match class EXACT / ALIAS / SIMILARITY / none + evidence |
| S06 | Transaction-monitoring alerts | Monitoring | Rule hits with evidence (velocity, structuring, etc.) |
| S07 | Liquidity and exposure | Liquidity | Balance/limit/exposure fields that caused hold or OK |
| S08 | Approval exceptions | Approvals | Maker/checker, SoD, expiry, cut-off, replay flags |
| S09 | Reconciliation | Reconciliation | Per-currency totals only |
| S10 | Audit timeline | Audit | Append-only events with previous/current digests |

Navigation: persistent primary nav across all 10. Selecting a payment from S02 opens S03 with deep-links/tabs to S04–S08 for that `paymentId`.

---

## 7. User flows

### F1 — Triage happy path

1. Land on S01 → see counts (Total 6, RC 1, MR 2, Repair 1, Rejected 1, Held 1).  
2. Open S02 → filter `HELD` → only `PAY000003`.  
3. Open detail → see `HELD`, reasons `LIQ-001`, `FRD-001`.  
4. Open Fraud → score `8200`. Open Liquidity → `liquidityOk: false`.  
5. Return to queue.

### F2 — Compliance ambiguity (no silent clear)

1. Open `PAY000006` → `MANUAL_REVIEW`, `WLS-002`, match `SIMILARITY`.  
2. Watchlist view shows evidence tokens; decision remains review.

### F3 — SoD violation

1. Open `PAY000005` → `REJECTED`, reasons include `APR-001`.  
2. Approvals view shows maker === checker (`USER_MAKER_05`).

### F4 — Unsupported currency repair

1. Open `PAY000004` → `REPAIR_REQUIRED`, `VAL-002`, currency `XYZ`.  
2. UI must **not** assume 2 decimal places or invent a scale.

### F5 — Reconciliation integrity

1. Open S09 → USD / EUR / GBP cards.  
2. No single “grand total across currencies” control exists.

### F6 — Audit integrity

1. Open S10 → first event `previousDigest` is 64 zeros.  
2. Second event’s `previousDigest` equals first `currentDigest`.

### F7 — Empty / error states

1. Filter queue to a decision with zero rows → empty state copy.  
2. Lookup unknown `paymentId` → inline error, no crash.

---

## 8. Data schemas (canonical)

### 8.1 Encoding rules (critical)

| Topic | Rule |
|---|---|
| Money | Always **string** minor units, pattern `^(0|-[1-9][0-9]*|[1-9][0-9]*)$` — no JSON numbers for money |
| Epochs | String millisecond epochs when present |
| Fraud score | Integer 0–10000 (display as integer; do not rescale) |
| Currencies | Use catalog codes only: `USD`, `EUR`, `GBP` supported in sample; `XYZ` = unsupported |
| Keys | Prefer stable IDs: `PAY*`, `PARTY*`, `USER_*`, `AUD*`, `RULE*` |
| Nulls | `watchlistMatch: null` means no match; `checker: null` means missing checker |

### 8.2 `Payment` (queue + detail)

```json
{
  "paymentId": "string",
  "debtorId": "string",
  "creditorId": "string",
  "amountMinor": "string",
  "currency": "string",
  "channel": "CORPORATE_FILE|RETAIL_TRANSFER|TREASURY|MERCHANT|CORRESPONDENT",
  "decision": "RELEASE_CANDIDATE|MANUAL_REVIEW|REPAIR_REQUIRED|REJECTED|HELD",
  "reasonCodes": ["string"],
  "fraudScore": 0,
  "watchlistMatch": "EXACT|ALIAS|SIMILARITY|null",
  "liquidityOk": true,
  "maker": "string|null",
  "checker": "string|null"
}
```

### 8.3 `FraudExplanation`

```json
{
  "paymentId": "string",
  "fraudScore": 0,
  "band": "LOW|REVIEW|HOLD",
  "factors": [
    {
      "factorId": "string",
      "label": "string",
      "rawValue": "string",
      "weight": 0,
      "contribution": 0,
      "capped": false
    }
  ],
  "reasonCodes": ["string"]
}
```

Bands (display only; already applied in golden):  
- `< 4000` → LOW  
- `4000–6999` → REVIEW (`FRD-002`)  
- `≥ 7000` → HOLD (`FRD-001`)

### 8.4 `WatchlistReview`

```json
{
  "paymentId": "string",
  "matchClass": "EXACT|ALIAS|SIMILARITY|NONE",
  "subjectName": "string",
  "listEntryId": "string|null",
  "evidence": ["string"],
  "reasonCodes": ["string"],
  "decisionImpact": "HELD|MANUAL_REVIEW|NONE"
}
```

### 8.5 `MonitoringAlert`

```json
{
  "alertId": "string",
  "paymentId": "string",
  "ruleId": "string",
  "category": "VELOCITY|STRUCTURING|CIRCULAR|RAPID_MOVEMENT|DORMANT|HIGH_RISK_CORRIDOR|BENEFICIARY_CONCENTRATION",
  "message": "string",
  "evidence": ["string"]
}
```

### 8.6 `LiquidityExposure`

```json
{
  "paymentId": "string",
  "currency": "string",
  "availableMinor": "string",
  "requiredMinor": "string",
  "dailyLimitMinor": "string",
  "institutionExposureMinor": "string",
  "institutionLimitMinor": "string",
  "liquidityOk": true,
  "exposureOk": true,
  "reasonCodes": ["string"]
}
```

### 8.7 `ApprovalException`

```json
{
  "paymentId": "string",
  "maker": "string|null",
  "checker": "string|null",
  "sameActor": false,
  "missingApproval": false,
  "afterCutoff": false,
  "replayDetected": false,
  "reasonCodes": ["string"]
}
```

### 8.8 `ReconciliationTotals`

```json
{
  "currencySpecific": true,
  "totals": {
    "USD": {
      "inputCount": 0,
      "inputValueMinor": "string",
      "heldCount": 0,
      "rejectedCount": 0,
      "releaseCount": 0
    }
  }
}
```

### 8.9 `AuditEvent`

```json
{
  "eventId": "string",
  "paymentId": "string",
  "action": "DECISION|APPROVAL",
  "previousDigest": "64-lowercase-hex-or-zeros",
  "currentDigest": "64-lowercase-hex"
}
```

---

## 9. Control reason codes (display dictionary)

| Code | When shown | Typical decision |
|---|---|---|
| OK-001 | Baseline pass | RELEASE_CANDIDATE |
| VAL-001 | Missing/invalid schema field | REPAIR_REQUIRED |
| VAL-002 | Unsupported currency / invalid minor scale / non-canonical amount | REPAIR_REQUIRED |
| DUP-001 | Repeated payment ID or source instruction ID | REJECTED |
| DUP-002 | Semantic duplicate within 10 scenario minutes | MANUAL_REVIEW |
| FRD-001 | Fraud score ≥ 7000 | HELD |
| FRD-002 | Fraud score 4000–6999 | MANUAL_REVIEW |
| WLS-001 | Exact normalized watchlist match | HELD |
| WLS-002 | Alias or similarity match | MANUAL_REVIEW |
| LIQ-001 | Insufficient liquidity | HELD |
| EXP-001 | Exposure exceeded | HELD |
| APR-001 | Maker === checker | REJECTED |
| APR-002 | Missing/expired approval | HELD |
| CUT-001 | After cut-off | MANUAL_REVIEW or next-window (scenario) |
| AUD-001 | Audit chain mismatch | System stop (show as integrity failure if present) |

---

## 10. Golden sample dataset (must embed / ship as local JSON)

### 10.1 Summary counts (S01)

| Metric | Value |
|---|---:|
| totalPayments | 6 |
| releaseCandidate | 1 |
| manualReview | 2 |
| repairRequired | 1 |
| rejected | 1 |
| held | 1 |

### 10.2 Payments (S02/S03) — authoritative rows

| paymentId | amountMinor | ccy | channel | decision | reasonCodes | fraudScore | watchlist | liquidityOk | maker | checker |
|---|---:|---|---|---|---|---:|---|---|---|---|
| PAY000001 | 125000 | USD | CORPORATE_FILE | RELEASE_CANDIDATE | OK-001 | 1200 | none | true | USER_MAKER_01 | USER_CHECKER_02 |
| PAY000002 | 500000 | USD | RETAIL_TRANSFER | MANUAL_REVIEW | FRD-002, DUP-002 | 4500 | ALIAS | true | USER_MAKER_01 | USER_CHECKER_02 |
| PAY000003 | 2500000 | EUR | TREASURY | HELD | LIQ-001, FRD-001 | 8200 | none | false | USER_MAKER_03 | USER_CHECKER_04 |
| PAY000004 | 10000 | XYZ | MERCHANT | REPAIR_REQUIRED | VAL-002 | 0 | none | null | USER_MAKER_01 | null |
| PAY000005 | 75000 | USD | CORPORATE_FILE | REJECTED | DUP-001, APR-001 | 2100 | none | true | USER_MAKER_05 | USER_MAKER_05 |
| PAY000006 | 330000 | GBP | CORRESPONDENT | MANUAL_REVIEW | WLS-002 | 3100 | SIMILARITY | true | USER_MAKER_02 | USER_CHECKER_01 |

### 10.3 Fraud explanations (S04)

**PAY000001** — score 1200, band LOW, factors: amountDeviation contrib 200; channelRisk 300; geographicRisk 200; velocity 250; timeAnomaly 250. reasonCodes: []

**PAY000002** — score 4500, band REVIEW, factors: amountDeviation 900; newBeneficiary 800; channelRisk 700; velocity 1100; relatedParty 1000. reasonCodes: [FRD-002]

**PAY000003** — score 8200, band HOLD, factors: amountDeviation 2000; channelRisk 1500; geographicRisk 1200; velocity 1800; accountBehavior 1700. reasonCodes: [FRD-001]

**PAY000005** — score 2100, band LOW (rejection is from DUP/APR, not FRD hold).

**PAY000006** — score 3100, band LOW (review driven by WLS-002).

### 10.4 Watchlist (S05)

| paymentId | matchClass | subjectName | listEntryId | evidence | impact |
|---|---|---|---|---|---|
| PAY000002 | ALIAS | NORTHSTAR TRADING LLC | WL-0042 | alias: NORTH STAR TRADING; tokenOverlap=1.00 | MANUAL_REVIEW |
| PAY000006 | SIMILARITY | SYNTHETIC WATCH PARTY | WL-0188 | tokens: SYNTHETIC,WATCH,PARTY; score=0.86 | MANUAL_REVIEW |
| others | NONE | — | null | [] | NONE |

### 10.5 Monitoring alerts (S06)

| alertId | paymentId | ruleId | category | message |
|---|---|---|---|---|
| ALT-001 | PAY000002 | TM-VEL-01 | VELOCITY | 3 retail transfers in 10 scenario minutes for debtor PARTY0002 |
| ALT-002 | PAY000003 | TM-COR-01 | HIGH_RISK_CORRIDOR | Treasury corridor flagged in synthetic rulebook |

Payments without rows show empty state: “No monitoring alerts for this payment.”

### 10.6 Liquidity & exposure (S07)

**PAY000003 (hold):** currency EUR; availableMinor `1000000`; requiredMinor `2500000`; dailyLimitMinor `5000000`; institutionExposureMinor `9000000`; institutionLimitMinor `10000000`; liquidityOk false; exposureOk true; reasonCodes [LIQ-001]

**PAY000001 (ok):** USD; availableMinor `5000000`; requiredMinor `125000`; dailyLimitMinor `10000000`; institutionExposureMinor `2000000`; institutionLimitMinor `20000000`; liquidityOk true; exposureOk true; reasonCodes []

### 10.7 Approval exceptions (S08)

| paymentId | sameActor | missingApproval | afterCutoff | replayDetected | notes |
|---|---|---|---|---|---|
| PAY000005 | true | false | false | false | APR-001 |
| PAY000004 | false | true | false | false | checker null → APR-002 style missing approval (display with VAL-002 primary) |
| PAY000001 | false | false | false | false | clean |

### 10.8 Reconciliation (S09)

| CCY | inputCount | inputValueMinor | heldCount | rejectedCount | releaseCount |
|---|---:|---:|---:|---:|---:|
| USD | 4 | 710000 | 0 | 1 | 1 |
| EUR | 1 | 2500000 | 1 | 0 | 0 |
| GBP | 1 | 330000 | 0 | 0 | 0 |

`currencySpecific: true`. **Do not** sum USD+EUR+GBP.

### 10.9 Audit (S10)

| eventId | paymentId | action | previousDigest | currentDigest |
|---|---|---|---|---|
| AUD000001 | PAY000001 | DECISION | 64×`0` | 64×`a` |
| AUD000002 | PAY000002 | DECISION | 64×`a` | 64×`b` |

(Use full 64-char hex strings in data file; UI may truncate visually with full value in title/tooltip.)

---

## 11. UI requirements (per screen)

### S01 Overview
- Show six count tiles matching §10.1 exactly  
- Short text: “Counts reflect the latest synthetic scenario run at scenario clock 2024-03-09T12:00:00.000Z.”  
- CTA: “Open operations queue”

### S02 Queue
- Columns: Payment, Currency, Amount (minor), Decision (badge), Reasons, Channel  
- Filter select: All + each decision enum  
- Row click → S03  
- Empty filter state required  

### S03 Detail
- Header: paymentId + decision badge  
- Fields: debtor, creditor, amountMinor, currency, channel, fraudScore, watchlistMatch, liquidityOk, maker, checker, reasonCodes  
- Secondary nav/tabs: Fraud, Watchlist, Monitoring, Liquidity, Approvals  

### S04 Fraud
- Big score + band  
- Factor table: factorId, label, rawValue, weight, contribution, capped  
- If no factors file row: show “No fraud factor breakdown for this payment.”

### S05 Watchlist
- Match class chip  
- Evidence list  
- Explicit copy: “Synthetic watchlist only. Not connected to any real sanctions authority.”

### S06 Monitoring
- Alert cards/table  
- Empty state as specified  

### S07 Liquidity
- Show available vs required minor strings (never convert to major units unless labeled and exact)  
- Highlight failing reason codes  

### S08 Approvals
- Show maker/checker  
- Flag chips for sameActor / missingApproval / afterCutoff / replayDetected  

### S09 Reconciliation
- One panel per currency  
- Banner: “Totals remain currency-specific. No cross-currency rollup.”  

### S10 Audit
- Chronological list  
- Show digest chain relationship  

---

## 12. Accessibility

- Skip link to main content  
- All icon-only controls have accessible names  
- Keyboard: tab to nav, Enter/Space activates; table rows keyboard-openable  
- Visible focus rings (not color-only)  
- Contrast: body text and badges readable on dark ops background  
- Errors use `role="alert"`  
- Form inputs have visible labels (not placeholder-only)  
- Narrow screens: stack nav, allow horizontal scroll on tables without clipping decision badges unreadably  

---

## 13. Security & data constraints (prototype)

- Bundle sample JSON locally; no external financial endpoints  
- No secrets, tokens, or real PII  
- IDs must remain fictional (`PAY*`, `PARTY*`, `example`-style only)  
- Path-like user input in lookup must not read arbitrary files (client-side filter over in-memory JSON only)  
- CSV/export if added: neutralize formula injection by prefixing cells that start with `=,+,-,@` with a single quote  
- Disclaimer always visible  

---

## 14. Validation rules the UI must respect (display + any local form)

| Rule | Behavior |
|---|---|
| Amount display | Show exact minor string; do not parse via binary float for display math |
| Unsupported currency | Show REPAIR_REQUIRED; do not invent decimal scale |
| Unknown payment lookup | Error state; do not create a fake record |
| Filter | Client filter over golden list only |
| Decision labels | Exact enum strings; no synonyms like “Approved” |
| Watchlist ambiguity | Never auto-clear SIMILARITY/ALIAS to release |

---

## 15. Acceptance tests (AI Studio fidelity)

| ID | Check | Expected |
|---|---|---|
| AT-01 | Overview counts | Match §10.1 |
| AT-02 | Queue lists 6 payments | IDs PAY000001–PAY000006 |
| AT-03 | PAY000001 detail | RELEASE_CANDIDATE, 125000, USD |
| AT-04 | Filter HELD | Only PAY000003 |
| AT-05 | PAY000003 fraud | Score 8200, FRD-001 |
| AT-06 | PAY000006 watchlist | SIMILARITY, WLS-002, no silent clear |
| AT-07 | PAY000005 approvals | sameActor true, REJECTED, APR-001 |
| AT-08 | PAY000004 | REPAIR_REQUIRED, XYZ, VAL-002 |
| AT-09 | Reconciliation | USD/EUR/GBP separate; no FX grand total |
| AT-10 | Audit | First previousDigest all zeros; chain links |
| AT-11 | Disclaimer | Visible on every view |
| AT-12 | Empty filter | Empty state, no crash |
| AT-13 | Unknown ID | Error alert |
| AT-14 | Keyboard nav | Reach queue and open a row without mouse |
| AT-15 | No invented rules | No controls/thresholds beyond this PRD |

---

## 16. Master build prompt (paste into Google AI Studio)

```text
Build a professional financial-operations prototype named LedgerShield
(Payment Risk Operations Console).

CRITICAL CONSTRAINTS
- Use ONLY the schemas, sample records, reason codes, and golden results
  from the LedgerShield Google AI Studio PRD (LS-PRD-AIS-001).
- Do NOT invent financial fields, business rules, thresholds, regulatory
  claims, authentication, databases, integrations, or network services.
- Deterministic local sample-data mode only.
- State prominently on every screen: "Synthetic data only. Not a
  production payment system."
- Never connect to real banks, payment rails, watchlists, or regulators.
- Preserve currency codes and minor-unit amounts as strings. Never use
  binary floating point for money. Never combine currencies (no FX total).

CREATE THESE 10 VIEWS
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

DECISION LABELS (exact)
RELEASE_CANDIDATE, MANUAL_REVIEW, REPAIR_REQUIRED, REJECTED, HELD
Render each with a distinct badge. Show reason codes and evidence.

GOLDEN COUNTS
Total 6; Release candidate 1; Manual review 2; Repair required 1;
Rejected 1; Held 1.

INCLUDE THE SIX GOLDEN PAYMENTS
PAY000001 RELEASE_CANDIDATE USD 125000 OK-001
PAY000002 MANUAL_REVIEW USD 500000 FRD-002,DUP-002 watchlist ALIAS score 4500
PAY000003 HELD EUR 2500000 LIQ-001,FRD-001 score 8200 liquidityOk false
PAY000004 REPAIR_REQUIRED XYZ 10000 VAL-002
PAY000005 REJECTED USD 75000 DUP-001,APR-001 maker=checker USER_MAKER_05
PAY000006 MANUAL_REVIEW GBP 330000 WLS-002 watchlist SIMILARITY

UX / A11Y
Accessible labels, keyboard navigation, visible focus, readable contrast,
empty states, error states, narrow-screen behavior. Brand name LedgerShield
must be hero-level. Ops teal/slate visual language; avoid generic purple
gradients and cream-serif clichés.

Deliver a polished multi-view console with in-memory JSON data matching
the PRD exactly.
```

---

## 17. Deliverables checklist for AI Studio session

- [ ] All 10 views navigable  
- [ ] Golden payments embedded exactly  
- [ ] Fraud / watchlist / monitoring / liquidity / approval panels wired per payment  
- [ ] Reconciliation currency-specific  
- [ ] Audit chain visible  
- [ ] Disclaimer always on  
- [ ] AT-01…AT-15 manually verified  
- [ ] Export or screenshot pack for `participant-evidence/15-ai-studio-fidelity.md`  

---

## 18. Document control

| Version | Date | Notes |
|---|---|---|
| 1.0.0 | 2026-07-26 | Mission 1 baseline AI Studio PRD |
| 1.1.0 | 2026-07-26 | Points builders to `AI-STUDIO-PASTE-PRD.md` v2.0.0 for functional Studio builds |

**Companion files in this folder:** `SAMPLE-DATA.json`, `GOLDEN-RESULTS.json`, `MASTER-BUILD-PROMPT.md`
