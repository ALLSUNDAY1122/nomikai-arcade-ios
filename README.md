# 呑み処アーケード iOS

SwiftUI + WKWebViewにローカルHTMLを同梱した、2〜4人向けの20ゲーム版iPhoneアプリです。

## App Store

- App Store Connect ID：`6794847479`
- Bundle ID：`jp.allsunday1122.nomikaiarcade`
- Version：1.0.0
- 最終配布証跡：Build 10（Codemagic署名IPA生成・Publishing成功）
- 最新審査対応：Build 11候補（2026-10-31、審査提出未実施）
- 基準ブランチ：`codex/nomikai-arcade-ios-release`
- 審査対応ブランチ：`codex/nomikai-review-compliance-20261031`
- レビュー用PR：https://github.com/ALLSUNDAY1122/nomikai-arcade-ios/pull/3

## 内容

- `nomikai-arcade.html`：20ゲームの本体（飲酒ペナルティをゲーム内ポイントへ変更、20番目の「〆にどうぞ」を追加）
- `NomikaiArcadeApp.swift` / `ContentView.swift`：iOSラッパー
- `Assets.xcassets` / `Fonts`：オフライン用アセット
- `PrivacyInfo.xcprivacy`：アプリプライバシーマニフェスト
- `codemagic.yaml`：署名ビルドとTestFlight配布、**App Store本番審査提出は未有効化**
- `Scripts/validate_release.ps1`：Windows静的チェック
- `RELEASE_STATUS.md`：現状
- `RELEASE_CHECKLIST.md`：未完了ゲート

既存のCodemagic/App Store Connect連携は利用する。新しいAPIキーの発行を前提としない。
