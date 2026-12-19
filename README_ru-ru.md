<h1 align="center">
    <img width="120" height="120" src="pic/logo.svg" alt=""><br>
    skport-auto-sign
</h1>

<p align="center">
    <img src="https://img.shields.io/github/license/canaria3406/skport-auto-sign?style=flat-square" alt="">
    <img src="https://img.shields.io/github/stars/canaria3406/skport-auto-sign?style=flat-square" alt="">
    <br><a href="./README_zh-tw.md">繁體中文</a>　<a href="./README_zh-cn.md">简体中文</a>　<a href="./README.md">English</a>　<b>Русский</b>　<a href="./README_ja-jp.md">日本語</a>　<a href="./README_ko-kr.md">한국어</a>
</p>

Скрипт автоматических отметок SKPORT позволяет получать около 260 единиц валюты в месяц. Даже небольшая награда пригодится.\
Поддерживает Arknights: Endfield, Arknights и несколько аккаунтов.

## Преимущества

- **Легковесность** - скрипт требует минимальной настройки и содержит около 350 строк кода.
- **Безопасность** - скрипт можно самостоятельно развернуть в Google Apps Script, не беспокоясь об утечке данных.
- **Бесплатность** - Google Apps Script в настоящее время является бесплатным сервисом.
- **Простота** - скрипт может запускаться без браузера и автоматически уведомит вас через Discord или Telegram.

## Установка

