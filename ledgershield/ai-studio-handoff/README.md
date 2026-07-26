# AI Studio Handoff Index

Use these files in Google AI Studio Build mode.

| File | Purpose |
|---|---|
| `PRD-GOOGLE-AI-STUDIO.md` | Full efficient PRD (screens, schemas, rules, a11y, acceptance) |
| `MASTER-BUILD-PROMPT.md` | Paste-ready build prompt |
| `SAMPLE-DATA.json` | Local synthetic dataset for all 10 views |
| `GOLDEN-RESULTS.json` | Expected decisions/counts for fidelity checks |
| `PRODUCT-SPEC.md` | Short product spec |
| `UI-REQUIREMENTS.md` | UI must-haves |
| `SCREEN-MAP.md` | Screen IDs and navigation |
| `USER-FLOWS.md` | Primary analyst flows |
| `DATA-SCHEMAS.md` | Schema summary |
| `VALIDATION-RULES.md` | Display/validation constraints |
| `ACCESSIBILITY.md` | A11y checklist |
| `SECURITY-CONSTRAINTS.md` | Prototype security limits |
| `ACCEPTANCE-TESTS.md` | AT-01…AT-15 |

## Suggested Studio workflow

1. Upload / paste `PRD-GOOGLE-AI-STUDIO.md` + `SAMPLE-DATA.json` + `GOLDEN-RESULTS.json`
2. Paste `MASTER-BUILD-PROMPT.md` as the build instruction
3. Manually verify AT-01…AT-15 against the generated app
4. Record fidelity in `participant-evidence/15-ai-studio-fidelity.md`
