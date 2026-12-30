<#
  Runs the Wala Kelma Maestro suite and keeps a dated report.

  .\scripts\run.ps1                              # everything except payment/destructive/new-account/long
  .\scripts\run.ps1 -Tags smoke                  # smoke only
  .\scripts\run.ps1 -Tags "gameplay,hints"       # by area
  .\scripts\run.ps1 -Tags long -IncludeExcluded  # long flows on purpose
  .\scripts\run.ps1 -Flow flows/04-store/buy_package_success.yaml
#>
param(
  [string]$Tags = "",
  [string]$Flow = "",
  [switch]$IncludeExcluded
)
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

$devices = (& adb devices) | Select-Object -Skip 1 | Where-Object { $_ -match "\tdevice$" }
if (-not $devices) { Write-Error "No Android device in 'adb devices'. Connect the phone (USB debugging on) and retry." }

$stamp = Get-Date -Format "yyyy-MM-dd-HHmmss"
$out = Join-Path $root "reports\$stamp"
New-Item -ItemType Directory -Force -Path $out | Out-Null

$args = @("test", "--format", "junit", "--output", "$out\report.xml", "--test-output-dir", "$out")
if ($Tags) { $args += @("--include-tags", $Tags) }
if ($IncludeExcluded) { $args += @("--exclude-tags", "none") }
if ($Flow) { $args += $Flow } else { $args += "." }

Write-Host "maestro $($args -join ' ')"
& maestro @args
$code = $LASTEXITCODE
Write-Host "Report: $out\report.xml  (screenshots and logs in the same folder)"
exit $code
