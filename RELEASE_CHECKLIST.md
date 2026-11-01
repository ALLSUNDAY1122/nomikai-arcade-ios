# 本番審査提出チェックリスト｜呑み処アーケード（2026-10-31）

対象：Version 1.0.0、**Build 13（Apple VALID・選択済み・内部TestFlight）**

## 実装とリポジトリ

- [x] 既存Codemagic／App Store Connect API連携の利用実績を確認
- [x] Build 10の署名IPA生成・Publishing成功の証跡を確認
- [x] 飲酒強制・ペナルティ文言をコードから除去、〆にどうぞの機能・UI・保存処理を完全削除
- [x] 広告なしの実装とApp Review・App Storeメタデータの下書きを一致
- [x] Build 13へ採番するCodemagic YAMLを作成
- [x] PR #4のiOS CIおよびJavaScript構文検査が成功
- [x] Build 13の署名IPA生成・TestFlightアップロードが成功
- [x] App Store ConnectでBuild 13 VALID、iOS1.0.0の審査対象Build13を読戻し確認

## 実機TestFlight

- [ ] 起動時の白画面・クラッシュなし
- [ ] 19ゲームの主要操作・終了が成功
- [ ] パス、長押し、シェイク、WebAudioを確認
- [ ] プレイヤー名とゲーム記録の再起動後の保存を確認
- [ ] 機内モードでプレイ可能
- [ ] 広告表示なし、想定外のトラッキング要求なし
- [ ] P0／P1バグ0件

## App Store Connect

- [x] 実際に存在するBuild 13を審査対象に設定
- [ ] スクリーンショットがBuild 13のUIと一致
- [ ] App Review Notes、説明、キーワード、年齢区分を反映
- [x] 公開プライバシーポリシー／サポートサイトの表示本文を19ゲーム・広告なし版へ更新
- [ ] App Privacy回答が最終IPAのSDK・挙動と一致
- [ ] App Review連絡先、DSAなどの必須項目を確認
- [ ] 以前のGuideline 4.3(b)却下理由を原文確認し、独自性・機能価値の不足リスクを審査
- [ ] Appleに「審査に提出」操作を実行
- [ ] 提出後のSubmission ID・Apple受付ステータスを記録

## 提出ゲート

ソースコード整合だけで提出可としない。**実際の署名IPA、実機、公開表示、ASC設定、旧却下理由を確認するまで `submit_to_app_store: false` を維持する。**

追跡：GitHub Issue #2、PR #4。
