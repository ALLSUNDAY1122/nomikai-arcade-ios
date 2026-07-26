# Release Method Decision

- アプリ：呑み処アーケード
- 技術：SwiftUI + WKWebView（純正iOS）
- Version / Build：1.0.0 / 1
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
- Upload結果：未実施
- App Store Connect Build：未作成

## 現在の接続ゲート

非公開GitHubリポジトリをCodemagicの既存GitHub Appへ追加するため、GitHubのsudo再認証が必要。認証完了後に`codemagic.yaml`の`ios-native` Workflowを開始する。
