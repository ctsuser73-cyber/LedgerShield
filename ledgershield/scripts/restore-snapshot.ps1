#Requires -Version 7
<#
.SYNOPSIS
  Restore files from a snapshot manifest (destructive; confined to repo).
#>
param(
  [Parameter(Mandatory = $true)]
  [string]$SnapshotName,

  [switch]$Confirm
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
Write-Host 'restore-snapshot.ps1: Mission 3 hardening pending. Refusing until confirmed design.'
Write-Host "Requested snapshot: $SnapshotName confirm=$Confirm"
exit 2
