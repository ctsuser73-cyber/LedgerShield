#Requires -Version 5.1
<#
.SYNOPSIS
  Reset generated synthetic data under approved directories only.
#>
param(
  [switch]$Confirm,
  [switch]$NonInteractiveAssessment
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

. (Join-Path $PSScriptRoot 'lib\Resolve-Toolchain.ps1')
$repoRoot = Get-LedgerShieldRepoRoot -ScriptRoot $PSScriptRoot
$target = Join-Path $repoRoot 'synthetic-data\generated'

$resolvedTarget = [System.IO.Path]::GetFullPath($target)
$resolvedRoot = [System.IO.Path]::GetFullPath($repoRoot)
if ($resolvedTarget -eq $resolvedRoot) {
  throw 'Refusing to reset repository root.'
}
if (-not $resolvedTarget.StartsWith($resolvedRoot, [System.StringComparison]::OrdinalIgnoreCase)) {
  throw "Target escapes repository root: $resolvedTarget"
}

Write-Host "reset-generated target: $resolvedTarget"
if (-not $Confirm -and -not $NonInteractiveAssessment) {
  throw 'Refusing to delete without -Confirm (or -NonInteractiveAssessment for sealed runs).'
}

if (Test-Path -LiteralPath $resolvedTarget) {
  Get-ChildItem -LiteralPath $resolvedTarget -Force | Remove-Item -Recurse -Force
}
New-Item -ItemType Directory -Force -Path $resolvedTarget | Out-Null
Write-Host 'reset-generated: ok'
exit 0
