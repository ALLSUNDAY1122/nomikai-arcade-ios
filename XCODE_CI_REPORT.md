# Xcode CI Report

実行日：2026-07-26

## 対象

- Repository：`ALLSUNDAY1122/nomikai-arcade-ios`
- Branch：`codex/nomikai-arcade-ios-release`
- Commit：`8c3f80f225908c9b28813f2ca02b7e060ff9b33c`
- Workflow：`iOS CI`
- Run：`https://github.com/ALLSUNDAY1122/nomikai-arcade-ios/actions/runs/30201673162`

## 環境

- Runner：GitHub Actions `macos-26`
- macOS：26.4（Build 25E246）
- Xcode：26.5（Build 17F42）
- iOS Simulator SDK：26.5
- Destination：`generic/platform=iOS Simulator`
- Code signing：無効

## 結果

- Project / shared Scheme認識：成功
- Clean：成功
- Debug iOS Simulator Build：成功
- Analyze：成功
- Build error：0件
- 固有warning：1件

warningは`AppIntents.framework`を使用していないためメタデータ抽出を省略したというXcodeの通知だけです。本アプリはApp Intentsを実装しておらず、今回の機能・審査要件には影響しません。

## 未検証

- GUI Simulatorでの起動・操作
- Web Audio、シェイク、長押し、Safe Area
- Development TeamとBundle IDのApple側確認
- 署名付きArchive、Validate、Upload
- TestFlight実機確認
