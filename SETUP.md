# リレーアーケード iOS セットアップ

このフォルダは、`nomikai-arcade.html` を `WKWebView` で表示する薄いiOSラッパーです。

## 必要なもの

- Apple Developer Programに登録済みのApple Account
- Codemagicアカウント
- Codemagicへ登録済みのApp Store Connect API連携
- iPhone実機（TestFlight確認用）

2026年4月28日以降、App Store ConnectへアップロードするiOSアプリは、Xcode 26以降とiOS 26 SDK以降でのビルドが必要です。要件は変更されるため、申請直前にApple公式の「Submitting」ページを再確認してください。

## 1. Codemagicへリポジトリを接続する

専用の非公開GitHubリポジトリをCodemagicへ接続します。

1. Codemagicで`ALLSUNDAY1122/nomikai-arcade-ios`を追加します。
2. Workflow configurationはRepository rootの`codemagic.yaml`を使用します。
3. Branchは`codex/party-arcade-resubmission`を選択します。
4. App Store Connect integrationは、仕訳スワイプで利用中の`Codemagic Shiwake Swipe`を使用します。
5. GitHub AppのRepository accessに`nomikai-arcade-ios`を追加します。GitHubがsudo再認証を求めた場合は、所有者本人が認証を完了します。
6. Code signing identitiesで、Bundle ID `jp.allsunday1122.nomikaiarcade`のApp Store用プロファイル`Nomikai Arcade App Store`とApple Distribution証明書を取得します。

必要ファイル:

- `NomikaiArcade.xcodeproj`
- `NomikaiArcadeApp.swift`
- `ContentView.swift`
- `nomikai-arcade.html`
- `PrivacyInfo.xcprivacy`
- `Assets.xcassets`
- `Fonts`フォルダ内の4つの`.ttf`ファイル

## 2. 用意済みXcodeプロジェクトを確認する

`NomikaiArcade.xcodeproj`、共有Scheme `NomikaiArcade`、Bundle ID `jp.allsunday1122.nomikaiarcade`は設定済みです。Codemagicの`xcode-project use-profiles`がApp Store用署名設定を適用します。

## 3. Resourcesを確認する

Target > **Build Phases > Copy Bundle Resources** を開き、次のファイルがあることを確認します。

   - `nomikai-arcade.html`
   - `PrivacyInfo.xcprivacy`
   - `Assets.xcassets`
   - `RocknRollOne-Regular.ttf`
   - `ZenMaruGothic-Medium.ttf`
   - `ZenMaruGothic-Bold.ttf`
   - `ZenMaruGothic-Black.ttf`

HTMLがTarget Membershipに入っていない場合、起動時にエラー画面が表示されます。

万一、用意済み`.xcodeproj`がXcodeで開けない場合のみ、新しい**iOS > App / SwiftUI / Swift**プロジェクトを作り、上記ファイルをTargetへ追加してください。その場合もProduct Name、Bundle ID、Version / Buildを本資料と一致させます。

## 4. Target設定

Target > General:

- Display Name: `リレーアーケード`
- Minimum Deployments: `iOS 16.0` 以上を推奨
- Supported Destinations: まずは `iPhone`

Target > General > Deployment Info:

- Device Orientationは **Portrait** のみオン
- Upside Down、Landscape Left、Landscape Rightはオフ

Target > Signing & Capabilities:

- Teamを選択
- Bundle Identifierが自分のTeam内で一意になっていることを確認
- Automatically manage signingをオン

カメラ、マイク、位置情報は使用しないため、対応するUsage Descriptionは不要です。

## 5. CIとSimulatorで確認する

GitHub ActionsのXcode 26.5でSimulator BuildとAnalyzeに合格済みです。TestFlight配信後、iPhone実機で最低限次を確認します。
   - ホーム画面が崩れず表示される
   - 19ゲームをそれぞれ開始できる
   - タップ、長押し、スワイプ、シェイク系の代替操作が成立する
   - BGMと効果音のオン・オフが独立して動く
   - 画面が縦向きのまま固定される
   - アプリ終了後もプレイヤー名、リレーカップ進行、戦績、音量設定が残る

SwiftラッパーはHTMLをApplication Support内の固定パスへコピーし、永続型の`WKWebsiteDataStore.default()`で読み込みます。これにより、同じインストール内で`localStorage`がディスクへ保存されます。

## 6. 実機で確認する

Web Audio、長押し、連続タップ、端末シェイクはSimulatorだけでは判断しきれません。署名した実機で次を確認します。

- 初回タップ後にBGM・効果音が再生される
- 消音スイッチ、音量、Bluetooth接続時の挙動
- 数字クライシスの長押し解除
- シェイク対決の端末操作
- ダービーのアニメーション負荷
- 画面端・Dynamic Island・Home Indicatorとの干渉
- アプリを終了・再起動した後の`localStorage`
- アプリ更新後の`localStorage`（TestFlightで旧ビルドから更新）

## 7. CodemagicとTestFlight

1. Codemagicで`ios-native` Workflowを実行します。
2. `xcode-project use-profiles`でApp Store用署名を適用します。
3. `xcode-project build-ipa`で署名付きIPAを作成します。
4. 成功したIPAをApp Store Connectへ自動送信します。
5. Appleの処理完了後、まず内部TestFlightへ追加します。
6. 実機確認後に審査提出へ進みます。

## App Store申請前の注意

- 年齢制限アンケートは、ビルド3の一般向け内容に合わせて再回答します。
- 本体、アイコン、スクリーンショット、掲載情報にアルコールや飲酒を促す表現が残っていないことを確認します。
- `ANALYTICS_URL`は空欄のため、匿名プレイロガーは無効です。
- Google Fontsの4フォントはOFLに従ってローカル同梱済みです。HTMLからGoogle Fontsへの通信は削除しています。
- プライバシー実態を変える機能を追加した場合は、`PrivacyInfo.xcprivacy`とApp Store Connectの回答を更新します。

## Apple公式資料

- App Store提出要件: https://developer.apple.com/app-store/submitting/
- Xcodeの動作・SDK要件: https://developer.apple.com/xcode/system-requirements/
- WKWebsiteDataStore: https://developer.apple.com/documentation/webkit/wkwebsitedatastore
