<h1 align="center">
    <img width="120" height="120" src="pic/logo.svg" alt=""><br>
    skport-auto-sign
</h1>

<p align="center">
    <img src="https://img.shields.io/github/license/canaria3406/skport-auto-sign?style=flat-square" alt="">
    <img src="https://img.shields.io/github/stars/canaria3406/skport-auto-sign?style=flat-square" alt="">
    <br><a href="./README_zh-tw.md">繁體中文</a>　<a href="./README_zh-cn.md">简体中文</a>　<a href="./README.md">English</a>　<a href="./README_ru-ru.md">Русский</a>　<b>日本語</b>　<a href="./README_ko-kr.md">한국어</a>
</p>

SKPORT の自動ログイン報酬受け取りスクリプトです。毎月約260個のゲーム内通貨を受け取れます。少しずつ貯められます。\
アークナイツ：エンドフィールドとアークナイツに対応し、複数のアカウントで使えます。

## 特徴
- **軽量** - コードは約350行で、最小限の設定で使えます。
- **安全** - ご自身の Google Apps Script にデプロイでき、情報漏えいの心配がありません。
- **無料** - Google Apps Script は現在無料で利用できます。
- **簡単** - ブラウザを開かなくても実行でき、Discord または Telegram に自動で通知します。

## セットアップ
1. [Google Apps Script](https://script.google.com/home/start) で新しいプロジェクトを作成し、好きな名前を付けます。
2. エディタにコード（[Discord 版](./src/main-discord_ja-jp.gs) / [Telegram 版](./src/main-telegram_ja-jp.gs)）を貼り付け、以下の説明に従って設定し、保存します。
3. 上部で「main」を選び、「実行」をクリックします。
   必要な権限を許可し、設定が正しいことを確認します（実行開始 → 実行完了）。
4. 左側の「トリガー」から新しいトリガーを追加します。
   実行する関数は main を選択します。
   イベントのソースは「時間主導型」を選択します。
   時間ベースのトリガーのタイプは「日付ベースのタイマー」を選択します。
   実行時刻は 9 時から 15 時までの混雑しにくい時間帯をおすすめします。

更新前に設定をバックアップし、古いコードを置き換えてください。`SK_OAUTH_CRED_KEY`、`SK_TOKEN_CACHE_KEY`、`id` はサポート対象外となりました。下記の手順で SKPORT トークンを取得し、`token` を設定してください。 プロジェクト内の `main` は 1 つにしてください。

## 設定

```javascript
const profiles = [
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;",
    endfield: true, // true, false, [2] (Asia), [3] (Americas/Europe)
    arknights: false, // Taiwan server verified only
    server: "2", // Asia=2 Americas/Europe=3
    language: "ja", // english=en 日本語=ja 繁體中文=zh_Hant 简体中文=zh_Hans 한국어=ko Русский=ru_RU
    accountName: "あなたの名前"
  }
];
```

* 以下の手順で、ご自身の Cookie を取得し、サンプルの `token` を差し替えてください。
* `token`、`discordWebhook`、`myDiscordID`、`telegramBotToken`、`myTelegramID` はスクリプト プロパティに保存できます。プロパティが優先されます。使用する項目はコード内で `""` にしてください。
* 複数アカウントの場合は、それぞれの `token` に該当アカウントの Cookie を指定してください。

> [!IMPORTANT]
> SKPORT は HttpOnly Cookie を使用します。`ACCOUNT_TOKEN` は手動でコピーしてください。\
> Cookie を公開コードやスクリーンショット、掲示板に掲載せず、認証情報を含むプロジェクトを共有しないでください。

**`token` の取得方法**

`token` には SKPORT アカウントの `ACCOUNT_TOKEN` Cookie を使います。

1. PC のブラウザで[エンドフィールドの受け取りページ](https://game.skport.com/endfield/sign-in)にログインし、右上のアカウントを確認します。初回は手動で一度受け取ることをおすすめします。
2. `F12` または右クリックの「検証」で開発者ツールを開き、Cookie の一覧を表示します。
   - **Chrome / Edge** — 「Application」（見当たらない場合は `»` を開く）→「Storage」→「Cookies」→ `https://game.skport.com` または `.skport.com`。
   - **Firefox** — 「ストレージ」（Storage）→「Cookie」→ `https://game.skport.com`。`.skport.com` があればそちらも確認します。
3. `ACCOUNT_TOKEN` の値をコピーします。HttpOnly Cookie は `document.cookie` で読み取れません。
4. 次の例の `ACCOUNT_TOKEN=` の後ろをコピーした値に置き換えます。名前、等号、セミコロンを残し、1 行で入力してください。引用符、`Cookie:`、ほかの Cookie は含めません。

   ```text
   ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;
   ```

5. この行をコードの `token` の文字列に入れます。スクリプト プロパティを使う場合は「プロジェクトの設定 → スクリプト プロパティ → スクリプト プロパティを追加」で名前を `token` にし、行全体を値に貼り付けて保存します。
6. `main` を実行し、ゲームごとの実行ログを確認します。`OK` または受け取り済みの表示は成功です。

Cookie が見つからない場合は、ログインと SKPORT ドメインの選択を確認して再読み込みしてください。複数のゲームで認証に失敗した場合は再ログインして Cookie を更新し、1 つのゲームだけ失敗した場合はキャラクターとサーバーを確認してください。

<details>
<summary><b>SKPORT の設定</b></summary>

1. **token** → `ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;`

2. **endfield / server**

   `endfield: true` は `server` の指定に従います。`2` はアジア、`3` は米州・欧州です。`server` を省略すると全連携キャラクターが対象です。`[2]`、`[3]`、`[2, 3]` は `server` より優先されます。無効にするには `false` にするか `endfield` を省略します。

3. **arknights**

   **アークナイツ**の自動受け取りを行う場合は `true` にします。UID が未連携の場合や無効にする場合は `false` にするか、この行を削除してください。

4. **accountName / language**

   `accountName` は通知に使うアカウント名です。`language` はほかの SKPORT リクエストの言語です。受け取りリクエストは英語を指定し、ログと通知はスクリプトの言語で表示します。 `zh_Hant`, `zh_Hans`, `en`, `ru_RU`, `ja`, `ko`.

</details>

Apps Script の「プロジェクトの設定 → スクリプト プロパティ」で `token`、`discordWebhook`、`myDiscordID`、`myTelegramID`、`telegramBotToken` を設定できます。空欄でないプロパティを優先します。`token` プロパティは単一プロフィール用です。複数アカウントでは `profiles` に各トークンを指定してください。

Discord と Telegram の通知は初期状態で有効です。Webhook またはボットトークンが空欄の場合は通知を送信せず、受け取り処理を続けます。ボットトークンを設定する場合は有効なチャット ID も必要です。通知を無効にするには `*_notify` を `false` にし、Telegram を使う場合は先にボットとのチャットを開始してください。

<details>
<summary><b>Discord の通知設定（<a href="./src/main-discord_ja-jp.gs">Discord 版</a>のみ）</b></summary>

```javascript
const discord_notify = true;
const myDiscordID = '';
const discordWebhook = ""
```

1. **discord_notify**

   Discord 通知を有効にするかどうかを指定します。
   通知する場合は true、しない場合は false にします。

2. **myDiscordID** - Discord のユーザー ID を入力します。

   自動受け取りに失敗したときにメンションを受け取るための設定です。
   `23456789012345678` のようなユーザー ID を引用符の中に貼り付けます。
   ID の確認方法は[こちら](https://support.discord.com/hc/ja/articles/206346498)をご覧ください。
   メンションが不要な場合は空欄にします。

3. **discordWebhook** - 通知先チャンネルの Discord Webhook を入力します。

   [こちら](https://support.discord.com/hc/ja/articles/228383668)を参考に Webhook を作成します。
   作成後に Webhook の URL が発行されます。
   URL をコピーして引用符の中に貼り付けます。

</details>

<details>
<summary><b>Telegram の通知設定（<a href="./src/main-telegram_ja-jp.gs">Telegram 版</a>のみ）</b></summary>

```javascript
const telegram_notify = true
const myTelegramID = "1XXXXXXX0"
const telegramBotToken = ""
```

1. **telegram_notify**

   Telegram 通知を有効にするかどうかを指定します。
   通知する場合は true、しない場合は false にします。

2. **myTelegramID** - Telegram のユーザー ID を入力します。

   [@IDBot](https://t.me/myidbot) に `/getid` を送って ID を確認します。
   `123456780` のような ID を引用符の中に貼り付けます。

3. **telegramBotToken** - Telegram ボットのトークンを入力します。

   [@BotFather](https://t.me/botfather) に `/newbot` を送り、新しいボットを作成します。
   作成が完了するとトークンが発行されます。
   トークンをコピーして引用符の中に貼り付けます。
   詳細は[こちら](https://core.telegram.org/bots/features#botfather)をご覧ください。

</details>

## 実行例

```text
小葱の自動受け取りが完了しました
エンドフィールド: 本日は受け取り済みです

アークナイツ: OK
```

<details>
<summary><b>1 つのアカウントで自動受け取りと Discord 通知、メンションを有効にする例</b></summary>

```javascript
const profiles = [
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;",
    endfield: true,
    arknights: true,
    language: 'ja',
    accountName: '小葱'
  }
];

const discord_notify = true;
const myDiscordID = 'YOUR_DISCORD_USER_ID';
const discordWebhook = ""
```

</details>

<details>
<summary><b>2 つのアカウントで自動受け取りと Telegram 通知を有効にする例</b></summary>

```javascript
const profiles = [
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;",
    endfield: false,
    arknights: true,
    language: 'ja',
    accountName: 'サンプルアカウント A'
  },
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3407;",
    endfield: [2],
    arknights: false,
    language: 'ja',
    accountName: 'サンプルアカウント B'
  }
];

const telegram_notify = true
const myTelegramID = "1XXXXXXX0"
const telegramBotToken = ""
```

</details>

## 更新履歴

- 2026-01-29 プロジェクトを公開。
- 2026-02-14 不具合を修正。Keit（@keit32）さんに感謝します。
- 2026-12-20 6 言語に対応し、Discord 版と Telegram 版を分離しました。
- 2026-12-20 `SK_OAUTH_CRED_KEY`、`SK_TOKEN_CACHE_KEY`、`id` のサポートを終了しました。更新時は `token` を設定してください。

<!-- README layout and reusable setup text adapted from canaria3406/hoyolab-auto-sign (MIT, Copyright (c) 2023 canaria3406). -->
