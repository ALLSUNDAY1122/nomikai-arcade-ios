# Release Checklist

## A. リリース候補

- [x] アプリ名を再設計：リレーアーケード
- [x] Version / Buildを固定：1.0.0 / 3
- [x] iPhone専用を明記
- [x] 20ゲーム版HTMLを同梱
- [x] リレーカップを削除し、単発ゲーム選択と「〆にどうぞ」に整理
- [x] 料理コース分類と最後専用ゲーム「〆にどうぞ」を追加
- [x] 飲酒を要求・推奨するルールを削除
- [x] P0・P1が0件というClaude引継ぎを確認
- [x] 専用GitHub URLと対象コミットを固定
- [x] ユーザーが申請を指示し、Bundle IDを固定

## B. Apple識別子

- [x] Explicit App IDを作成または確認
- [x] Bundle ID `jp.allsunday1122.nomikaiarcade`の利用可能性を確認
- [x] App Store Connectにアプリを作成
- [x] ASC App ID `6794847479`を記録
- [x] Notion、GitHub、App Store ConnectのVersionを一致

## C. Xcode

- [x] `.xcodeproj`と共有Schemeを作成
- [x] AppIcon、HTML、フォント、Privacy ManifestをResourcesへ追加
- [x] iPhone専用・縦向き・iOS 16.0を設定
- [x] Windows静的リリース検証に合格
- [x] 430 × 932ブラウザQAで主要画面・localStorageを確認
- [x] Codemagic申請設定を追加
- [x] Apple DeveloperでApp Store配布プロファイルを生成
- [x] GitHubでCodemagicに`nomikai-arcade-ios`へのアクセスを追加
- [x] CodemagicでApp Store用署名ファイルを取得
- [x] `xcodebuild -list`成功（GitHub Actions / Xcode 26.5）
- [x] Simulator向けBuild成功（GitHub Actions / iOS Simulator SDK 26.5）
- [x] Analyze成功（GitHub Actions / Xcode 26.5）
- [x] Build 1の署名付きIPA生成・App Store Connect Upload成功
- [ ] Build 3の署名付きIPA生成・App Store Connect Upload成功

## D. 内部TestFlight

- [ ] CodemagicからApp Store ConnectへUpload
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
- [x] サポートURL公開
- [x] プライバシーポリシーURL公開
- [x] iPhoneスクリーンショット3枚を登録（1242 × 2688）
- [x] カテゴリ決定（ゲーム／カジュアル・ファミリー、エンターテインメント）
- [ ] 年齢区分アンケートを一般向け内容で再回答
- [x] 価格・配信地域決定（無料／全175か国・地域）
- [x] プライバシー回答「データの収集なし」を公開
- [ ] DSA、電話番号、契約、税務、銀行状態確認

## F. 人間承認ゲート

- [ ] Buildを審査対象へ追加する直前の承認
- [ ] 「審査に提出」直前の承認
- [ ] 提出日時、Version / Build、状態、次回確認日をNotionへ記録
