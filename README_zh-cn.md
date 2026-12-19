<h1 align="center">
    <img width="120" height="120" src="pic/logo.svg" alt=""><br>
    skport-auto-sign
</h1>

<p align="center">
    <img src="https://img.shields.io/github/license/canaria3406/skport-auto-sign?style=flat-square" alt="">
    <img src="https://img.shields.io/github/stars/canaria3406/skport-auto-sign?style=flat-square" alt="">
    <br><a href="./README_zh-tw.md">繁體中文</a>　<b>简体中文</b>　<a href="./README.md">English</a>　<a href="./README_ru-ru.md">Русский</a>　<a href="./README_ja-jp.md">日本語</a>　<a href="./README_ko-kr.md">한국어</a>
</p>

SKPORT 自动签到 script，每月约可自动领取260石，堪比蚊子腿。\
支持明日方舟：终末地及明日方舟，支持多账号。

## 特色
- **轻巧** - 仅需少量的设置即可运行，代码仅约350行
- **安全** - 自行部署至Google Apps Script，不必担心数据泄露的问题
- **免费** - Google Apps Script目前是免费使用的佛心服务
- **简单** - 无须电脑浏览器即可自动帮你签到，并由 Discord 或 Telegram 自动通知

## 配置
1. 进入[Google Apps Script](https://script.google.com/home/start)，新增项目，名称可自订。
2. 选择编辑器，粘贴代码( [Discord版](./src/main-discord_zh-cn.gs) / [Telegram版](./src/main-telegram_zh-cn.gs) )，并参考下述说明配置config文件，完成后保存。
3. 在上方选择main、点击上方的[**执行**]，并授予权限，确认配置是否正确(开始执行>执行完毕)。
4. 在左侧选择触发条件，新增触发条件
   选择您要执行的功能: main
   选择活动来源: 时间驱动
   选择时间型触发条件类型: 日计时器
   选择时段: 自行选择，建议选择0900~1500之离峰任意时段

升级前请备份配置，再替换旧脚本。`SK_OAUTH_CRED_KEY`、`SK_TOKEN_CACHE_KEY` 和 `id` 已不再支持，请按下文重新获取 SKPORT 账号令牌并设置 `token`。 每个项目仅保留一份 `main`。

## config文件设置

```javascript
const profiles = [
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;",
    endfield: true, // true, false, [2] (Asia), [3] (Americas/Europe)
    arknights: false, // Taiwan server verified only
    server: "2", // Asia=2 Americas/Europe=3
    language: "zh_Hans", // english=en 日本語=ja 繁體中文=zh_Hant 简体中文=zh_Hans 한국어=ko Русский=ru_RU
    accountName: "你的名字"
  }
];
```

* 请将示例中的 `token` 换成自己的 Cookie，获取方式见下方。
* 可在脚本属性中保存 `token`、`discordWebhook`、`myDiscordID`、`telegramBotToken` 和 `myTelegramID`。脚本优先读取属性，使用属性时可将代码中的对应值设为 `""`。
* 多账号请在各自的 `token` 中填写对应的 Cookie。

> [!IMPORTANT]
> SKPORT 使用 HttpOnly Cookie。请手动复制 `ACCOUNT_TOKEN`。\
> 请勿将 Cookie 贴到公开代码、截图或讨论区，也不要共享含有凭据的脚本项目。

**如何获取 `token`**

`token` 使用 SKPORT 账号的 `ACCOUNT_TOKEN` Cookie。

1. 在电脑浏览器登录[终末地签到页面](https://game.skport.com/endfield/sign-in)，确认右上角是要签到的账号。首次使用建议手动签到一次。
2. 按 `F12` 或右键选择「检查」，打开 Cookie 列表。
   - **Chrome / Edge** — 「应用程序」（Application，若未显示请展开 `»`）→「存储」→ Cookies → `https://game.skport.com` 或 `.skport.com`。
   - **Firefox** — 「存储」（Storage）→ Cookies → `https://game.skport.com`。若列表有 `.skport.com`，也可在那里查找。
3. 复制 `ACCOUNT_TOKEN` 的值。它是 HttpOnly Cookie，`document.cookie` 无法读取。
4. 用复制的值替换下面 `ACCOUNT_TOKEN=` 后的示例值。保留名称、等号和半角分号，整串写成一行。不要添加引号、`Cookie:` 前缀或其他 Cookie。

   ```text
   ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;
   ```

5. 将这一行填入代码中的 `token` 字符串。如使用脚本属性，在「项目设置 → 脚本属性 → 添加脚本属性」中创建 `token`，将整行设为属性值并保存。
6. 执行 `main`，查看各游戏的运行日志。`OK` 或「已经签到过了」均表示成功。

找不到该字段时，请确认已登录并选择 SKPORT 域名，然后刷新页面。若多款游戏登录失败，请重新登录并更新 Cookie。若仅一款失败，请先检查对应的角色和服务器。

<details>
<summary><b>SKPORT 设置</b></summary>

1. **token** → `ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;`

2. **endfield / server**

   `endfield: true` 使用 `server`。`2` 是亚洲服，`3` 是美洲／欧洲服。省略 `server` 时签到所有绑定角色。`[2]`、`[3]` 或 `[2, 3]` 直接指定服务器，优先于 `server`。设置 `false` 或省略 `endfield` 即可关闭。

3. **arknights**

   是否要进行 **明日方舟** 的自动签到。若要进行自动签到则为 true，若不要请填入 false，或删除此行。若未游玩或未绑定 UID，请填写 false，或删除此行。

4. **accountName / language**

   `accountName` 请填写 SKPORT 昵称或游戏内昵称，供通知使用。`language` 指定其他 SKPORT 请求使用的语言。签到请求固定使用英语，日志和通知仍使用所选脚本的语言。 `zh_Hant`, `zh_Hans`, `en`, `ru_RU`, `ja`, `ko`.

</details>

在 Apps Script 的「项目设置 → 脚本属性」可以添加同名属性 `token`、`discordWebhook`、`myDiscordID`、`myTelegramID` 或 `telegramBotToken`。非空属性值优先，未设置时使用代码中的值。单账号可以使用 `token` 属性。多账号请在各自的 `profiles` 项目中填写令牌。

Discord 和 Telegram 通知默认开启。Webhook 或 Bot Token 留空时会跳过通知，签到照常执行。填写 Bot Token 后也要填写有效的 Telegram ID。可把对应的 `*_notify` 设为 `false` 关闭通知。使用 Telegram 前请先打开与机器人的对话。

<details>
<summary><b>discord 通知设置 (适用于 <a href="./src/main-discord_zh-cn.gs">Discord版</a>)</b></summary>

```javascript
const discord_notify = true;
const myDiscordID = '';
const discordWebhook = ""
```

1. **discord_notify**

   是否要进行Discord的自动签到通知。
   若要进行自动签到通知则为true，若不要请填入false。

2. **myDiscordID** - 请填入自己的 Discord ID

   如果希望在执行失败时被tag，请填入自己的 Discord ID。
   你的 Discord ID 看起来会像`23456789012345678`，复制ID并填入"引号内"即可。
   Discord ID 取得方法可参考[此篇文章](https://www.tech-girlz.com/2022/02/discord-user-id-user-link.html)。
   若您不希望被tag，请让"引号内"保持空白。

3. **discordWebhook** - 请填入发送通知的服务器频道之 Discord Webhook

   Discord Webhook 建立方式可参考[此篇文章](https://help.tumblr.com/hc/zh-hk/articles/4421081082775-Discord-Webhook)。
   当你建立 Discord Webhook 后，您会取得 Discord Webhook 网址，看起来会像`https://discord.com/api/webhooks/1234567890987654321/PekopekoPekopekoPekopeko06f810494a4dbf07b726924a5f60659f09edcaa1`。
   复制 Webhook 网址 并填入"引号内"即可。

</details>

<details>
<summary><b>telegram 通知设置 (适用于 <a href="./src/main-telegram_zh-cn.gs">Telegram版</a>)</b></summary>

```javascript
const telegram_notify = true
const myTelegramID = "1XXXXXXX0"
const telegramBotToken = ""
```

1. **telegram_notify**

   是否要进行Telegram的自动签到通知。若要进行自动签到通知则为true，若不要请填入false。

2. **myTelegramID** - 请填入您的 Telegram ID.

   向 [@IDBot](https://t.me/myidbot) 发送 `/getid` 指令以取得您的 Telegram ID，
   你的 Telegram ID 看起来会像`123456780`，复制并填入"引号内"即可。

3. **telegramBotToken** - 请填入您的 Telegram Bot Token.

   向 [@BotFather](https://t.me/botfather) 发送 `/newbot` 指令以建立新的 Telegram Bot。
   当你建立 Telegram Bot 后，您会取得 Telegram Bot Token，看起来会像`110201543:AAHdqTcvCH1vGWJxfSeofSAs0K5PALDsaw`。
   复制Token并填入"引号内"即可。
   你可以参考[此篇文章](https://core.telegram.org/bots/features#botfather)以获得更详细的说明。

</details>

## Demo

```text
小葱 的自动签到任务已完成
终末地: 你已经签到过了~

明日方舟: OK
```

<details>
<summary><b>示例 单账号自动签到、进行 Discord 通知、进行 Discord tag</b></summary>

```javascript
const profiles = [
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;",
    endfield: true,
    arknights: true,
    language: 'zh_Hans',
    accountName: '小葱'
  }
];

const discord_notify = true;
const myDiscordID = 'YOUR_DISCORD_USER_ID';
const discordWebhook = ""
```

</details>

<details>
<summary><b>示例 双账号自动签到、进行 Telegram 通知</b></summary>

```javascript
const profiles = [
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;",
    endfield: false,
    arknights: true,
    language: 'zh_Hans',
    accountName: '示例账号 A'
  },
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3407;",
    endfield: [2],
    arknights: false,
    language: 'zh_Hans',
    accountName: '示例账号 B'
  }
];

const telegram_notify = true
const myTelegramID = "1XXXXXXX0"
const telegramBotToken = ""
```

</details>

## Changelog

- 2026-01-29 项目公开
- 2026-02-14 修复错误，感谢 Keit（@keit32）的协助
- 2026-12-20 补齐六种语言，分为 Discord 与 Telegram 版本。
- 2026-12-20 移除旧版 `SK_OAUTH_CRED_KEY`、`SK_TOKEN_CACHE_KEY` 和 `id`，升级时请重新设置 `token`。

<!-- README layout and reusable setup text adapted from canaria3406/hoyolab-auto-sign (MIT, Copyright (c) 2023 canaria3406). -->
