# Release Status

更新日：2026-07-29

## 固定情報

- アプリ名：リレーアーケード
- 技術：SwiftUI + WKWebView
- Version：1.0.0
- Build：2
- Bundle ID：`jp.allsunday1122.nomikaiarcade`
- 対応：iPhone専用・縦画面
- Minimum Deployment：iOS 16.0
- 配布方法：Codemagic署名付きIPA / App Store Connect / TestFlight

## 現在地

**Guideline 4.3(b)却下対応中／一般向け再設計とビルド2準備**

## 完了

- 20ゲーム版HTMLをリリース候補として更新
- 飲酒を要求・推奨するルールと文言を削除
- 一般向けの「リレーアーケード」へ表示名を変更
- 3・5・7ラウンドの「リレーカップ」と累積得点・再開機能を追加
- 「お通し・サラダ・一品料理・名物・〆」によるゲームの重さ分類を追加
- 最後専用の秘密投票ゲーム「〆にどうぞ」と結果共有を追加
- App Storeアイコンをスマホ、ゲームボタン、リレー矢印の一般向けデザインへ変更
- App Store掲載情報、審査メモ、プライバシーポリシーをビルド2向けに改訂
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
- リリース候補タグ`v1.0.0-rc1`を採用
- GitHub Actions `macos-26`でXcode 26.5 / iOS Simulator SDK 26.5を確認
- `xcodebuild -list`、Simulator向けClean Build、Analyzeに合格
- Build error 0件。App Intents未使用を示す無害なwarning 1件のみ
- サポート／プライバシーサイトを作成し、所有者限定プレビューを配信
- サポートサイトのビルドとサーバーレンダリングテスト2件に合格
- サポート／プライバシーサイトを一般公開し、認証なしのHTTP 200を確認
- Apple DeveloperでExplicit App ID `jp.allsunday1122.nomikaiarcade`を作成
- App Store ConnectにVersion 1.0.0の既存アプリレコードを作成
- App Store Connect ID `6794847479`を固定
- Codemagic用の純正iOS署名・TestFlight設定を追加
- App Store Connectの説明、キーワード、サポートURL、カテゴリ、年齢区分を保存
- App Store Connectのプライバシー回答「データの収集なし」を公開
- 価格を無料、配信状況を全175か国・地域に設定
- App Store用スクリーンショット3枚を1242 × 2688で登録
- App Store配布プロファイル`Nomikai Arcade App Store`を生成（有効期限：2027-07-26）

## 再審査前の未完了

- 再審査ブランチをGitHubへpush
- CodemagicでBuild 2を作成しApp Store ConnectへUpload
- 新名称と新UIでApp Storeスクリーンショットを撮り直す
- App Store Connectの名前、説明、キーワード、年齢区分、審査メモを更新
- サポート／プライバシーサイトを新名称と一般向け内容へ更新
- Codemagicで作成済みApp Store用プロビジョニングプロファイルを取得
- Codemagicで署名付きIPAを作成しTestFlightへUpload
- iPhone Simulatorと実機での全19ゲーム確認
- TestFlight内部テスト
- 現在のブラウザQA画像を実機スクリーンショットへ差し替えるか最終判断
- 公開サイトへ掲載する問い合わせ先を最終決定
- App Review連絡先の電話番号入力
- EU配信を行う場合のDSAトレーダー状態確認
- 人間の承認後の審査提出

## 既知の確認事項

- `jp.allsunday1122.nomikaiarcade`はApple DeveloperでExplicit App IDとして登録済み。
- 年齢区分の算出結果は、多くの地域で18+、韓国で19+、旧OS向けグローバル表示で17+。
- Codemagicの既存GitHub連携へ`nomikai-arcade-ios`を追加済み。Build 2でも同じ連携と署名設定を再利用する。
- シェイク、Web Audio、長押し、Safe Area、アプリ更新後の`localStorage`は実機確認が必要。
- Build 1はGuideline 4.3(b)（飲酒ゲーム）で却下。Build 2は飲酒要素を完全に削除し、リレーカップを追加した再設計版。
