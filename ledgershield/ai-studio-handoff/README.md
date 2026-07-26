# AI Studio Handoff Index

## Start here (paste into Google AI Studio)

| Priority | File | Purpose |
|---|---|---|
| **1 — PASTE THIS** | **`AI-STUDIO-PASTE-PRD.md`** | **Self-contained PRD v2.0.0: functional runnable app + Run options + embedded SAMPLE-DATA** |
| 2 | `MASTER-BUILD-PROMPT.md` | Short build instruction + run commands |
| 3 | `SAMPLE-DATA.json` | Same dataset as paste PRD §19 (standalone file) |
| 4 | `GOLDEN-RESULTS.json` | Fidelity expected outcomes |
| — | `PRD-GOOGLE-AI-STUDIO.md` | Earlier detailed PRD (v1); prefer paste PRD for Studio builds |

Supporting specs: PRODUCT-SPEC, UI-REQUIREMENTS, SCREEN-MAP, USER-FLOWS, DATA-SCHEMAS, VALIDATION-RULES, ACCESSIBILITY, SECURITY-CONSTRAINTS, ACCEPTANCE-TESTS.

---

## Run options

### A — Google AI Studio (Build / preview)
1. Open Google AI Studio Build mode  
2. Paste **entire** `AI-STUDIO-PASTE-PRD.md`  
3. Build → Preview/Run the interactive console  
4. Verify AT-01…AT-15  

### B — Local Playwright harness (functional reference)
```powershell
cd ledgershield\test-package
npm install
npm run install:browsers
npm start
# → http://127.0.0.1:4173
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

---

## Fidelity after Studio build

Record results in `participant-evidence/15-ai-studio-fidelity.md`.  
Offline golden / paste PRD data remain authoritative — do not accept invented finance rules.


## Latest paste PRD

Use **AI-STUDIO-PASTE-PRD.md** (v3.0.0, Azure DevOps style: Epic/Feature/User Story/AC + Run configs RC-A/B/C).

