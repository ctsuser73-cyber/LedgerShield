# Mission 1 — Validation Evidence

**Change request:** CR-001  
**Executed:** 2026-07-26 (local)  
**Repository:** `ledgershield/`

## Toolchain observed

| Tool | Result |
|---|---|
| Python | 3.14.6 via `Resolve-Toolchain.ps1` (PATH `python` shim missing; local install used) |
| Node.js | v24.18.0 |
| PowerShell | Windows PowerShell 5.1 (PowerShell 7 not installed) |

## Gate results

| Gate | Command | Result |
|---|---|---|
| Build | `.\scripts\build.ps1` | PASS |
| Test | `.\scripts\test.ps1` | PASS — 17 Python tests, 5 Node tests, verify-contract, verify-determinism |
| Check | `.\scripts\check.ps1` | PASS |
| Snapshot | `.\scripts\snapshot.ps1 -ChangeId CR-001 ...` | PASS — 53 files manifested |

## Determinism digest (Mission 1 stub)

```text
verify-determinism: ok digest=11263b06944514c8ad19a9aeeef14ad520cacad335da9de83cfab3d86ba96aa2
```

## Residual risks before Mission 2

1. Participant archive / rulebook not yet loaded — assumptions A-01…A-10 remain active.
2. Put `python.exe` on PATH for formal assessment alignment with workshop wording.
3. Install PowerShell 7 when available; scripts currently support 5.1+.
4. Finance control algorithms intentionally not implemented yet.

## Publishable PRD location

`docs/PRD.md` (version 1.0.0)
