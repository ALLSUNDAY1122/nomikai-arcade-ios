$ErrorActionPreference = 'Stop'

$project = Split-Path -Parent $PSScriptRoot
$errors = [System.Collections.Generic.List[string]]::new()

function Assert-True {
    param(
        [bool]$Condition,
        [string]$Message
    )

    if (-not $Condition) {
        $errors.Add($Message)
    }
}

function Text-FromCodePoints {
    param([int[]]$CodePoints)
    return -join ($CodePoints | ForEach-Object { [char]$_ })
}

$requiredFiles = @(
    'NomikaiArcadeApp.swift',
    'ContentView.swift',
    'nomikai-arcade.html',
    'PrivacyInfo.xcprivacy',
    'Assets.xcassets\AppIcon.appiconset\AppIcon-1024-resubmission.png',
    'NomikaiArcade.xcodeproj\project.pbxproj',
    'NomikaiArcade.xcodeproj\xcshareddata\xcschemes\NomikaiArcade.xcscheme',
    'Fonts\RocknRollOne-Regular.ttf',
    'Fonts\ZenMaruGothic-Medium.ttf',
    'Fonts\ZenMaruGothic-Bold.ttf',
    'Fonts\ZenMaruGothic-Black.ttf',
    'RELEASE_STATUS.md',
    'RELEASE_CHECKLIST.md',
    'APP_STORE_METADATA.md',
    'PRIVACY_POLICY.md',
    'TESTFLIGHT_ACCEPTANCE.md'
)

foreach ($relativePath in $requiredFiles) {
    Assert-True (Test-Path -LiteralPath (Join-Path $project $relativePath)) "Missing: $relativePath"
}

$htmlPath = Join-Path $project 'nomikai-arcade.html'
$html = [System.IO.File]::ReadAllText($htmlPath, [System.Text.Encoding]::UTF8)
$expectedTitle = Text-FromCodePoints @(0x30EA, 0x30EC, 0x30FC, 0x30A2, 0x30FC, 0x30B1, 0x30FC, 0x30C9)
Assert-True ($html -match "<title>$([regex]::Escape($expectedTitle))</title>") 'Unexpected HTML title'
Assert-True (([regex]::Matches($html, 'GAMES\.[A-Za-z0-9_]+\s*=')).Count -eq 19) 'Expected exactly 19 game definitions'
Assert-True ($html -match "let ANALYTICS_URL = '';") 'Analytics URL must remain empty'
Assert-True ($html -notmatch 'fonts\.googleapis\.com') 'Remote Google Fonts reference remains'
Assert-True ($html -notmatch '<(?:script|link|img)[^>]+(?:src|href)=["'']https?://') 'Active remote subresource remains'
$forbiddenTerms = @(
    (Text-FromCodePoints @(0x98F2, 0x9152)),
    (Text-FromCodePoints @(0x98F2, 0x3080)),
    (Text-FromCodePoints @(0x98F2, 0x307F)),
    (Text-FromCodePoints @(0x4E00, 0x53E3)),
    (Text-FromCodePoints @(0x4E7E, 0x676F)),
    (Text-FromCodePoints @(0x304A, 0x732A, 0x53E3)),
    (Text-FromCodePoints @(0x91D1, 0x676F)),
    (Text-FromCodePoints @(0x307B, 0x308D, 0x9154, 0x3044)),
    (Text-FromCodePoints @(0x30D3, 0x30FC, 0x30EB)),
    (Text-FromCodePoints @(0x65E5, 0x672C, 0x9152)),
    (Text-FromCodePoints @(0x5C45, 0x9152, 0x5C4B)),
    (Text-FromCodePoints @(0x5451, 0x307F, 0x51E6))
)
$forbiddenFound = @($forbiddenTerms | Where-Object { $html.Contains($_) })
$relayCup = Text-FromCodePoints @(0x30EA, 0x30EC, 0x30FC, 0x30AB, 0x30C3, 0x30D7)
Assert-True ($forbiddenFound.Count -eq 0) 'Alcohol or drinking language remains in the app UI'
Assert-True ($html.Contains($relayCup)) 'Relay Cup feature is missing'

$plistPath = Join-Path $project 'PrivacyInfo.xcprivacy'
try {
    [xml](Get-Content -Raw -LiteralPath $plistPath) | Out-Null
} catch {
    $errors.Add("PrivacyInfo.xcprivacy is not valid XML: $($_.Exception.Message)")
}

$iconPath = Join-Path $project 'Assets.xcassets\AppIcon.appiconset\AppIcon-1024-resubmission.png'
if (Test-Path -LiteralPath $iconPath) {
    Add-Type -AssemblyName System.Drawing
    $icon = [System.Drawing.Image]::FromFile($iconPath)
    try {
        Assert-True ($icon.Width -eq 1024 -and $icon.Height -eq 1024) 'App icon must be 1024x1024'
        Assert-True (($icon.PixelFormat.ToString()) -notmatch 'Alpha') 'App icon must not contain transparency'
    } finally {
        $icon.Dispose()
    }
}

$pbxprojPath = Join-Path $project 'NomikaiArcade.xcodeproj\project.pbxproj'
if (Test-Path -LiteralPath $pbxprojPath) {
    $pbxproj = [System.IO.File]::ReadAllText($pbxprojPath, [System.Text.Encoding]::UTF8)
    Assert-True ($pbxproj -match 'PRODUCT_BUNDLE_IDENTIFIER = jp\.allsunday1122\.nomikaiarcade;') 'Bundle ID mismatch'
    Assert-True ($pbxproj -match 'MARKETING_VERSION = 1\.0\.0;') 'Version mismatch'
    Assert-True ($pbxproj -match 'CURRENT_PROJECT_VERSION = 2;') 'Build number mismatch'
    Assert-True ($pbxproj.Contains("INFOPLIST_KEY_CFBundleDisplayName = `"$expectedTitle`";")) 'Display name mismatch'
    Assert-True ($pbxproj -match 'TARGETED_DEVICE_FAMILY = 1;') 'Target must be iPhone-only'
}

if ($errors.Count -gt 0) {
    Write-Host "VALIDATION FAILED ($($errors.Count))" -ForegroundColor Red
    $errors | ForEach-Object { Write-Host "- $_" -ForegroundColor Red }
    exit 1
}

Write-Host 'VALIDATION PASSED' -ForegroundColor Green
Write-Host 'Static release checks completed. Xcode build and device tests remain required.'