1. Перейдите в [Google Apps Script](https://script.google.com/home/start) и создайте новый проект с вашим пользовательским именем.
2. Выберите редактор и вставьте код( [Версия Discord](./src/main-discord_ru-ru.gs) / [Версия Telegram](./src/main-telegram_ru-ru.gs) ). Обратитесь к приведенным ниже инструкциям, чтобы настроить конфигурационный файл и сохранить его.
3. Выберите "main" и нажмите кнопку "Выполнить" наверху.
   Предоставьте необходимые разрешения и подтвердите правильность конфигурации (выполнение начато > завершено).
4. Нажмите кнопку "Триггеры" с левой стороны и добавьте новый триггер.\
   Выберите функцию: main\
   Выберите источник мероприятия: триггер по времени\
   Выберите тип триггера: по дням\
   Выберите время: рекомендуется выбирать любое не пиковое время с 09:00 до 15:00.

Перед заменой старого скрипта сохраните настройки. `SK_OAUTH_CRED_KEY`, `SK_TOKEN_CACHE_KEY` и `id` больше не поддерживаются. Получите токен аккаунта SKPORT по инструкции ниже и заполните `token`. Оставьте одну функцию `main` на проект.

## Конфигурация

```javascript
const profiles = [
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;",
    endfield: true, // true, false, [2] (Asia), [3] (Americas/Europe)
    arknights: false, // Taiwan server verified only
    server: "2", // Asia=2 Americas/Europe=3
    language: "ru_RU", // english=en 日本語=ja 繁體中文=zh_Hant 简体中文=zh_Hans 한국어=ko Русский=ru_RU
    accountName: "Ваше имя"
  }
];
```

* Замените пример `token` собственным cookie по инструкции ниже.
* В свойствах скрипта можно сохранить `token`, `discordWebhook`, `myDiscordID`, `telegramBotToken` и `myTelegramID`. Свойства имеют приоритет. При их использовании оставьте соответствующие значения в коде пустыми (`""`).
* Для нескольких аккаунтов задайте свой cookie в поле `token` каждого профиля.

> [!IMPORTANT]
> SKPORT использует cookie HttpOnly. Скопируйте `ACCOUNT_TOKEN` вручную.\
> Не публикуйте cookie в коде, снимках экрана и обсуждениях и не делитесь скриптами с данными доступа.

**Как получить `token`**

Поле `token` использует cookie `ACCOUNT_TOKEN` аккаунта SKPORT.

1. Войдите на [страницу отметки Endfield](https://game.skport.com/endfield/sign-in) в браузере на компьютере и проверьте, что выбран нужный аккаунт. Перед первым запуском рекомендуется отметиться вручную.
2. Нажмите `F12` или выберите «Исследовать элемент», затем откройте список cookie.
   - **Chrome / Edge** — **Application** (при необходимости нажмите `»`) → **Storage** → **Cookies** → `https://game.skport.com` или `.skport.com`.
   - **Firefox** — **Storage** → **Cookies** → `https://game.skport.com`. Если виден домен `.skport.com`, проверьте и его.
3. Скопируйте значение `ACCOUNT_TOKEN`. Такой cookie HttpOnly недоступен через `document.cookie`.
4. Замените пример после `ACCOUNT_TOKEN=` скопированным значением. Сохраните имя, знак равенства и точку с запятой в одной строке. Не добавляйте кавычки, префикс `Cookie:` или другие cookie.

   ```text
   ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;
   ```

5. Вставьте строку в поле `token` в скрипте. Для свойства скрипта откройте «Настройки проекта → Свойства скрипта → Добавить свойство», укажите имя `token`, вставьте всю строку в значение и сохраните.
6. Запустите `main` и проверьте журнал каждой игры. `OK` и сообщение об уже выполненной отметке означают успех.

Если cookie не найден, проверьте вход и выбранный домен SKPORT, затем обновите страницу. При ошибке входа в нескольких играх войдите заново и обновите cookie. При сбое одной игры проверьте персонажа и сервер.

<details>
<summary><b>Настройки SKPORT</b></summary>

1. **token** → `ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;`

2. **endfield / server**

   При `endfield: true` используется `server`. `2` — Азия, `3` — Америка и Европа. Без `server` выбираются все привязанные персонажи. Массивы `[2]`, `[3]` или `[2, 3]` имеют приоритет над `server`. Чтобы отключить игру, укажите `false` или уберите `endfield`.

3. **arknights**

   Для автоматической отметки в **Arknights** укажите `true`. Если UID не привязан или отметка не нужна, укажите `false` или удалите строку.

4. **accountName / language**

   В `accountName` укажите псевдоним для уведомлений. Параметр Параметр `language` задаёт язык остальных запросов к SKPORT. Запросы отметки используют английский язык, а журнал и уведомления — язык скрипта. `zh_Hant`, `zh_Hans`, `en`, `ru_RU`, `ja`, `ko`.

</details>

В настройках проекта Apps Script можно добавить свойства `token`, `discordWebhook`, `myDiscordID`, `myTelegramID` и `telegramBotToken`. Непустое свойство имеет приоритет над значением в коде. Свойство `token` применяется только к одному профилю. Для нескольких аккаунтов заполните токен каждого в `profiles`.

Уведомления Discord и Telegram включены по умолчанию. Пустой вебхук или токен бота отключает отправку уведомлений. Для заданного токена бота требуется действительный ID чата. Для отключения уведомлений установите `*_notify` в `false`. Перед использованием Telegram начните чат с ботом.

<details>
<summary><b>Настройки уведомления discord (только для <a href="./src/main-discord_ru-ru.gs">Discord версии</a>)</b></summary>

```javascript
const discord_notify = true;
const myDiscordID = '';
const discordWebhook = ""
```

1. **discord_notify**

   Включение уведомлений Discord.\
   Если вы хотите включить автоматическое уведомление о сборе наград, установите для него значение true. Если нет, установите для него значение false.

2. **myDiscordID** - Введите свой user ID от Discord.

   Если вы хотите получать упоминание при неудачном сборе наград, скопируйте свой ID Discord, который выглядит как "23456789012345678", и вставьте его в "кавычки".\
   Вы можете обратиться к [этой статье](https://support.discord.com/hc/en-us/articles/206346498), чтобы найти свой ID Discord.\
   Если вам не нужны упоминания, оставьте "кавычки" пустыми.

3. **discordWebhook** - Введите вебхук Discord для канала сервера для отправки уведомления.

   Вы можете обратиться к [этой статье](https://support.discord.com/hc/en-us/articles/228383668) для создания вебхука Discord.
   Как только вы закончите создание вебхук Discord, вы получите URL-адрес вашего Discord вебхука, который выглядит как `https://discord.com/api/webhooks/1234567890987654321/PekopekoPekopekoPekopeko06f810494a4dbf07b726924a5f60659f09edcaa1`.
   Скопируйте URL-адрес вебхука и вставьте его в "кавычки".

</details>

<details>
<summary><b>Настройка уведомлений Telegram (только для <a href="./src/main-telegram_ru-ru.gs">Telegram версии</a>)</b></summary>

```javascript
const telegram_notify = true
const myTelegramID = "1XXXXXXX0"
const telegramBotToken = ""
```

1. **telegram_notify**

   Включение уведомлений Telegram.\
   Если вы хотите включить автоматическое уведомление о сборе наград, установите для нее значение true. Если нет, установите для него значение false.

2. **myTelegramID** - Введите свой Telegram ID.

   Используйте команду `/getid`, чтобы найти свой идентификатор пользователя Telegram, отправив сообщение [@IDBot](https://t.me/myidbot).
   Скопируйте свой ID Telegram, который выглядит как "123456780", и вставьте его в "кавычки".

3. **telegramBotToken** - Введите свой токен Telegram-бота.

   Используйте команду `/newbot`, чтобы создать нового бота в Telegram, отправив сообщение [@BotFather](https://t.me/botfather).
   Как только вы закончите создание бота, вы получите свой токен Telegram-бота, который выглядит как `110201543:AAHdqTcvCH1vGWJxfSeofSAs0K5PALDsaw`.
   Скопируйте свой токен Telegram-бота и вставьте его в "кавычки".
   Для получения более подробных инструкций, вы можете обратиться к [этой статье](https://core.telegram.org/bots/features#botfather).

</details>

## Примеры

```text
Автоматическая отметка для Сяо Цун завершена
Endfield: Сегодня вы уже отметились

Arknights: OK
```

<details>
<summary><b>Один аккаунт SKPORT с уведомлением в Discord.</b></summary>

```javascript
const profiles = [
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;",
    endfield: true,
    arknights: true,
    language: 'ru_RU',
    accountName: 'Сяо Цун'
  }
];

const discord_notify = true;
const myDiscordID = 'YOUR_DISCORD_USER_ID';
const discordWebhook = ""
```

</details>

<details>
<summary><b>Два аккаунта SKPORT с авто-отметкой и уведомлениями в Telegram.</b></summary>

```javascript
const profiles = [
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;",
    endfield: false,
    arknights: true,
    language: 'ru_RU',
    accountName: 'Пример аккаунта A'
  },
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3407;",
    endfield: [2],
    arknights: false,
    language: 'ru_RU',
    accountName: 'Пример аккаунта B'
  }
];

const telegram_notify = true
const myTelegramID = "1XXXXXXX0"
const telegramBotToken = ""
```

</details>

## Журнал изменений

- 2026-01-29 Проект опубликован.
- 2026-02-14 Исправлена ошибка при содействии Keit (@keit32).
- 2026-12-20 Добавлены шесть языков и отдельные версии для Discord и Telegram.
- 2026-12-20 Удалена поддержка `SK_OAUTH_CRED_KEY`, `SK_TOKEN_CACHE_KEY` и `id`. При обновлении задайте `token`.

<!-- README layout and reusable setup text adapted from canaria3406/hoyolab-auto-sign (MIT, Copyright (c) 2023 canaria3406). -->
