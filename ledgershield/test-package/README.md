# LedgerShield Test Package

Playwright UI + API test package **inside the main `ledgershield` repository** at `ledgershield/test-package/`.

It is isolated from the offline assessed engine (`python/`, `javascript/src/`) and is the **only** tree allowed to use npm (Playwright).

Documentation references used while building: Context7 `/microsoft/playwright` (`webServer`, `baseURL`, `request` fixture, `expect(response).toBeOK()`).

## Layout

```text
ledgershield/test-package/
├── harness/                 # Local synthetic console + JSON API
│   ├── server.js
│   ├── data/golden.json
│   └── public/              # UI
├── tests/
│   ├── api/
│   │   ├── positive/
│   │   ├── negative/
│   │   └── regression/
│   └── ui/
│       ├── positive/
│       ├── negative/
│       └── regression/
├── playwright.config.js
├── package.json
└── reports/                 # Generated HTML/JSON reports
```

## One-time setup

```powershell
cd C:\Users\Administrator\Downloads\GitAssignment\ledgershield\test-package
npm install
npm run install:browsers
```

## Run the testing process

```powershell
# Start harness only (optional; Playwright can auto-start it)
npm start

# Full suite (API + UI)
npm test

# By layer
npm run test:api
npm run test:ui

# By tag
npm run test:positive
npm run test:negative
npm run test:regression

# HTML report
npm run report
```

Harness URL: `http://127.0.0.1:4173`

## What is under test

| Surface | Purpose |
|---|---|
| UI console | Executive overview, queue, detail, reconciliation, audit |
| API | `/api/health`, `/api/summary`, `/api/payments`, `/api/evaluate`, `/api/reconciliation`, `/api/audit` |

Synthetic disclaimer is always shown. Not a production payment system.
