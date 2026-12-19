<h1 align="center">
    <img width="120" height="120" src="pic/logo.svg" alt=""><br>
    skport-auto-sign
</h1>

<p align="center">
    <img src="https://img.shields.io/github/license/canaria3406/skport-auto-sign?style=flat-square" alt="">
    <img src="https://img.shields.io/github/stars/canaria3406/skport-auto-sign?style=flat-square" alt="">
    <br><b>繁體中文</b>　<a href="./README_zh-cn.md">简体中文</a>　<a href="./README.md">English</a>　<a href="./README_ru-ru.md">Русский</a>　<a href="./README_ja-jp.md">日本語</a>　<a href="./README_ko-kr.md">한국어</a>
</p>

SKPORT 自動簽到 script，每月約可自動領取260石，堪比蚊子腿。\
支援明日方舟：終末地及明日方舟，支援多帳號。

## 特色
- **輕巧** - 僅需少量的設定即可運作，程式碼僅約350行
- **安全** - 自行部署至Google Apps Script，不必擔心資料外洩的問題
- **免費** - Google Apps Script目前是免費使用的佛心服務
- **簡單** - 無須電腦瀏覽器即可自動幫你簽到，並由 Discord 或 Telegram 自動通知

## 配置
1. 進入[Google Apps Script](https://script.google.com/home/start)，新增專案，名稱可自訂。
2. 選擇編輯器，貼上程式碼( [Discord版](./src/main-discord_zh-tw.gs) / [Telegram版](./src/main-telegram_zh-tw.gs) )，並參考下述說明配置config檔，完成後儲存。
3. 在上方選擇main、點選上方的[**執行**]，並授予權限，確認配置是否正確(開始執行>執行完畢)。
4. 在左側選擇觸發條件，新增觸發條件
   選擇您要執行的功能: main
   選取活動來源: 時間驅動
   選取時間型觸發條件類型: 日計時器
   選取時段: 自行選擇，建議選擇0900~1500之離峰任意時段

從舊版升級時，請先備份設定，再替換舊程式。`SK_OAUTH_CRED_KEY`、`SK_TOKEN_CACHE_KEY` 和 `id` 已不再支援，請依下文重新取得 SKPORT 帳號權杖並設定 `token`。 每個專案只保留一份 `main`。

## config檔設定

```javascript
const profiles = [
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;",
    endfield: true, // true, false, [2] (Asia), [3] (Americas/Europe)
    arknights: false, // Taiwan server verified only
    server: "2", // Asia=2 Americas/Europe=3
    language: "zh_Hant", // english=en 日本語=ja 繁體中文=zh_Hant 简体中文=zh_Hans 한국어=ko Русский=ru_RU
    accountName: "你的名字"
  }
];
```

* 請修改範例中的 `token`，替換成你自己的 Cookie，取得方式請見下方說明。
* 你可以使用指令碼屬性儲存 `token`、`discordWebhook`、`myDiscordID`、`telegramBotToken`、`myTelegramID`。所有數值皆會優先讀取指令碼屬性，若使用指令碼屬性，請將程式中對應的值改成 `""`。
* 多帳號使用者請勿使用指令碼屬性儲存 `token`，請在每個帳號的 `token` 分別填入該帳號的 Cookie。

> [!IMPORTANT]
> SKPORT 使用 HttpOnly Cookie。請改用手動方式複製 Cookie，以取得 `ACCOUNT_TOKEN`。\
> 請勿將 Cookie 貼到公開程式碼、截圖或討論區，也不要與他人共用含有憑證的指令碼專案。

**如何取得 `token`**

`token` 的值為 SKPORT 帳號的 `ACCOUNT_TOKEN` Cookie。

1. 在電腦瀏覽器登入 [終末地簽到頁面](https://game.skport.com/endfield/sign-in)，確認右上角是要簽到的帳號。首次使用建議手動簽到一次。
2. 在 SKPORT 分頁按 `F12`，或在頁面上按右鍵選「檢查」。依瀏覽器開啟 Cookie 清單。
   - **Chrome / Edge** — 「應用程式」（Application，若看不到請展開 `»`）→「儲存空間」（Storage）→ Cookies → `https://game.skport.com` 或 `.skport.com`。
   - **Firefox** — 「儲存空間」（Storage）→ Cookies → `https://game.skport.com`。如有列出 `.skport.com`，也可在該網域查找。
3. 複製 `ACCOUNT_TOKEN` 的值。這是 HttpOnly Cookie，`document.cookie` 無法讀取。
4. 將下方範例中 `ACCOUNT_TOKEN=` 後面的值換成剛剛複製的值。保留名稱、等號和半形分號，整串寫成一行。不要加引號、`Cookie:` 前綴或其他 Cookie。

   ```text
   ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;
   ```

5. 將這一行填入程式中的 `token` 字串。若使用指令碼屬性，請開啟 Google Apps Script 的「專案設定 → 指令碼屬性 → 新增指令碼屬性」，屬性名稱填 `token`，值貼上整行 Cookie，按「儲存指令碼屬性」。
6. 執行 `main` 並檢查每款遊戲的執行記錄。顯示 `OK` 或「已經簽到過了」代表成功。

找不到欄位時，請確認已登入、選到 SKPORT 網域，再重新整理頁面。若多款遊戲都顯示登入失敗，請重新登入並更新這個值。只有一款失敗時，先確認該遊戲的角色與伺服器。

<details>
<summary><b>SKPORT 設定</b></summary>

1. **token** → `ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;`

2. **endfield / server**

   `endfield: true` 會使用 `server`。「2」為亞洲服，「3」為美洲／歐洲服。省略 `server` 可簽到所有已綁定的終末地角色。`[2]`、`[3]` 或 `[2, 3]` 直接指定伺服器，優先於 `server`。`false` 或省略 `endfield` 可關閉。

3. **arknights**

   是否要進行 **明日方舟** 的自動簽到。若要進行自動簽到則為 true，若不要請填入 false，或刪除此行。若您沒有遊玩明日方舟，或帳號未綁定 UID，請填寫 false，或刪除此行。

4. **accountName / language**

   `accountName` 請填入你的 SKPORT 暱稱或遊戲內暱稱，供通知使用。`language` 指定其他 SKPORT 請求使用的語言。送出簽到時固定以英文取得 API 回應，紀錄與通知仍使用所選腳本的語言。 `zh_Hant`, `zh_Hans`, `en`, `ru_RU`, `ja`, `ko`.

</details>

在 Apps Script 的「專案設定 → 指令碼屬性」可填寫同名屬性 `token`、`discordWebhook`、`myDiscordID`、`myTelegramID` 或 `telegramBotToken`。非空白的屬性值優先，未設定時使用程式碼內的值。單帳號可將 `token` 留空並使用同名屬性。多帳號請在各自的 `profiles` 項目填入權杖。

Discord 與 Telegram 通知預設開啟。Webhook 或 Bot Token 留空時會略過通知，簽到仍照常執行。有填 Bot Token 時也要填有效的 Telegram ID。要關閉通知可將對應的 `*_notify` 設成 `false`。使用 Telegram 前請先開啟與機器人的對話。

<details>
<summary><b>discord 通知設定 (適用於 <a href="./src/main-discord_zh-tw.gs">Discord版</a>)</b></summary>

```javascript
const discord_notify = true;
const myDiscordID = '';
const discordWebhook = ""
```

1. **discord_notify**

   是否要進行Discord的自動簽到通知。
   若要進行自動簽到通知則為true，若不要請填入false。

2. **myDiscordID** - 請填入自己的 Discord ID

   如果希望在執行失敗時被tag，請填入自己的 Discord ID。
   你的 Discord ID 看起來會像`23456789012345678`，複製ID並填入"引號內"即可。
   Discord ID 取得方法可參考[此篇文章](https://www.tech-girlz.com/2022/02/discord-user-id-user-link.html)。
   若您不希望被tag，請讓"引號內"保持空白。

3. **discordWebhook** - 請填入發送通知的伺服器頻道之 Discord Webhook

   Discord Webhook 建立方式可參考[此篇文章](https://help.tumblr.com/hc/zh-hk/articles/4421081082775-Discord-Webhook)。
   當你建立 Discord Webhook 後，您會取得 Discord Webhook 網址，看起來會像`https://discord.com/api/webhooks/1234567890987654321/PekopekoPekopekoPekopeko06f810494a4dbf07b726924a5f60659f09edcaa1`。
   複製 Webhook 網址 並填入"引號內"即可。

</details>

<details>
<summary><b>telegram 通知設定 (適用於 <a href="./src/main-telegram_zh-tw.gs">Telegram版</a>)</b></summary>

```javascript
const telegram_notify = true
const myTelegramID = "1XXXXXXX0"
const telegramBotToken = ""
```

1. **telegram_notify**

   是否要進行Telegram的自動簽到通知。若要進行自動簽到通知則為true，若不要請填入false。

2. **myTelegramID** - 請填入您的 Telegram ID.

   向 [@IDBot](https://t.me/myidbot) 傳送 `/getid` 指令以取得您的 Telegram ID，
   你的 Telegram ID 看起來會像`123456780`，複製並填入"引號內"即可。

3. **telegramBotToken** - 請填入您的 Telegram Bot Token.

   向 [@BotFather](https://t.me/botfather) 傳送 `/newbot` 指令以建立新的 Telegram Bot。
   當你建立 Telegram Bot 後，您會取得 Telegram Bot Token，看起來會像`110201543:AAHdqTcvCH1vGWJxfSeofSAs0K5PALDsaw`。
   複製Token並填入"引號內"即可。
   你可以參考[此篇文章](https://core.telegram.org/bots/features#botfather)以獲得更詳細的說明。

</details>

## Demo

```text
小蔥 的自動簽到作業已完成
終末地: 你已經簽到過了~

明日方舟: OK
```

<details>
<summary><b>範例 單帳號自動簽到、進行 Discord 通知、進行 Discord tag</b></summary>

```javascript
const profiles = [
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;",
    endfield: true,
    arknights: true,
    language: 'zh_Hant',
    accountName: '小蔥'
  }
];

const discord_notify = true;
const myDiscordID = 'YOUR_DISCORD_USER_ID';
const discordWebhook = ""
```

</details>

<details>
<summary><b>範例 雙帳號自動簽到、進行 Telegram 通知</b></summary>

```javascript
const profiles = [
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;",
    endfield: false,
    arknights: true,
    language: 'zh_Hant',
    accountName: '範例帳號 A'
  },
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3407;",
    endfield: [2],
    arknights: false,
    language: 'zh_Hant',
    accountName: '範例帳號 B'
  }
];

const telegram_notify = true
const myTelegramID = "1XXXXXXX0"
const telegramBotToken = ""
```

</details>

## Changelog

- 2026-01-29 專案公開
- 2026-02-14 修正錯誤，感謝 Keit（@keit32）的協助
- 2026-12-20 補齊六種語言，並分為 Discord 與 Telegram 版本。
- 2026-12-20 移除舊版 `SK_OAUTH_CRED_KEY`、`SK_TOKEN_CACHE_KEY` 和 `id`，升級時請重新設定 `token`。

<!-- README layout and reusable setup text adapted from canaria3406/hoyolab-auto-sign (MIT, Copyright (c) 2023 canaria3406). -->
