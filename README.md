# GitAssignment

Main repository: **`ledgershield/`**

| Path | Purpose |
|---|---|
| `ledgershield/` | Offline assessed finance-control engine + docs |
| `ledgershield/test-package/` | Playwright UI + API test harness (merged into main repo) |
| `ledgershield/ai-studio-handoff/` | Google AI Studio PRD / handoff pack |

## Offline engine gates

```powershell
cd ledgershield
.\scripts\build.ps1
.\scripts\test.ps1
.\scripts\check.ps1
```

## Playwright testing process

```powershell
cd ledgershield\test-package
npm install
npm run install:browsers
npm test
```

Harness UI: http://127.0.0.1:4173
