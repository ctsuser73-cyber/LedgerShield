# Master build prompt — Google AI Studio

**Primary input:** paste the entire file  
`ledgershield/ai-studio-handoff/AI-STUDIO-PASTE-PRD.md`  
(version 2.0.0 — functional app with run options + embedded APP_DATA).

---

## Short prompt (if Studio needs a one-shot instruction)

```text
Build a FUNCTIONAL, RUNNABLE multi-view web app named LedgerShield
(Payment Risk Operations Console) using ONLY AI-STUDIO-PASTE-PRD.md.

Embed section 19 JSON as const APP_DATA — sole data source.
Wire all 10 views with working nav, queue filter, payment lookup,
and Fraud/Watchlist/Monitoring/Liquidity/Approvals tabs.

Decisions (exact): RELEASE_CANDIDATE, MANUAL_REVIEW, REPAIR_REQUIRED,
REJECTED, HELD. Show reason codes and evidence. Never invent finance
rules. Always show: "Synthetic data only. Not a production payment system."

Preserve amountMinor as strings. No cross-currency totals.
Pass AT-01…AT-15 when exercised in Preview/Run.
```

---

## Run options (for humans)

### A — Google AI Studio
Paste `AI-STUDIO-PASTE-PRD.md` → Build → Preview/Run.

### B — Local harness
```powershell
cd ledgershield\test-package
npm install
npm start
# http://127.0.0.1:4173
npm test
npm run test:positive
npm run test:negative
npm run test:regression
```

### C — Offline engine gates
```powershell
cd ledgershield
.\scripts\build.ps1
.\scripts\test.ps1
.\scripts\check.ps1
```
