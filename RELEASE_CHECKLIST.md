# Release Checklist

## A. リリース候補

- [x] アプリ名を固定：呑み処アーケード
- [x] Version / Buildを固定：1.0.0 / 1
- [x] iPhone専用を明記
- [x] 19ゲーム版HTMLを同梱
- [x] P0・P1が0件というClaude引継ぎを確認
- [x] 専用GitHub URLと対象コミットを固定
- [ ] ユーザーがBundle IDを承認

## B. Apple識別子

- [ ] Explicit App IDを作成または確認
- [ ] Bundle ID `jp.allsunday1122.nomikaiarcade`の利用可能性を確認
- [ ] App Store Connectにアプリを作成
- [ ] ASC App IDを記録
- [ ] Notion、GitHub、App Store ConnectのVersionを一致

## C. Xcode

- [x] `.xcodeproj`と共有Schemeを作成
- [x] AppIcon、HTML、フォント、Privacy ManifestをResourcesへ追加
- [x] iPhone専用・縦向き・iOS 16.0を設定
- [x] Windows静的リリース検証に合格
- [x] 430 × 932ブラウザQAで主要画面・localStorageを確認
- [ ] MacinCloudでプロジェクトを開く
- [ ] Development Teamを設定
- [x] `xcodebuild -list`成功（GitHub Actions / Xcode 26.5）
- [x] Simulator向けBuild成功（GitHub Actions / iOS Simulator SDK 26.5）
- [x] Analyze成功（GitHub Actions / Xcode 26.5）
- [ ] Release Archive成功
- [ ] Validate App成功

## D. 内部TestFlight

- [ ] ArchiveをApp Store ConnectへUpload
- [ ] Appleのビルド処理完了
- [ ] 輸出コンプライアンス回答
- [ ] 内部テストグループへBuildを割り当て
- [ ] 所有者本人を内部テスターに追加
- [ ] `TESTFLIGHT_ACCEPTANCE.md`を実機で完了
- [ ] クラッシュ0件
- [ ] P0・P1 0件

## E. 掲載情報

- [x] アプリ説明案
- [x] サブタイトル・キーワード案
- [x] 審査メモ案
- [x] プライバシー回答案
- [x] 1024pxアイコン
- [x] サポート／プライバシーサイトの所有者限定プレビュー
- [ ] サポートURL公開
- [ ] プライバシーポリシーURL公開
- [ ] iPhoneスクリーンショット
- [ ] カテゴリ決定
- [ ] 年齢区分アンケート回答
- [ ] 価格・配信地域決定
- [ ] DSA、電話番号、契約、税務、銀行状態確認

## F. 人間承認ゲート

- [ ] Buildを審査対象へ追加する直前の承認
- [ ] 「審査に提出」直前の承認
- [ ] 提出日時、Version / Build、状態、次回確認日をNotionへ記録
