# Release Status｜2026-11-01

## アプリ識別子

- アプリ名：呑み処アーケード
- App Store Connect ID：`6794847479`
- Bundle ID：`jp.allsunday1122.nomikaiarcade`
- Version：1.0.0
- 本番申請準備：Build 13（署名済み／Apple VALID／iOS1.0.0選択済み／内部TestFlight中）
- 基準ブランチ：`codex/nomikai-arcade-ios-release`
- 審査対応作業ブランチ：`codex/nomikai-remove-shime-20261101`

## 2026-10-31に確認できた事実

- 基準ブランチBuild 10コミット：`3b95ece31b1adce32ae129cb6ef4dded780da453`
- GitHub Actions macOS iOS Simulator Build + Analyze：成功
- Codemagic Build 10：署名用プロファイル適用、署名付きIPA生成、検証、Publishing工程が成功
  - https://codemagic.io/app/6a66134ea9f671d548da335a/build/6aaa3f93214b49c56beac311
- Codemagic連携名：`Codemagic Shiwake Swipe`
- Build 10は広告SDK・UMPを外して起動の切り分けを行う構成
- 旧PR #1には、Build 1がGuideline 4.3(b)で却下された旨の記録あり
- 現行の19ゲームには飲酒をペナルティとして求める表現が残っていたため、作業ブランチで表現修正
- Apple側でBuild12 VALID、iOS1.0.0の審査対象はBuild12、状態PREPARE_FOR_SUBMISSIONと読み戻し済み（2026-11-01）

## 未完了

- Build 13の署名IPA・App Store Connect VALID/選択Build確認は完了（iOS CI PASS）。未完了は実機受入と掲載スクリーンショット等。
- 実機TestFlightによる19ゲームの起動・操作・保存・オフライン検証
- 公開サポート／プライバシーサイトは19ゲーム・広告なし版へ更新済み（HTTP 200確認）
- App Store Connectのプライバシー、説明、年齢区分、スクリーンショット、審査メモの現物照合
- 旧4.3(b)却下理由の現物確認・改善不足の再評価
- 最新署名IPAを選択したAppleの「審査に提出」操作とSubmission ID確認

## 提出判断

**NOT_SUBMITTED｜BLOCKED_ON_APP_REVIEW_AND_REAL_DEVICE_VALIDATION**

Apple API正本ではBuild13 VALID、内部TestFlight IN_BETA_TESTING、iOS1.0.0の選択Buildは13。提出状態は PREPARE_FOR_SUBMISSION。App Review未提出。
