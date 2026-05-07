param(
  [string]$Path = ".agents/skills",
  [switch]$Full,
  [switch]$Reduced,
  [string]$Category = "",
  [string]$Risk = "",
  [switch]$GlobalCodex,
  [switch]$GlobalAntigravity
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

function Assert-Command([string]$Name) {
  if (-not (Get-Command $Name -ErrorAction SilentlyContinue)) {
    throw "Missing required command '$Name'. Install Node.js (includes npm/npx) and try again."
  }
}

function Invoke-AntigravityGitFallback([string]$TargetPath) {
  Assert-Command "git"

  $repoUrl = "https://github.com/sickn33/antigravity-awesome-skills.git"
  $tempRoot = Join-Path ([System.IO.Path]::GetTempPath()) ("antigravity-awesome-skills-" + [System.Guid]::NewGuid().ToString("N"))

  try {
    Write-Host "Trying git fallback from $repoUrl ..."
    & git clone --depth 1 --filter=blob:none --sparse $repoUrl $tempRoot
    if ($LASTEXITCODE -ne 0) {
      throw "git clone failed with exit code $LASTEXITCODE"
    }

    & git -C $tempRoot sparse-checkout set skills
    if ($LASTEXITCODE -ne 0) {
      throw "git sparse-checkout failed with exit code $LASTEXITCODE"
    }

    $sourceSkills = Join-Path $tempRoot "skills"
    if (-not (Test-Path -LiteralPath $sourceSkills)) {
      throw "Cloned repository did not contain a skills directory."
    }

    $skillItems = Get-ChildItem -LiteralPath $sourceSkills -Force
    if ($skillItems.Count -eq 0) {
      throw "Cloned repository skills directory was empty."
    }

    foreach ($item in $skillItems) {
      Copy-Item -LiteralPath $item.FullName -Destination $TargetPath -Recurse -Force
    }
  }
  finally {
    if (Test-Path -LiteralPath $tempRoot) {
      Remove-Item -LiteralPath $tempRoot -Recurse -Force
    }
  }
}

function Invoke-AntigravityInstaller([string]$TargetPath, [string[]]$InstallerArgs, [switch]$AllowGitFallback) {
  $packageAttempt = @("-y", "--package", "antigravity-awesome-skills", "antigravity-awesome-skills") + $InstallerArgs
  $githubAttempt = @("-y", "github:sickn33/antigravity-awesome-skills") + $InstallerArgs

  Write-Host "Trying npm package installer..."
  & npx @packageAttempt
  if ($LASTEXITCODE -eq 0) {
    return
  }

  Write-Warning "npm package installer failed with exit code $LASTEXITCODE. Trying GitHub fallback..."
  & npx @githubAttempt
  if ($LASTEXITCODE -eq 0) {
    return
  }

  if ($AllowGitFallback) {
    Write-Warning "GitHub npx fallback failed with exit code $LASTEXITCODE. Trying shallow git install..."
    Invoke-AntigravityGitFallback $TargetPath
    return
  }

  throw "Antigravity Awesome Skills install failed from both npm and GitHub sources."
}

Assert-Command "npx"

New-Item -ItemType Directory -Force -Path $Path | Out-Null
$targetPath = (Resolve-Path -LiteralPath $Path).Path

if ($Full -and $Reduced) {
  throw "Choose only one: -Full or -Reduced."
}

if (-not $Full -and -not $Reduced -and ($Category -or $Risk)) {
  # Explicit filters were passed; proceed without presets.
} elseif (-not $Full -and -not $Reduced) {
  # Default: install everything (1,441+ skills) then you can prune later.
  $Full = $true
}

if ($Reduced) {
  if (-not $Category) { $Category = "development,frontend,testing,security,performance,uiux" }
  if (-not $Risk) { $Risk = "safe,none" }
}

Write-Host "Installing Antigravity Awesome Skills into '$Path'..."
if ($Full) {
  Invoke-AntigravityInstaller -TargetPath $targetPath -InstallerArgs @("--path", $targetPath) -AllowGitFallback
} else {
  $argsList = @("--path", $targetPath)
  if ($Category) { $argsList += @("--category", $Category) }
  if ($Risk) { $argsList += @("--risk", $Risk) }
  Invoke-AntigravityInstaller -TargetPath $targetPath -InstallerArgs $argsList
}

if ($GlobalCodex) {
  Write-Host "Installing Antigravity Awesome Skills into Codex CLI global skills directory..."
  Invoke-AntigravityInstaller -TargetPath $Path -InstallerArgs @("--codex")
}

if ($GlobalAntigravity) {
  Write-Host "Installing Antigravity Awesome Skills into Antigravity global skills directory..."
  Invoke-AntigravityInstaller -TargetPath $Path -InstallerArgs @("--antigravity")
}

Write-Host "Done."
