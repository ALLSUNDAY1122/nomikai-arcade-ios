# Release Method Decision

- アプリ：呑み処アーケード
- 技術：SwiftUI + WKWebView（純正iOS）
- Version / Build：1.0.0 / 1
- Bundle ID：`jp.allsunday1122.nomikaiarcade`
- 対応端末：iPhone専用
- 最低OS：iOS 16.0

## 採用手法

MacinCloud上のXcode 26以降で、`Archive → Validate App → Distribute App → App Store Connect`を使用する。

## 標準手順からの例外理由

Notionの標準はExpo／React Nativeアプリに対するEAS Build + EAS Submitだが、本アプリは純正SwiftUIラッパーでありEASを使用しない。純正iOS向けに明記された例外手順としてXcode Archiveを採用する。

同じVersion 1.0.0の途中で、EASや別のビルド方式へ切り替えない。

## 生成物と証跡

- Xcodeプロジェクト：`NomikaiArcade.xcodeproj`
- Archive：MacinCloudで生成後に記録
- Validate結果：未実施
- Upload結果：未実施
- App Store Connect Build：未作成
