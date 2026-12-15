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

$requiredFiles = @(
    'NomikaiArcadeApp.swift',
    'ContentView.swift',
    'nomikai-arcade.html',
    'PrivacyInfo.xcprivacy',
    'Assets.xcassets\AppIcon.appiconset\AppIcon-1024.png',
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
$expectedTitle = -join (0x5451, 0x307F, 0x51E6, 0x30A2, 0x30FC, 0x30B1, 0x30FC, 0x30C9 | ForEach-Object { [char]$_ })
Assert-True ($html -match "<title>$([regex]::Escape($expectedTitle))</title>") 'Unexpected HTML title'
Assert-True (([regex]::Matches($html, 'GAMES\.[A-Za-z0-9_]+\s*=')).Count -eq 19) 'Expected exactly 19 game definitions'
Assert-True ($html -match "let ANALYTICS_URL = '';") 'Analytics URL must remain empty'
Assert-True ($html -notmatch 'fonts\.googleapis\.com') 'Remote Google Fonts reference remains'
Assert-True ($html -notmatch '<(?:script|link|img)[^>]+(?:src|href)=["'']https?://') 'Active remote subresource remains'
Assert-True ($html.Contains('ホンネ or パス')) 'Honesty or Pass game title missing'
Assert-True ($html.Contains('ミステリーカップ')) 'Mystery Cups game title missing'
Assert-True ($html -notmatch '〆にどうぞ|〆の一品|GAMES[.]shime|sessionGames|lastClosingResult') 'Removed Closing Dish must be absent'
Assert-True ($html -notmatch '一口飲|飲ませ|逃げて飲む|笑ったら両方飲む') 'Drinking penalty wording remains'
Assert-True ((Get-Content -Raw -LiteralPath (Join-Path $project 'APP_STORE_METADATA.md')) -match '広告：なし') 'App Store metadata must match ad-free runtime'

$plistPath = Join-Path $project 'PrivacyInfo.xcprivacy'
try {
    [xml](Get-Content -Raw -LiteralPath $plistPath) | Out-Null
} catch {
    $errors.Add("PrivacyInfo.xcprivacy is not valid XML: $($_.Exception.Message)")
}

$iconPath = Join-Path $project 'Assets.xcassets\AppIcon.appiconset\AppIcon-1024.png'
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
    $pbxproj = Get-Content -Raw -LiteralPath $pbxprojPath
    Assert-True ($pbxproj -match 'PRODUCT_BUNDLE_IDENTIFIER = jp\.allsunday1122\.nomikaiarcade;') 'Bundle ID mismatch'
    Assert-True (([regex]::Matches($pbxproj, 'MARKETING_VERSION = 1\.0\.1;')).Count -eq 2) 'Version mismatch'
    Assert-True (([regex]::Matches($pbxproj, 'CURRENT_PROJECT_VERSION = 14;')).Count -eq 2) 'Build number mismatch'
    Assert-True ($pbxproj -match 'TARGETED_DEVICE_FAMILY = 1;') 'Target must be iPhone-only'
}

if ($errors.Count -gt 0) {
    Write-Host "VALIDATION FAILED ($($errors.Count))" -ForegroundColor Red
    $errors | ForEach-Object { Write-Host "- $_" -ForegroundColor Red }
    exit 1
}

Write-Host 'VALIDATION PASSED' -ForegroundColor Green
Write-Host 'Static release checks completed. Xcode build and device tests remain required.'
