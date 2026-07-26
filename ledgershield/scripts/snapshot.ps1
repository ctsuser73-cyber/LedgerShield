#Requires -Version 5.1
<#
.SYNOPSIS
  Create a snapshot manifest for change control without Git.
#>
param(
  [Parameter(Mandatory = $true)]
  [string]$ChangeId,

  [Parameter(Mandatory = $true)]
  [string]$Description,

  [string]$RequirementsAffected = 'FR-16,FR-17,NFR-11,Gate-1',

  [string]$ValidationPlan = '.\scripts\build.ps1; .\scripts\test.ps1; .\scripts\check.ps1'
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

. (Join-Path $PSScriptRoot 'lib\Resolve-Toolchain.ps1')

if ($ChangeId -notmatch '^CR-\d{3,}$') {
  throw "ChangeId must look like CR-001. Received: $ChangeId"
}

$repoRoot = Get-LedgerShieldRepoRoot -ScriptRoot $PSScriptRoot
$snapshotsRoot = Join-Path $repoRoot 'change-control\snapshots'
$manifestsRoot = Join-Path $repoRoot 'change-control\manifests'
New-Item -ItemType Directory -Force -Path $snapshotsRoot | Out-Null
New-Item -ItemType Directory -Force -Path $manifestsRoot | Out-Null

$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$snapshotName = "$ChangeId-$stamp"
$snapshotDir = Join-Path $snapshotsRoot $snapshotName
New-Item -ItemType Directory -Force -Path $snapshotDir | Out-Null

$excludeRegex = @(
  '\\build\\',
  '\\change-control\\snapshots\\',
  '\\synthetic-data\\generated\\large\\',
  '\\test-package\\node_modules\\',
  '\\test-package\\reports\\',
  '\\__pycache__\\',
  '\\.git\\',
  '\.zip$',
  '\.pyc$'
) -join '|'

$files = Get-ChildItem -LiteralPath $repoRoot -Recurse -File -Force |
  Where-Object { $_.FullName -notmatch $excludeRegex } |
  Sort-Object FullName

$entries = foreach ($file in $files) {
  $relative = $file.FullName.Substring($repoRoot.Length + 1).Replace('\', '/')
  $hash = (Get-FileHash -LiteralPath $file.FullName -Algorithm SHA256).Hash.ToLowerInvariant()
  [pscustomobject]@{
    path = $relative
    size = $file.Length
    sha256 = $hash
  }
}

$manifest = [ordered]@{
  changeId = $ChangeId
  description = $Description
  createdUtc = (Get-Date).ToUniversalTime().ToString('o')
  repositoryRootName = Split-Path $repoRoot -Leaf
  requirementsAffected = $RequirementsAffected
  expectedFileScope = 'Mission 1 documentation, repo scaffold, automation, precedence helpers'
  validationPlan = $ValidationPlan
  fileCount = $entries.Count
  files = @($entries)
}

$manifestPath = Join-Path $manifestsRoot "$snapshotName.json"
$manifestJson = $manifest | ConvertTo-Json -Depth 6
Set-Content -LiteralPath $manifestPath -Value $manifestJson -Encoding utf8

# Copy manifest into snapshot folder for locality
Copy-Item -LiteralPath $manifestPath -Destination (Join-Path $snapshotDir 'MANIFEST.json')

Write-Host "snapshot: wrote $manifestPath"
Write-Host "snapshot: files=$($entries.Count) changeId=$ChangeId"
exit 0
