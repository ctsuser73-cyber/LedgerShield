#Requires -Version 5.1
<#
.SYNOPSIS
  Formal offline test gate: Python unittest, Node tests, contract and determinism verifies.
#>
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

. (Join-Path $PSScriptRoot 'lib\Resolve-Toolchain.ps1')
$repoRoot = Get-LedgerShieldRepoRoot -ScriptRoot $PSScriptRoot
$python = Get-LedgerShieldPython
$env:PYTHONPATH = Join-Path $repoRoot 'python\src'
$env:PYTHONUTF8 = '1'
$env:PYTHONDONTWRITEBYTECODE = '1'

Write-Host "test: using $python"
Write-Host 'test: python unittest'
& $python -m unittest discover -s (Join-Path $repoRoot 'python\test') -p 'test_*.py'
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

$nodeTests = @(
  Get-ChildItem -LiteralPath (Join-Path $repoRoot 'javascript\test') -Filter '*.test.js' -File |
    Sort-Object FullName |
    ForEach-Object FullName
)
if ($nodeTests.Count -eq 0) { throw 'No Node test files found.' }

Write-Host "test: node --test ($($nodeTests.Count) files)"
node --test @nodeTests
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host 'test: verify-contract'
node (Join-Path $repoRoot 'javascript\src\cli.js') verify-contract
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host 'test: verify-determinism'
node (Join-Path $repoRoot 'javascript\src\cli.js') verify-determinism
exit $LASTEXITCODE
