# User Flows

## F1 Triage
Overview → Queue filter HELD → PAY000003 detail → Fraud (8200) + Liquidity (LIQ-001)

## F2 Compliance ambiguity
Open PAY000006 → MANUAL_REVIEW / WLS-002 / SIMILARITY → never auto-clear

## F3 Segregation of duties
Open PAY000005 → REJECTED / APR-001 / maker === checker

## F4 Repair currency
Open PAY000004 → REPAIR_REQUIRED / XYZ / VAL-002 → do not invent decimals

## F5 Reconciliation
Open S09 → USD, EUR, GBP separate → no FX rollup

## F6 Audit chain
Open S10 → first previousDigest all zeros → second links to first currentDigest

## F7 Empty / error
Filter with zero rows → empty copy; unknown ID → alert, no crash
