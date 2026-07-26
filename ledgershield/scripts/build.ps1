#Requires -Version 5.1
<#
.SYNOPSIS
  Offline syntax validation for LedgerShield (no package installs).
#>
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

. (Join-Path $PSScriptRoot 'lib\Resolve-Toolchain.ps1')
$repoRoot = Get-LedgerShieldRepoRoot -ScriptRoot $PSScriptRoot
$python = Get-LedgerShieldPython
$buildDir = Join-Path $repoRoot 'build'
$pycache = Join-Path $buildDir 'pycache'

New-Item -ItemType Directory -Force -Path $buildDir | Out-Null
New-Item -ItemType Directory -Force -Path $pycache | Out-Null

$env:PYTHONPYCACHEPREFIX = $pycache
$env:PYTHONUTF8 = '1'
$env:PYTHONDONTWRITEBYTECODE = '1'

Write-Host "build: using $python"
Write-Host "build: compileall python/src python/test"
& $python -m compileall -q (Join-Path $repoRoot 'python\src') (Join-Path $repoRoot 'python\test')
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

$jsRoots = @(
  (Join-Path $repoRoot 'javascript\src'),
  (Join-Path $repoRoot 'javascript\test')
)
$jsFiles = @(
  foreach ($root in $jsRoots) {
    Get-ChildItem -LiteralPath $root -Filter '*.js' -File -Recurse | Sort-Object FullName
  }
)
if ($jsFiles.Count -eq 0) { throw 'No JavaScript files found to check.' }

Write-Host "build: node --check ($($jsFiles.Count) files)"
foreach ($file in $jsFiles) {
  node --check $file.FullName
  if ($LASTEXITCODE -ne 0) {
    Write-Error "node --check failed: $($file.FullName)"
    exit $LASTEXITCODE
  }
}

Write-Host 'build: ok'
exit 0
