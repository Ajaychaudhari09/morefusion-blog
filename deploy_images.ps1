Set-StrictMode -Version Latest
$ErrorActionPreference = "Continue"

$brainPath = "C:\Users\AJAY CHAUDHARI\.gemini\antigravity\brain\4d537010-9776-447f-b6e6-6f1890a21dfc"
$publicPath = "C:\Users\AJAY CHAUDHARI\OneDrive\Downloads\most\morefusion-blog\public\blog"

if (!(Test-Path $publicPath)) {
    New-Item -ItemType Directory -Force -Path $publicPath | Out-Null
    Write-Host "[+] Created directory: $publicPath"
}

# Mapping: source file name in brain dir -> target name in public/blog/
$imageMap = @{
    "india_semiconductor_manufacturing_2026_1778513351373.png" = "india_semiconductor_manufacturing_2026.png"
    "agnikul_cosmos_rocket_launch_2026_1778513367636.png"      = "agnikul_cosmos_rocket_launch_2026.png"
    "india_ai_data_center_future_2026_1778513385091.png"       = "india_ai_data_center_future_2026.png"
    "india_digital_public_infrastructure_global_south_1778513405146.png" = "india_digital_public_infrastructure_global_south.png"
    "india_renewable_energy_2026_1778513426024.png"            = "india-renewable-energy-2026.png"
    "india_ev_boom_2026_1778513443379.png"                     = "india-ev-boom-2026.png"
}

$copied = 0
$missing = 0

foreach ($oldName in $imageMap.Keys) {
    $source = Join-Path $brainPath $oldName
    $destName = $imageMap[$oldName]
    $dest = Join-Path $publicPath $destName
    if (Test-Path $source) {
        Copy-Item -Path $source -Destination $dest -Force
        Write-Host "[OK] Deployed: $destName"
        $copied++
    } else {
        Write-Host "[!] Missing Source: $oldName"
        $missing++
    }
}

Write-Host ""
Write-Host "[DONE] Deployed: $copied images. Missing: $missing."
Write-Host "Images available at: $publicPath"
