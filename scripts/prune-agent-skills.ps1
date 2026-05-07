param(
  [string]$SkillsPath = ".agents/skills",
  [string]$EnabledList = ".agents/enabled-skills.txt",
  [switch]$DryRun,
  [switch]$AllowEmpty
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

function Resolve-Abs([string]$p) {
  return (Resolve-Path -LiteralPath $p).Path
}

if (-not (Test-Path -LiteralPath $SkillsPath)) {
  throw "Skills path not found: $SkillsPath"
}
if (-not (Test-Path -LiteralPath $EnabledList)) {
  throw "Enabled list not found: $EnabledList"
}

$skillsAbs = Resolve-Abs $SkillsPath
$listAbs = Resolve-Abs $EnabledList

$enabled = @(
  Get-Content -LiteralPath $EnabledList |
  ForEach-Object { $_.Trim() } |
  Where-Object { $_ -and -not $_.StartsWith("#") } |
  ForEach-Object { $_ -replace '[\\/]+$','' } |
  Select-Object -Unique
)

if (-not $AllowEmpty -and ($enabled.Count -eq 0)) {
  throw "Enabled list is empty. Add at least one skill to '$EnabledList', or pass -AllowEmpty to prune everything."
}

$candidates = Get-ChildItem -LiteralPath $SkillsPath -Directory -Force

$toRemove = @()
foreach ($dir in $candidates) {
  if ($enabled -contains $dir.Name) { continue }
  $toRemove += $dir
}

Write-Host "Skills path: $skillsAbs"
Write-Host "Enabled list: $listAbs"
Write-Host "Enabled skills: $($enabled.Count)"
Write-Host "Folders found: $($candidates.Count)"
Write-Host "Folders to remove: $($toRemove.Count)"

if ($DryRun) {
  $toRemove | ForEach-Object { Write-Host "[DryRun] Remove $($_.FullName)" }
  exit 0
}

foreach ($dir in $toRemove) {
  Remove-Item -LiteralPath $dir.FullName -Recurse -Force
}

Write-Host "Done."
