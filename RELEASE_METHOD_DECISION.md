# Release Method Decision

- アプリ：リレーアーケード
- 技術：SwiftUI + WKWebView（純正iOS）
- Version / Build：1.0.0 / 2
- Bundle ID：`jp.allsunday1122.nomikaiarcade`
- 対応端末：iPhone専用
- 最低OS：iOS 16.0

## 採用手法

CodemagicのmacOS / Xcode環境で署名付きIPAを生成し、App Store Connect連携から内部TestFlightへ自動送信する。

## 標準手順からの例外理由

Notionの標準はExpo／React Nativeアプリに対するEAS Build + EAS Submitだが、本アプリは純正SwiftUIラッパーでありEASを使用しない。純正iOS向けのクラウド署名経路として、仕訳スワイプでTestFlight到達実績があるCodemagicを採用する。

電卓アプリと仕訳スワイプの実績に合わせ、Macレンタル環境は使用しない。同じVersion 1.0.0の途中で、EASや別のビルド方式へ切り替えない。

## 生成物と証跡

- Xcodeプロジェクト：`NomikaiArcade.xcodeproj`
- Codemagic設定：`codemagic.yaml`
- App Store Connect ID：`6794847479`
- App Store配布プロファイル：`Nomikai Arcade App Store`（有効期限：2027-07-26）
- 署名付きIPA：Codemagicで生成後に記録
- Build 1 Upload結果：成功
- Build 1 App Review結果：Guideline 4.3(b)で却下
- Build 2：一般向け再設計版として再アップロード予定

## Build 2の経路

既存のCodemagic GitHub連携、App Store Connect API連携、配布プロファイルを再利用し、`codex/party-arcade-resubmission`の`ios-native` WorkflowからBuild 2を作成する。
