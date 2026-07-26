# Release Status

更新日：2026-07-26

## 固定情報

- アプリ名：呑み処アーケード
- 技術：SwiftUI + WKWebView
- Version：1.0.0
- Build：1
- Bundle ID：`jp.allsunday1122.nomikaiarcade`
- 対応：iPhone専用・縦画面
- Minimum Deployment：iOS 16.0
- 配布方法：Xcode Archive / App Store Connect

## 現在地

**Xcode 26.5合格・申請URL公開済み／App Store Connectログイン待ち**

## 完了

- 19ゲーム版HTMLをリリース候補として固定
- SwiftUI / WKWebViewラッパー作成
- 永続型`WKWebsiteDataStore`と固定ファイルパスによる`localStorage`対応
- Xcodeプロジェクトと共有Schemeを作成
- 1024px App Storeアイコンを作成
- Privacy Manifestを作成
- Google Fontsをローカル同梱し、通常動作時の外部通信を削除
- App Store掲載文案、プライバシー方針、審査メモを作成
- TestFlight受入チェックリストを作成
- Windows静的検証スクリプトを作成
- 430 × 932のブラウザQAを実施（主要4ゲーム遷移、4択、localStorage再読込、Consoleエラー0件）
- App Storeスクリーンショット候補5枚を取得
- 非公開GitHubリポジトリ`ALLSUNDAY1122/nomikai-arcade-ios`を作成
- リリースブランチ`codex/nomikai-arcade-ios-release`をpush
- 実装基準コミット`96c1e68e0f1092df993303ba1fb04cb7ddb0b820`を固定
- MacinCloud取得用タグ`v1.0.0-rc1`を採用
- GitHub Actions `macos-26`でXcode 26.5 / iOS Simulator SDK 26.5を確認
- `xcodebuild -list`、Simulator向けClean Build、Analyzeに合格
- Build error 0件。App Intents未使用を示す無害なwarning 1件のみ
- サポート／プライバシーサイトを作成し、所有者限定プレビューを配信
- サポートサイトのビルドとサーバーレンダリングテスト2件に合格
- サポート／プライバシーサイトを一般公開し、認証なしのHTTP 200を確認

## 未完了

- Apple DeveloperでExplicit App ID作成・Bundle IDの利用可能性確認
- App Store Connectアプリ登録とASC App ID記録
- MacinCloudへログインし、GUI Simulatorで起動・操作を確認
- 署名付きArchive / Validate / Upload
- iPhone Simulatorと実機での全19ゲーム確認
- TestFlight内部テスト
- 実機からのApp Storeスクリーンショット取得
- 公開サイトへ掲載する問い合わせ先を最終決定
- 価格・配信地域・年齢区分の人間による最終決定
- 人間の承認後の審査提出

## 既知の確認事項

- `jp.allsunday1122.nomikaiarcade`は既存命名規則に合わせた候補。Apple Developer上で利用可能性を確認するまで最終確定ではない。
- シェイク、Web Audio、長押し、Safe Area、アプリ更新後の`localStorage`は実機確認が必要。
- 飲酒を強制しない説明と、ノンアルコール飲料でも遊べる旨を掲載情報へ明記する。
