Build a professional financial-operations prototype named LedgerShield
(Payment Risk Operations Console).

CRITICAL CONSTRAINTS
- Use ONLY the schemas, sample records, reason codes, and golden results
  from the LedgerShield Google AI Studio PRD (LS-PRD-AIS-001) and the
  companion files SAMPLE-DATA.json and GOLDEN-RESULTS.json.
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

WIRE DETAIL TABS FROM SAMPLE-DATA.json
- Fraud explanations with factor tables and bands LOW/REVIEW/HOLD
- Watchlist evidence (never silently clear ALIAS/SIMILARITY)
- Monitoring alerts ALT-001 / ALT-002 with empty states otherwise
- Liquidity panels for PAY000001 (ok) and PAY000003 (LIQ-001 fail)
- Approval exceptions including APR-001 same-actor on PAY000005

RECONCILIATION
USD / EUR / GBP separate panels. Banner: "Totals remain currency-specific.
No cross-currency rollup."

AUDIT
AUD000001 previousDigest = 64 zeros; AUD000002 previousDigest equals
AUD000001 currentDigest.

UX / A11Y
Accessible labels, keyboard navigation, visible focus, readable contrast,
empty states, error states, narrow-screen behavior. Brand name LedgerShield
must be hero-level. Ops teal/slate visual language; avoid generic purple
gradients and cream-serif clichés.

Deliver a polished multi-view console with in-memory JSON data matching
the PRD and SAMPLE-DATA.json exactly.
