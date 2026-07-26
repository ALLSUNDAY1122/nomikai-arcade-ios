# 呑み処アーケード iOS Wrapper

単一HTML版「呑み処アーケード」を、SwiftUIと`WKWebView`で表示するiPhone向けラッパーです。

## ファイル

- `NomikaiArcadeApp.swift`: アプリ起動点と縦画面固定
- `ContentView.swift`: `WKWebView`、永続ストレージ、外部リンク処理
- `nomikai-arcade.html`: 19ゲームを収録した本体
- `PrivacyInfo.xcprivacy`: 現在の実装に対応するプライバシーマニフェスト
- `Assets.xcassets`: 1024px App Storeアイコン
- `Fonts`: オフライン表示用フォントとOFLライセンス
- `SETUP.md`: Xcode、署名、TestFlightまでの手順
- `XCODE_CI_REPORT.md`: macOS 26 / Xcode 26.5でのBuild・Analyze結果

Xcodeプロジェクトの作成手順は `SETUP.md` を参照してください。

## リリース候補

- Repository: `https://github.com/ALLSUNDAY1122/nomikai-arcade-ios`
- Branch: `codex/nomikai-arcade-ios-release`
- Tag: `v1.0.0-rc1`
- Implementation baseline: `96c1e68e0f1092df993303ba1fb04cb7ddb0b820`
- Xcode CI: `https://github.com/ALLSUNDAY1122/nomikai-arcade-ios/actions/runs/30201673162`
