<h1 align="center">
    <img width="120" height="120" src="pic/logo.svg" alt=""><br>
    skport-auto-sign
</h1>

<p align="center">
    <img src="https://img.shields.io/github/license/canaria3406/skport-auto-sign?style=flat-square" alt="">
    <img src="https://img.shields.io/github/stars/canaria3406/skport-auto-sign?style=flat-square" alt="">
    <br><a href="./README_zh-tw.md">繁體中文</a>　<a href="./README_zh-cn.md">简体中文</a>　<a href="./README.md">English</a>　<a href="./README_ru-ru.md">Русский</a>　<a href="./README_ja-jp.md">日本語</a>　<b>한국어</b>
</p>

SKPORT 자동 출석 스크립트입니다. 매월 게임 내 재화를 약 260개 받을 수 있습니다. 조금씩 모을 수 있습니다.\
명일방주: 엔드필드와 명일방주, 여러 계정을 지원합니다.

## 특징
- **가벼움** - 간단한 설정만 필요하며 코드는 약 350줄입니다.
- **보안** - 직접 Google Apps Script에 배포하므로 데이터 유출을 걱정할 필요가 없습니다.
- **무료** - Google Apps Script는 현재 무료로 이용할 수 있습니다.
- **간편함** - 브라우저를 열지 않아도 실행되며 Discord 또는 Telegram으로 자동 알림을 보냅니다.

