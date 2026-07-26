# Shared toolchain resolution for LedgerShield scripts.
# Prefer `python` when it resolves to 3.12+; otherwise fail with a clear PATH fix.

function Get-LedgerShieldPython {
  $candidates = @()
  $cmd = Get-Command python -ErrorAction SilentlyContinue
  if ($cmd) { $candidates += $cmd.Source }
  $local = Join-Path $env:LOCALAPPDATA 'Programs\Python\Python314\python.exe'
  if (Test-Path -LiteralPath $local) { $candidates += $local }
  $py = Get-Command py -ErrorAction SilentlyContinue
  if ($py) {
    try {
      $viaPy = & py -3 -c "import sys; print(sys.executable)" 2>$null
      if ($viaPy) { $candidates += $viaPy.Trim() }
    } catch {
      # ignore
    }
  }

  foreach ($exe in ($candidates | Select-Object -Unique)) {
    try {
      $versionText = & $exe --version 2>&1 | Out-String
      if ($versionText -match 'Python\s+(\d+)\.(\d+)') {
        $major = [int]$Matches[1]
        $minor = [int]$Matches[2]
        if ($major -gt 3 -or ($major -eq 3 -and $minor -ge 12)) {
          return $exe
        }
      }
    } catch {
      continue
    }
  }
  throw "Python 3.12+ not found. Add python.exe to PATH (workshop standard) or install Python 3.12+."
}

function Get-LedgerShieldRepoRoot {
  param([string]$ScriptRoot)
  return (Resolve-Path (Join-Path $ScriptRoot '..')).Path
}
