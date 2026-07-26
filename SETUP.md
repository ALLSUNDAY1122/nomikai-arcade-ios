# 呑み処アーケード iOS セットアップ

このフォルダは、`nomikai-arcade.html` を `WKWebView` で表示する薄いiOSラッパーです。

## 必要なもの

- Apple Developer Programに登録済みのApple Account
- MacinCloudまたは手元のMac
- Xcode 26以降
- iPhone実機（TestFlight確認用）

2026年4月28日以降、App Store ConnectへアップロードするiOSアプリは、Xcode 26以降とiOS 26 SDK以降でのビルドが必要です。要件は変更されるため、申請直前にApple公式の「Submitting」ページを再確認してください。

## 1. Macへプロジェクトを取得する

専用GitHubリポジトリは非公開です。MacinCloudのTerminalで、GitHub認証後に次を実行します。

```bash
git clone --branch codex/nomikai-arcade-ios-release --single-branch https://github.com/ALLSUNDAY1122/nomikai-arcade-ios.git
cd nomikai-arcade-ios
git checkout v1.0.0-rc1
git describe --tags --exact-match
```

最後のコマンドで次が表示されることを確認します。

```text
v1.0.0-rc1
```

GitHub認証が難しい場合は、`nomikai-arcade-ios-ready-20260726-v2.zip`をMacinCloudへアップロードして展開する方法でも構いません。

必要ファイル:

- `NomikaiArcade.xcodeproj`
- `NomikaiArcadeApp.swift`
- `ContentView.swift`
- `nomikai-arcade.html`
- `PrivacyInfo.xcprivacy`
- `Assets.xcassets`
- `Fonts`フォルダ内の4つの`.ttf`ファイル

## 2. 用意済みXcodeプロジェクトを開く

1. `NomikaiArcade.xcodeproj`をXcodeで開きます。
2. Project Navigatorで`NomikaiArcade` Targetを選びます。
3. **Signing & Capabilities**で自分のApple Developer Teamを選びます。
4. Bundle ID候補`jp.allsunday1122.nomikaiarcade`がApple Developer上で利用可能か確認します。
5. 利用できない場合は、Apple DeveloperとXcodeの両方で同じ一意のBundle IDへ変更し、`RELEASE_STATUS.md`などの記録も更新します。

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

- Display Name: `呑み処アーケード`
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

## 5. Simulatorで確認する

1. iPhone Simulatorを選択してRunします。
2. 最低限、次を確認します。
   - ホーム画面が崩れず表示される
   - 19ゲームをそれぞれ開始できる
   - タップ、長押し、スワイプ、シェイク系の代替操作が成立する
   - BGMと効果音のオン・オフが独立して動く
   - 画面が縦向きのまま固定される
   - アプリ終了後もプレイヤー名、戦績、音量設定が残る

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

## 7. ArchiveとTestFlight

1. Schemeの実行先を **Any iOS Device (arm64)** に変更します。
2. **Product > Archive** を実行します。
3. Organizerで **Distribute App > App Store Connect > Upload** を選択します。
4. App Store Connectでビルド処理が完了したら、まず内部TestFlightへ追加します。
5. 実機確認後に外部テスターまたは審査提出へ進みます。

## App Store申請前の注意

- 年齢制限アンケートでは、アルコールへの言及を正確に回答します。
- ペナルティは「一口」が中心ですが、過度な飲酒を推奨しない説明をストア本文にも入れます。
- `ANALYTICS_URL`は空欄のため、匿名プレイロガーは無効です。
- Google Fontsの4フォントはOFLに従ってローカル同梱済みです。HTMLからGoogle Fontsへの通信は削除しています。
- プライバシー実態を変える機能を追加した場合は、`PrivacyInfo.xcprivacy`とApp Store Connectの回答を更新します。

## Apple公式資料

- App Store提出要件: https://developer.apple.com/app-store/submitting/
- Xcodeの動作・SDK要件: https://developer.apple.com/xcode/system-requirements/
- WKWebsiteDataStore: https://developer.apple.com/documentation/webkit/wkwebsitedatastore
