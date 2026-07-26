# LedgerShield Capstone Runbook

## Purpose

Operator guide for building, testing, checking, and snapshotting the LedgerShield participant repository without network access or third-party packages.

## Preconditions

```powershell
python --version   # 3.12+ preferred on PATH
node --version     # 20+
$PSVersionTable.PSVersion  # Windows PowerShell 5.1+; PowerShell 7 recommended
```

Workshop standard is `python` on PATH at 3.12+. Scripts resolve Python via `scripts/lib/Resolve-Toolchain.ps1` and will fall back to a local install if `python` is missing, but PATH should be fixed before formal assessment.

PowerShell 7 (`pwsh`) is recommended by the workshop guide. This repository’s scripts are also validated on Windows PowerShell 5.1.

## Standard sequence

1. Create a change request and snapshot before material work.
2. Implement or document within declared file scope.
3. Run focused tests, then formal gates.
4. Record evidence and update the change journal.

## Formal gates

```powershell
.\scripts\snapshot.ps1 -ChangeId CR-001 -Description "Mission 1 requirements baseline"
.\scripts\build.ps1
.\scripts\test.ps1
.\scripts\check.ps1
```

### Gate meanings

| Script | Responsibility |
|---|---|
| `build.ps1` | Syntax validation only (`compileall`, `node --check`) |
| `test.ps1` | Python unittest → Node tests → contract/determinism stubs |
| `check.ps1` | Repo hygiene, required docs, prohibited imports; ignores `test-package/` npm |
| `snapshot.ps1` | Manifested file digests for change control |

## Playwright UI/API suite (optional QA; not Phase B offline gate)

```powershell
cd test-package
npm install
npm run install:browsers
npm test
```

`test-package/` is part of the main repo but isolated: npm and Playwright are allowed only there.
| `check.ps1` | Repo hygiene, required docs, prohibited imports, Mission 1 evidence |
| `snapshot.ps1` | Manifested file digests for change control |

## Environment

Scripts set or verify:

- `PYTHONUTF8=1`
- `PYTHONDONTWRITEBYTECODE=1` during formal tests
- `PYTHONPATH=<repo>/python/src`
- `PYTHONPYCACHEPREFIX=<repo>/build/pycache` during build

Business logic must still use the scenario-supplied UTC clock, not the system clock.

## Exit codes (Python engine — reserved for later missions)

| Code | Meaning |
|---:|---|
| 0 | Success |
| 2 | Invalid command |
| 3 | Input validation failure |
| 4 | Unsupported contract version |
| 5 | Control-rule failure |
| 6 | Corrupt or incomplete output |
| 7 | Audit-chain failure |
| 8 | Timeout |
| 9 | Unexpected internal failure |

## Network prohibition

Production code must not import networking modules. `check.ps1` scans for prohibited imports. Phase B assessment runs with network disabled.

## Destructive scripts

`reset-generated.ps1` and `restore-snapshot.ps1` must:

1. Resolve absolute paths under the repository root
2. Reject the repository root itself
3. Print the exact target
4. Require confirmation unless a documented noninteractive assessment flag is used

## Current mission focus

Mission 1 establishes requirements, ambiguity handling, assumptions, and the publishable PRD. Implementation of finance controls begins after Mission 2 architecture ADRs.
