#Requires -Version 5.1
<#
.SYNOPSIS
  Repository hygiene and Mission 1 evidence checks (offline).
#>
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

. (Join-Path $PSScriptRoot 'lib\Resolve-Toolchain.ps1')
$repoRoot = Get-LedgerShieldRepoRoot -ScriptRoot $PSScriptRoot
$failures = [System.Collections.Generic.List[string]]::new()

function Add-Failure([string]$Message) {
  $failures.Add($Message) | Out-Null
  Write-Host "FAIL: $Message" -ForegroundColor Red
}

function Assert-Exists([string]$RelativePath, [string]$Kind = 'Leaf') {
  $full = Join-Path $repoRoot $RelativePath
  if ($Kind -eq 'Leaf') {
    if (-not (Test-Path -LiteralPath $full -PathType Leaf)) {
      Add-Failure "Missing file: $RelativePath"
    }
  } else {
    if (-not (Test-Path -LiteralPath $full -PathType Container)) {
      Add-Failure "Missing directory: $RelativePath"
    }
  }
}

Write-Host 'check: required Mission 1 artifacts'
@(
  'docs\PRD.md',
  'docs\REQUIREMENTS.md',
  'docs\TRACEABILITY.md',
  'participant-evidence\01-ambiguity-register.md',
  'participant-evidence\01-assumptions.md',
  'change-control\CHANGE-JOURNAL.md',
  'README.md',
  'CAPSTONE-RUNBOOK.md',
  '.cursorignore',
  'scripts\build.ps1',
  'scripts\test.ps1',
  'scripts\check.ps1',
  'scripts\snapshot.ps1',
  '.cursor\rules\engineering.mdc',
  '.cursor\rules\finance-controls.mdc',
  '.cursor\rules\security.mdc',
  '.cursor\rules\data-governance.mdc',
  '.cursor\rules\testing.mdc'
) | ForEach-Object { Assert-Exists $_ 'Leaf' }

Write-Host 'check: prohibited dependency footprints'
# test-package/ is an allowed QA harness (Playwright). Offline assessed code stays outside it.
$prohibitedNames = @(
  'package.json', 'package-lock.json', 'yarn.lock', 'pnpm-lock.yaml',
  'requirements.txt', 'pyproject.toml', 'Pipfile', 'Pipfile.lock',
  'pom.xml', 'build.gradle', 'build.gradle.kts', 'settings.gradle'
)
Get-ChildItem -LiteralPath $repoRoot -Recurse -File -Force |
  Where-Object {
    $_.FullName -notmatch '\\change-control\\snapshots\\' -and
    $_.FullName -notmatch '\\build\\' -and
    $_.FullName -notmatch '\\test-package\\'
  } |
  ForEach-Object {
    if ($prohibitedNames -contains $_.Name) {
      Add-Failure "Prohibited dependency manifest present: $($_.FullName.Substring($repoRoot.Length + 1))"
    }
    if ($_.FullName -match '\\node_modules\\' -or $_.FullName -match '\\\.venv\\' -or $_.FullName -match '\\venv\\') {
      Add-Failure "Prohibited environment path present: $($_.FullName.Substring($repoRoot.Length + 1))"
    }
  }

Write-Host 'check: test-package present'
Assert-Exists 'test-package\package.json' 'Leaf'
Assert-Exists 'test-package\playwright.config.js' 'Leaf'
Assert-Exists 'test-package\harness\server.js' 'Leaf'

Write-Host 'check: prohibited networking imports'
$pyPatterns = @(
  '^\s*import\s+socket\b',
  '^\s*import\s+urllib\b',
  '^\s*import\s+http\.client\b',
  '^\s*import\s+ftplib\b',
  '^\s*import\s+smtplib\b',
  '^\s*from\s+socket\b',
  '^\s*from\s+urllib\b',
  '^\s*from\s+http\.client\b',
  '^\s*from\s+ftplib\b',
  '^\s*from\s+smtplib\b'
)
Get-ChildItem -LiteralPath (Join-Path $repoRoot 'python\src') -Filter '*.py' -Recurse -File |
  ForEach-Object {
    $lines = Get-Content -LiteralPath $_.FullName
    foreach ($line in $lines) {
      foreach ($pattern in $pyPatterns) {
        if ($line -match $pattern) {
          Add-Failure "Prohibited Python import in $($_.FullName.Substring($repoRoot.Length + 1)): $line"
        }
      }
    }
  }

$nodePatterns = @(
  "require\(['\""]https?['\""]\)",
  "require\(['\""]net['\""]\)",
  "require\(['\""]tls['\""]\)",
  "require\(['\""]dgram['\""]\)",
  "require\(['\""]dns['\""]\)",
  '\bfetch\s*\('
)
Get-ChildItem -LiteralPath (Join-Path $repoRoot 'javascript\src') -Filter '*.js' -Recurse -File |
  ForEach-Object {
    $content = Get-Content -LiteralPath $_.FullName -Raw
    foreach ($pattern in $nodePatterns) {
      if ($content -match $pattern) {
        Add-Failure "Prohibited Node networking usage in $($_.FullName.Substring($repoRoot.Length + 1)) matching $pattern"
      }
    }
  }

Write-Host 'check: PRD publish markers'
$prd = Get-Content -LiteralPath (Join-Path $repoRoot 'docs\PRD.md') -Raw
foreach ($marker in @('Executive summary', 'Publishing notes', 'Quality bar', 'Synthetic')) {
  if ($prd -notmatch [regex]::Escape($marker)) {
    Add-Failure "PRD missing marker: $marker"
  }
}

if ($failures.Count -gt 0) {
  Write-Host "check: FAILED with $($failures.Count) issue(s)" -ForegroundColor Red
  exit 1
}

Write-Host 'check: ok'
exit 0
