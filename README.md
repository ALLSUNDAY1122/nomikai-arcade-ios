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

Xcodeプロジェクトの作成手順は `SETUP.md` を参照してください。