## 설치
1. [Google Apps Script](https://script.google.com/home/start)에서 원하는 이름으로 새 프로젝트를 만듭니다.
2. 편집기에 코드([Discord 버전](./src/main-discord_ko-kr.gs) / [Telegram 버전](./src/main-telegram_ko-kr.gs))를 붙여 넣고 아래 설명에 따라 설정한 뒤 저장합니다.
3. 상단에서 main을 선택하고 실행 버튼을 클릭합니다.
   필요한 권한을 허용하고 설정이 올바른지 확인합니다(실행 시작 → 실행 완료).
4. 왼쪽에서 트리거를 클릭해 새 트리거를 추가합니다.
   실행할 함수는 main을 선택합니다.
   이벤트 소스는 시간 기반을 선택합니다.
   시간 기반 트리거 유형은 일 단위 타이머를 선택합니다.
   실행 시간은 접속이 적은 오전 9시부터 오후 3시 사이를 권장합니다.

업데이트 전에 설정을 백업하고 이전 스크립트를 교체하세요. `SK_OAUTH_CRED_KEY`, `SK_TOKEN_CACHE_KEY`, `id`는 더 이상 지원하지 않습니다. 아래 안내대로 SKPORT 계정 토큰을 가져와 `token`을 설정하세요. 프로젝트마다 `main` 하나만 유지하세요.

## 설정

```javascript
const profiles = [
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;",
    endfield: true, // true, false, [2] (Asia), [3] (Americas/Europe)
    arknights: false, // Taiwan server verified only
    server: "2", // Asia=2 Americas/Europe=3
    language: "ko", // english=en 日本語=ja 繁體中文=zh_Hant 简体中文=zh_Hans 한국어=ko Русский=ru_RU
    accountName: "내 이름"
  }
];
```

* 아래 방법으로 쿠키를 복사하고 예시의 `token`을 교체하세요.
* `token`, `discordWebhook`, `myDiscordID`, `telegramBotToken`, `myTelegramID`는 스크립트 속성에 저장할 수 있습니다. 속성이 우선 적용됩니다. 속성을 쓸 경우 코드의 해당 값을 `""`로 설정하세요.
* 여러 계정을 사용하는 경우 각 프로필의 `token`에 해당 계정의 쿠키를 설정하세요.

> [!IMPORTANT]
> SKPORT는 HttpOnly 쿠키를 사용합니다. `ACCOUNT_TOKEN`을 직접 복사하세요.\
> 쿠키를 공개 코드, 스크린샷, 게시판에 올리거나 인증 정보가 있는 프로젝트를 공유하지 마세요.

**`token`을 가져오는 방법**

`token`에는 SKPORT 계정의 `ACCOUNT_TOKEN` 쿠키를 사용합니다.

1. 컴퓨터 브라우저에서 [엔드필드 출석 페이지](https://game.skport.com/endfield/sign-in)에 로그인하고 오른쪽 상단에서 계정을 확인하세요. 처음에는 직접 한 번 출석하는 것이 좋습니다.
2. `F12`를 누르거나 마우스 오른쪽 버튼으로 **검사**를 선택해 쿠키 목록을 엽니다.
   - **Chrome / Edge** — **Application**(보이지 않으면 `»` 펼치기) → **Storage** → **Cookies** → `https://game.skport.com` 또는 `.skport.com`.
   - **Firefox** — **저장소**(Storage) → **쿠키** → `https://game.skport.com`. `.skport.com`이 표시되면 그곳도 확인하세요.
3. `ACCOUNT_TOKEN`의 값을 복사하세요. HttpOnly 쿠키는 `document.cookie`로 읽을 수 없습니다.
4. 아래 `ACCOUNT_TOKEN=` 뒤의 예시 값을 복사한 값으로 바꿉니다. 이름, 등호, 세미콜론을 유지하여 한 줄로 작성하세요. 따옴표, `Cookie:` 접두사 또는 다른 쿠키를 추가하지 마세요.

   ```text
   ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;
   ```

5. 이 줄을 코드의 `token` 문자열에 넣으세요. 스크립트 속성을 쓰려면 **프로젝트 설정 → 스크립트 속성 → 스크립트 속성 추가**에서 이름을 `token`으로 지정하고 한 줄 전체를 값에 붙여넣어 저장하세요.
6. `main`을 실행하고 게임별 실행 로그를 확인하세요. `OK`나 이미 출석했다는 메시지는 성공을 뜻합니다.

쿠키가 없으면 로그인 상태와 SKPORT 도메인 선택을 확인하고 새로고침하세요. 여러 게임의 로그인에 실패하면 다시 로그인해 쿠키를 갱신하세요. 한 게임에서만 실패하면 캐릭터와 서버를 확인하세요.

<details>
<summary><b>SKPORT 설정</b></summary>

1. **token** → `ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;`

2. **endfield / server**

   `endfield: true`는 `server` 값을 사용합니다. `2`는 아시아, `3`은 미주/유럽입니다. `server`를 생략하면 연결된 모든 캐릭터가 대상입니다. `[2]`, `[3]`, `[2, 3]`은 `server`보다 우선합니다. `false`로 설정하거나 `endfield`를 생략하면 비활성화됩니다.

3. **arknights**

   **명일방주**의 자동 출석을 사용하려면 `true`로 설정하세요. UID가 연결되어 있지 않거나 사용하지 않으려면 `false`로 설정하거나 이 줄을 삭제하세요.

4. **accountName / language**

   `accountName`은 알림에 표시할 닉네임입니다. `language`는 다른 SKPORT 요청의 언어입니다. 출석 요청은 영어를 사용하며, 로그와 알림은 스크립트 언어로 표시합니다. `zh_Hant`, `zh_Hans`, `en`, `ru_RU`, `ja`, `ko`.

</details>

Apps Script의 프로젝트 설정에서 `token`, `discordWebhook`, `myDiscordID`, `myTelegramID`, `telegramBotToken`을 스크립트 속성으로 설정할 수 있습니다. 비어 있지 않은 속성 값이 코드의 값보다 우선합니다. `token` 속성은 단일 프로필에 적용됩니다. 여러 계정은 `profiles`에서 각각 토큰을 설정하세요.

Discord 및 Telegram 알림은 기본적으로 켜져 있습니다. 웹훅 또는 봇 토큰이 비어 있으면 알림을 건너뛰고 출석은 정상 처리합니다. 봇 토큰을 설정하면 유효한 채팅 ID가 필요합니다. 해당 `*_notify`를 `false`로 설정하면 알림이 꺼집니다. Telegram을 사용하기 전에 봇과 대화를 시작하세요.

<details>
<summary><b>Discord 알림 설정(<a href="./src/main-discord_ko-kr.gs">Discord 버전</a> 전용)</b></summary>

```javascript
const discord_notify = true;
const myDiscordID = '';
const discordWebhook = ""
```

1. **discord_notify**

   Discord 알림 사용 여부를 설정합니다.
   출석 알림을 받으려면 true, 받지 않으려면 false로 설정합니다.

2. **myDiscordID** - Discord 사용자 ID를 입력합니다.

   자동 출석 실패 시 멘션을 받을지 설정합니다.
   `23456789012345678`과 같은 ID를 복사해 따옴표 안에 붙여 넣습니다.
   ID를 찾는 방법은 [여기](https://support.discord.com/hc/ko/articles/206346498)를 참고하세요.
   멘션을 원하지 않으면 따옴표 안을 비워 둡니다.

3. **discordWebhook** - 알림을 받을 채널의 Discord 웹훅을 입력합니다.

   [안내 문서](https://support.discord.com/hc/ko/articles/228383668)를 참고해 웹훅을 만듭니다.
   웹훅을 만들면 URL이 발급됩니다.
   URL을 복사해 따옴표 안에 붙여 넣습니다.

</details>

<details>
<summary><b>Telegram 알림 설정(<a href="./src/main-telegram_ko-kr.gs">Telegram 버전</a> 전용)</b></summary>

```javascript
const telegram_notify = true
const myTelegramID = "1XXXXXXX0"
const telegramBotToken = ""
```

1. **telegram_notify**

   Telegram 알림 사용 여부를 설정합니다.
   출석 알림을 받으려면 true, 받지 않으려면 false로 설정합니다.

2. **myTelegramID** - Telegram 사용자 ID를 입력합니다.

   [@IDBot](https://t.me/myidbot)에 `/getid`를 보내 사용자 ID를 확인합니다.
   `123456780`과 같은 ID를 복사해 따옴표 안에 붙여 넣습니다.

3. **telegramBotToken** - Telegram 봇 토큰을 입력합니다.

   [@BotFather](https://t.me/botfather)에 `/newbot`을 보내 새 봇을 만듭니다.
   봇 생성이 완료되면 토큰이 발급됩니다.
   토큰을 복사해 따옴표 안에 붙여 넣습니다.
   자세한 내용은 [안내 문서](https://core.telegram.org/bots/features#botfather)를 참고하세요.

</details>

## 실행 예시

```text
샤오충의 자동 출석이 완료되었습니다
엔드필드: 오늘은 이미 출석했습니다

명일방주: OK
```

<details>
<summary><b>계정 하나로 자동 출석하고 Discord 알림과 멘션 받기</b></summary>

```javascript
const profiles = [
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;",
    endfield: true,
    arknights: true,
    language: 'ko',
    accountName: '샤오충'
  }
];

const discord_notify = true;
const myDiscordID = 'YOUR_DISCORD_USER_ID';
const discordWebhook = ""
```

</details>

<details>
<summary><b>계정 두 개로 자동 출석하고 Telegram 알림 받기</b></summary>

```javascript
const profiles = [
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;",
    endfield: false,
    arknights: true,
    language: 'ko',
    accountName: '예시 계정 A'
  },
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3407;",
    endfield: [2],
    arknights: false,
    language: 'ko',
    accountName: '예시 계정 B'
  }
];

const telegram_notify = true
const myTelegramID = "1XXXXXXX0"
const telegramBotToken = ""
```

</details>

## 변경 기록

- 2026-01-29 프로젝트 공개.
- 2026-02-14 버그 수정. Keit(@keit32)님의 도움에 감사드립니다.
- 2026-12-20 6개 언어를 추가하고 Discord와 Telegram 버전을 분리했습니다.
- 2026-12-20 `SK_OAUTH_CRED_KEY`, `SK_TOKEN_CACHE_KEY`, `id` 지원을 종료했습니다. 업데이트 시 `token`을 설정하세요.

<!-- README layout and reusable setup text adapted from canaria3406/hoyolab-auto-sign (MIT, Copyright (c) 2023 canaria3406). -->
