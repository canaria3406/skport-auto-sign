<h1 align="center">
    <img width="120" height="120" src="pic/logo.svg" alt=""><br>
    skport-auto-sign
</h1>

<p align="center">
    <img src="https://img.shields.io/github/license/canaria3406/skport-auto-sign?style=flat-square" alt="">
    <img src="https://img.shields.io/github/stars/canaria3406/skport-auto-sign?style=flat-square" alt="">
    <br><a href="./README_zh-tw.md">繁體中文</a>　<a href="./README_zh-cn.md">简体中文</a>　<b>English</b>　<a href="./README_ru-ru.md">Русский</a>　<a href="./README_ja-jp.md">日本語</a>　<a href="./README_ko-kr.md">한국어</a>
</p>

A SKPORT auto check-in script that collects around 260 units of in-game currency per month. Every little bit helps.\
Supports Arknights: Endfield, Arknights, and multiple accounts.

## Features
- **Lightweight** - The script only requires minimal configuration and is just about 350 lines of code.
- **Secure** - The script can be self-deployed to Google Apps Script, so you don’t have to worry about data leaks.
- **Free** - Google Apps Script is currently a free service.
- **Simple** - The script can run without a browser and will automatically notify you through Discord or Telegram.

## Setup
1. Go to [Google Apps Script](https://script.google.com/home/start) and create a new project with your custom name.
2. Select the editor and paste the code( [Discord version](./src/main-discord.gs) / [Telegram version](./src/main-telegram.gs) ). Refer to the instructions below to configure the config file and save it.
3. Select "main" and click the "Run" button at the top.
   Grant the necessary permissions and confirm that the configuration is correct (Execution started > completed).
4. Click the trigger button on the left side and add a new trigger.
   Select the function to run: main
   Select the event source: Time-driven
   Select the type of time based trigger: Day timer
   Select the time of day: recommended to choose any off-peak time between 0900 to 1500.

Back up your settings before replacing an older script. `SK_OAUTH_CRED_KEY`, `SK_TOKEN_CACHE_KEY`, and `id` are no longer supported. Get a fresh SKPORT account token as described below and set `token`. Keep one copy of `main` per project.

## Configuration

```javascript
const profiles = [
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;",
    endfield: true, // true, false, [2] (Asia), [3] (Americas/Europe)
    arknights: false, // Taiwan server verified only
    server: "2", // Asia=2 Americas/Europe=3
    language: "en", // english=en 日本語=ja 繁體中文=zh_Hant 简体中文=zh_Hans 한국어=ko Русский=ru_RU
    accountName: "Your Name"
  }
];
```

* Replace the sample `token` with your own cookie using the steps below.
* You can store `token`, `discordWebhook`, `myDiscordID`, `telegramBotToken`, and `myTelegramID` in Script Properties. Script Properties take priority. Set the matching values in the code to `""` when using properties.
* For multiple accounts, put each account’s cookie in its own `token` entry.

> [!IMPORTANT]
> SKPORT uses an HttpOnly cookie. Copy `ACCOUNT_TOKEN` manually.\
> Keep cookies out of public code, screenshots, discussions, and shared script projects.

**How to get `token`**

`token` uses the SKPORT account’s `ACCOUNT_TOKEN` cookie.

1. Sign in on the [Endfield check-in page](https://game.skport.com/endfield/sign-in) in a desktop browser and confirm you have the right account. For the first run, check in manually once.
2. Press `F12` or right-click and choose **Inspect**, then open the cookie list.
   - **Chrome / Edge** — **Application** (look under `»` if hidden) → **Storage** → **Cookies** → `https://game.skport.com` or `.skport.com`.
   - **Firefox** — **Storage** → **Cookies** → `https://game.skport.com`. If `.skport.com` is listed, check it too.
3. Copy the value of `ACCOUNT_TOKEN`. JavaScript’s `document.cookie` cannot read this HttpOnly cookie.
4. Replace the sample value after `ACCOUNT_TOKEN=` below. Keep the name, equals sign, and trailing semicolon on one line. Omit quotes, the `Cookie:` prefix, and any other cookies.

   ```text
   ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;
   ```

5. Put the line inside the `token` string in the script. To use Script Properties, open **Project Settings → Script Properties → Add script property**, name it `token`, paste the entire line as its value, and save.
6. Run `main` and check each game’s execution log. `OK` and “Already checked in” both indicate success.

If the cookie is missing, confirm you are signed in and have selected the SKPORT domain, then reload. If authentication fails across games, sign in again and update the cookie. If one game fails, check its linked character and server.

<details>
<summary><b>SKPORT settings</b></summary>

1. **token** → `ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;`

2. **endfield / server**

   `endfield: true` uses `server`. Use `2` for Asia or `3` for the Americas/Europe. Omit `server` for all linked Endfield roles. Arrays such as `[2]`, `[3]`, or `[2, 3]` override `server`. Set `endfield` to `false` or omit it to disable Endfield.

3. **arknights**

   Whether to enable auto check in for **Arknights**. If you want, set it to true. If not, please set it to false, or delete this line. If the account has no linked UID, set it to false or delete the line.

4. **accountName / language**

   Set `accountName` to your SKPORT or in-game nickname for notifications. `language` sets the language of other SKPORT requests. Check-in requests use English, while logs and notifications use the script’s language. `zh_Hant`, `zh_Hans`, `en`, `ru_RU`, `ja`, `ko`.

</details>

In Apps Script **Project Settings → Script Properties**, use the same names as in the script: `token`, `discordWebhook`, `myDiscordID`, `myTelegramID`, and `telegramBotToken`. Nonblank property values take precedence. The `token` property applies to a single profile. With multiple accounts, set each token in its own `profiles` entry.

Discord and Telegram notifications are enabled by default. A blank webhook or bot token skips notifications and leaves the check-in result intact. A configured bot token also requires a valid Telegram chat ID. Set the corresponding `*_notify` to `false` to disable notifications. Start a chat with your bot before using Telegram.

<details>
<summary><b>discord notify settings (only for <a href="./src/main-discord.gs">Discord version</a>)</b></summary>

```javascript
const discord_notify = true;
const myDiscordID = '';
const discordWebhook = ""
```

1. **discord_notify**

   Whether to enable Discord notify.
   If you want to enable auto check-in notify, set it to true. If not, please set it to false.

2. **myDiscordID** - Please enter your Discord user ID.

   Whether you want to be ping when there is an unsuccessful check-in.
   Copy your Discord user ID which like `23456789012345678` and fill it in "quotes".
   You can refer to [this article](https://support.discord.com/hc/en-us/articles/206346498) to find your Discord user ID.
   If you don't want to be pinged, leave the "quotes" empty.

3. **discordWebhook** - Please enter the Discord webhook for the server channel to send notify.

   You can refer to [this article](https://support.discord.com/hc/en-us/articles/228383668) to create a Discord webhook.
   Once you have finished creating the Discord webhook, you will receive your Discord webhook URL, which like `https://discord.com/api/webhooks/1234567890987654321/PekopekoPekopekoPekopeko06f810494a4dbf07b726924a5f60659f09edcaa1`.
   Copy the webhook URL and paste it in "quotes".

</details>

<details>
<summary><b>telegram notify settings (only for <a href="./src/main-telegram.gs">Telegram version</a>)</b></summary>

```javascript
const telegram_notify = true
const myTelegramID = "1XXXXXXX0"
const telegramBotToken = ""
```

1. **telegram_notify**

   Whether to enable Telegram notify.
   If you want to enable auto check in notify, set it to true. If not, please set it to false.

2. **myTelegramID** - Please enter your Telegram ID.

   Use the `/getid` command to find your Telegram user ID by messaging [@IDBot](https://t.me/myidbot).
   Copy your Telegram ID which like `123456780` and fill it in "quotes".

3. **telegramBotToken** - Please enter your Telegram Bot Token.

   Use the `/newbot` command to create a new bot on Telegram by messaging [@BotFather](https://t.me/botfather).
   Once you have finished creating the bot, you will receive your Telegram Bot Token, which like `110201543:AAHdqTcvCH1vGWJxfSeofSAs0K5PALDsaw`.
   Copy your Telegram Bot Token and fill it in "quotes".
   For more detailed instructions, you can refer to [this article](https://core.telegram.org/bots/features#botfather).

</details>

## Demo

```text
Scallion's automatic check-in is complete
Endfield: Already checked in

Arknights: OK
```

<details>
<summary><b>Single SKPORT account auto check-in with Discord notification and ping.</b></summary>

```javascript
const profiles = [
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;",
    endfield: true,
    arknights: true,
    language: 'en',
    accountName: 'Scallion'
  }
];

const discord_notify = true;
const myDiscordID = 'YOUR_DISCORD_USER_ID';
const discordWebhook = ""
```

</details>

<details>
<summary><b>Two SKPORT accounts auto check-in with Telegram notification.</b></summary>

```javascript
const profiles = [
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;",
    endfield: false,
    arknights: true,
    language: 'en',
    accountName: 'Example account A'
  },
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3407;",
    endfield: [2],
    arknights: false,
    language: 'en',
    accountName: 'Example account B'
  }
];

const telegram_notify = true
const myTelegramID = "1XXXXXXX0"
const telegramBotToken = ""
```

</details>

## Development

Run the offline tests with Node.js 18 or newer. They simulate Apps Script and the SKPORT responses, and need no account or network:

```bash
node --test test/main.test.js
```

The tests cannot cover Google authorization, triggers or real rewards. See [REVIEW.md](REVIEW.md) for the verification notes.

## Changelog

- 2026-01-29 Project launched.
- 2026-02-14 Bug fixed with help from Keit (@keit32).
- 2026-12-20 Added six languages and separate Discord and Telegram versions.
- 2026-12-20 Removed support for `SK_OAUTH_CRED_KEY`, `SK_TOKEN_CACHE_KEY`, and `id`. Set `token` when upgrading.

<!-- README layout and reusable setup text adapted from canaria3406/hoyolab-auto-sign (MIT, Copyright (c) 2023 canaria3406). -->
