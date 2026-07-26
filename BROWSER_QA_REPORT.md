# Browser QA Report

実施日：2026-07-26

環境：Codex in-app browser / viewport 430 × 932

対象：`nomikai-arcade.html`

## 結果

- PASS：UTF-8日本語表示、文字化けなし
- PASS：ホーム画面に19ゲームが表示
- PASS：2人・3人・4人選択とプレイヤー名入力欄を確認
- PASS：瞬間タップバトルの説明・開始画面へ遷移
- PASS：早押し雑学バトルの開始、回答権取得、4択表示
- PASS：ワードウルフのモード・議論時間選択画面へ遷移
- PASS：ドキドキ質問ルーレットの深度選択画面へ遷移
- PASS：プレイヤー名を入力し、ページ再読み込み後も値が復元されることを確認
- PASS：ブラウザConsoleのerror / warning 0件
- PASS：HTML内JavaScriptの構文検証

## スクリーンショット候補

- `AppStoreScreenshots/01-home-browser.png`
- `AppStoreScreenshots/02-reflex-browser.png`
- `AppStoreScreenshots/03-quiz-browser.png`
- `AppStoreScreenshots/04-wordwolf-browser.png`
- `AppStoreScreenshots/05-question-roulette-browser.png`

これらはレイアウト確認・掲載候補選定用です。App Storeへ提出する最終画像は、Xcode SimulatorまたはTestFlight実機からApple指定解像度で取得します。

## 未検証

- WebKit固有のWeb Audio開始制限
- DeviceMotionを使うシェイク対決
- Safe Area / Dynamic Island / Home Indicator
- アプリ終了・再起動、更新後のWKWebView `localStorage`
- 全19ゲームの実機完走
- Bluetooth、消音スイッチ、バックグラウンド復帰
