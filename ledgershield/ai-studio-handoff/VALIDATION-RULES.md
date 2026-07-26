# Validation Rules (prototype display)

| ID | Rule |
|---|---|
| V-01 | Do not invent payments, scores, or reason codes absent from SAMPLE-DATA / GOLDEN-RESULTS |
| V-02 | Display amountMinor exactly; no float math |
| V-03 | Unsupported currency XYZ → REPAIR_REQUIRED; never assume 2 dp |
| V-04 | Unknown paymentId → error; do not fabricate |
| V-05 | Decision labels must be exact enums (no “Approved”) |
| V-06 | ALIAS/SIMILARITY watchlist never silently becomes release |
| V-07 | No cross-currency total without explicit synthetic FX (none provided) |
| V-08 | Fraud bands: <4000 LOW; 4000–6999 REVIEW; ≥7000 HOLD (display only) |
| V-09 | Client-side filter/lookup over in-memory JSON only |
| V-10 | If exporting CSV, neutralize leading `= + - @` |
