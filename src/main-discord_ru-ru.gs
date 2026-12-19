const profiles = [
  {
    token: "ACCOUNT_TOKEN=CANARIAXXXXXXXXXXX3406;",
    endfield: true,
    arknights: false,
    server: "2",
    language: "ru_RU",
    accountName: "Ваше имя"
  }
];

const discord_notify = true
const myDiscordID = ""
const discordWebhook = ""

/** Выше приведены настройки. Инструкции по настройке см. на https://github.com/canaria3406/skport-auto-sign **/
/** Ниже приведён код скрипта. Пожалуйста, не изменяйте его. **/

const gameNames = { endfield: 'Endfield', arknights: 'Arknights' };

const originSK = 'https://zonai.skport.com';
const bindingPath = '/api/v1/game/player/binding';
const attendance = {
  endfield: '/web/v1/game/endfield/attendance',
  arknights: '/api/v1/game/attendance'
};
// zonai codes for a rejected cred or sign token, usually sent with HTTP 401.
const sessionCodes = [10000, 10002, 10003];
const browserAgent = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:147.0) Gecko/20100101 Firefox/147.0';

function setting_(property, fallback) {
  return String(property ?? '').trim() || String(fallback ?? '').trim();
}

function accountToken_(value) {
  const match = String(value ?? '').trim().match(/^ACCOUNT_TOKEN=([^;\s"']+);$/);
  if (!match) return '';
  try {
    return decodeURIComponent(match[1]);
  } catch (_) {
    return '';
  }
}

// Only locally constructed diagnostics may reach logs or notifications.
class CheckInError extends Error {}

function diagnostic_(error) {
  return error instanceof CheckInError ? error.message : 'Непредвиденная ошибка';
}

function request_(url, headers, payload) {
  const options = { method: payload === undefined ? 'get' : 'post', headers: Object.assign({}, headers),
    followRedirects: false, muteHttpExceptions: true };
  if (payload) {
    options.contentType = 'application/json';
    options.payload = payload;
  } else if (payload !== undefined) {
    // SKPORT answers HTTP 400 to a POST without Content-Type, even with an empty body.
    options.headers['Content-Type'] = 'application/json';
  }
  try {
    const response = UrlFetchApp.fetch(url, options);
    return { status: response.getResponseCode(), text: response.getContentText() };
  } catch (_) {
    throw new CheckInError('Ошибка сети');
  }
}

function api_(url, headers, payload) {
  const res = request_(url, headers, payload);
  let result;
  try {
    result = JSON.parse(res.text);
  } catch (_) {}
  const ok = res.status >= 200 && res.status < 300;
  if (result && typeof result === 'object' && !Array.isArray(result)) {
    if (ok) return result;
    // Error bodies carry business codes (e.g. HTTP 401 + code 10002). Code 0 outside 2xx is never success.
    if ((Number.isInteger(result.code) && result.code !== 0) ||
        (Number.isInteger(result.status) && result.status !== 0)) {
      result.httpStatus = res.status;
      return result;
    }
  }
  throw new CheckInError(ok ? 'Некорректный ответ API' : 'HTTP ' + res.status);
}

function bytesToHex_(bytes) {
  return Array.from(bytes, b => (b & 255).toString(16).padStart(2, '0')).join('');
}

function signedRequest_(session, path, body, role) {
  const timestamp = String(Math.floor(Date.now() / 1000));
  const fields = { platform: '3', timestamp, dId: '', vName: '1.0.0' };
  const headers = {
    platform: fields.platform, timestamp, vName: fields.vName,
    // Attendance POST replies use English for duplicate detection. User output stays localized.
    cred: session.cred, 'sk-language': body !== undefined && (path === attendance.endfield || path === attendance.arknights)
      ? 'en' : session.language,
    'User-Agent': browserAgent, Origin: 'https://game.skport.com', Referer: 'https://game.skport.com/'
  };
  if (role) headers['sk-game-role'] = role;
  if (session.token) {
    const input = path + (body || '') + timestamp + JSON.stringify(fields);
    const hex = bytesToHex_(Utilities.computeHmacSha256Signature(input, session.token));
    headers.sign = bytesToHex_(Utilities.computeDigest(
      Utilities.DigestAlgorithm.MD5, hex, Utilities.Charset.UTF_8));
  }
  return api_(originSK + path, headers, body);
}

function refresh_(session) {
  session.token = '';
  const res = signedRequest_(session, '/web/v1/auth/refresh');
  if (res.code !== 0 || !res.data || !res.data.token) {
    throw new CheckInError('Не удалось обновить сеанс. Получите новые данные аккаунта.');
  }
  session.token = res.data.token;
}

function authenticate_(profile, properties) {
  // The project has one shared token property. Multiple profiles use their own tokens.
  const configuredToken = setting_(profiles.length === 1 ? properties.token : '',
    profile.token ?? profile.account_token);
  if (!configuredToken) throw new CheckInError('Отсутствует token');
  const token = accountToken_(configuredToken);
  if (!token) throw new CheckInError('Неверный формат token. Используйте ACCOUNT_TOKEN=...;');
  let grant;
  try {
    grant = api_('https://as.gryphline.com/user/oauth2/v2/grant', {},
      JSON.stringify({ token, appCode: '6eb76d4e13aa36e6', type: 0 }));
  } catch (error) {
    if (error instanceof CheckInError && /^HTTP 4/.test(error.message)) {
      throw new CheckInError('Неверный формат токена аккаунта (' + error.message + '). Скопируйте его заново.');
    }
    throw error;
  }
  if (grant.status !== 0 || !grant.data || !grant.data.code) {
    throw new CheckInError('Токен аккаунта отклонён или просрочен' +
      (Number.isInteger(grant.status) ? ' (статус ' + grant.status + ')' : '') + '. Обновите token.');
  }
  const auth = api_(originSK + '/web/v1/user/auth/generate_cred_by_code', { platform: '3' },
    JSON.stringify({ code: grant.data.code, kind: 1 }));
  if (auth.code !== 0 || !auth.data || !auth.data.cred) {
    throw new CheckInError('Не удалось получить данные сеанса');
  }
  const session = { cred: auth.data.cred, token: auth.data.token, language: profile.language || 'ru_RU' };
  if (!session.token) {
    refresh_(session);
    session.refreshed = true;
  }
  return session;
}

function authorized_(session, path, body, role) {
  const result = signedRequest_(session, path, body, role);
  // A session code means the request was rejected before processing, so one signed retry is safe.
  // Never replay a POST after an ambiguous transport failure.
  if (!sessionCodes.includes(result.code) || session.refreshed) return result;
  session.refreshed = true;
  refresh_(session);
  return signedRequest_(session, path, body, role);
}

function numericId_(value) {
  return (typeof value === 'string' || Number.isSafeInteger(value)) && /^[1-9]\d*$/.test(value);
}

function findRoles_(profile, session, endfieldServers) {
  const result = authorized_(session, bindingPath);
  if (sessionCodes.includes(result.code)) {
    throw new CheckInError('Сеанс отклонён (' + result.code + '). Получите новые данные аккаунта.');
  }
  if (result.code !== 0 || !result.data || !Array.isArray(result.data.list)) {
    throw new CheckInError('Не удалось получить список привязанных персонажей');
  }
  const roles = new Map();
  for (const app of result.data.list) {
    if (!app || !Array.isArray(app.bindingList)) continue;
    for (const link of app.bindingList) {
      if (!link) continue;
      if (app.appCode === 'arknights' && profile.arknights && numericId_(link.uid)) {
        const gameId = numericId_(link.gameId) ? String(link.gameId) : '1';
        roles.set('ak:' + link.uid, { game: 'arknights', id: String(link.uid), gameId });
      }
      if (app.appCode !== 'endfield' || !profile.endfield) continue;
      const candidates = Array.isArray(link.roles) ? link.roles.concat(link.defaultRole) : [link.defaultRole];
      for (const role of candidates) {
        if (!role || !numericId_(role.roleId) || !numericId_(role.serverId)) continue;
        const server = String(role.serverId);
        if (endfieldServers && !endfieldServers.includes(server)) continue;
        roles.set(server + ':' + role.roleId, { game: 'endfield', id: String(role.roleId), server });
      }
    }
  }
  return Array.from(roles.values());
}

// Codes 10001 and 1001 alone do not identify a repeat check-in.
function isRepeat_(res) {
  if (!Number.isInteger(res.code) || res.httpStatus === 401 || res.httpStatus >= 500) return false;
  const message = String(res.message ?? '').normalize('NFKC').trim().replace(/[.!。！~〜]+$/, '').trim();
  return /^(?:please do not sign in again|请勿重复签到)$/i.test(message);
}

// Turns a non-zero attendance response into a local message. Server text is matched, never shown.
function outcome_(res) {
  if (sessionCodes.includes(res.code)) {
    throw new CheckInError('Сеанс отклонён (' + res.code + '). Получите новые данные аккаунта.');
  }
  if (isRepeat_(res)) return 'Сегодня вы уже отметились';
  throw checkInFailure_(res);
}

function checkInFailure_(res) {
  return new CheckInError('Не удалось отметиться' + (Number.isInteger(res.code) ? ' (' + res.code + ')' : ''));
}

// Endfield exposes hasToday. A failed status read is not fatal: the POST result still decides.
function endfieldStatus_(session, header) {
  try {
    const res = authorized_(session, attendance.endfield, undefined, header);
    if (res.code === 0 && res.data && typeof res.data.hasToday === 'boolean') return res.data.hasToday;
  } catch (_) {}
  return null;
}

function checkIn_(session, role) {
  if (role.game === 'arknights') {
    const res = authorized_(session, attendance.arknights,
      JSON.stringify({ uid: role.id, gameId: role.gameId || '1' }));
    if (res.code !== 0) return outcome_(res);
    // Arknights has no status read here, so a success without rewards is not trusted.
    if (!res.data || !Array.isArray(res.data.awards) || !res.data.awards.length) {
      throw new CheckInError('Отметка не подтверждена (награды отсутствуют)');
    }
    return 'OK';
  }
  const header = '3_' + role.id + '_' + role.server;
  if (endfieldStatus_(session, header) === true) return 'Сегодня вы уже отметились';
  const res = authorized_(session, attendance.endfield, '', header);
  if (res.code !== 0) {
    if (!isRepeat_(res)) return outcome_(res);
    if (endfieldStatus_(session, header) === true) return outcome_(res);
    throw checkInFailure_(res);
  }
  const after = endfieldStatus_(session, header);
  if (after === false) throw new CheckInError('Отметка не подтверждена (статус не изменился)');
  return after === null ? 'OK · не удалось повторно проверить статус' : 'OK';
}

function runProfile_(profile, index, properties) {
  const label = String((profile && profile.accountName) || 'Аккаунт ' + (index + 1)).slice(0, 80);
  const lines = [label];
  let failed = false;
  try {
    const ef = profile.endfield;
    let endfieldServers;
    if ((profile.arknights !== undefined && typeof profile.arknights !== 'boolean') ||
        (ef !== undefined && typeof ef !== 'boolean' &&
          !(Array.isArray(ef) && ef.length && ef.every(numericId_)))) {
      throw new CheckInError('Неверные настройки игр');
    }
    if (Array.isArray(ef)) {
      endfieldServers = ef.map(String);
    } else if (ef && profile.server !== undefined) {
      if (!numericId_(profile.server)) throw new CheckInError('Неверные настройки игр');
      endfieldServers = [String(profile.server)];
    }
    if (!profile.arknights && !ef) throw new CheckInError('Игры не выбраны');
    const session = authenticate_(profile, properties);
    const roles = findRoles_(profile, session, endfieldServers);
    for (const game of Object.keys(attendance)) {
      if (!profile[game]) continue;
      if (lines.length > 1) lines.push('');
      const selected = roles.filter(r => r.game === game);
      if (!selected.length) {
        failed = true;
        lines.push(gameNames[game] + ': нет подходящих привязанных персонажей');
        continue;
      }
      selected.forEach((role, i) => {
        const detail = selected.length > 1 ? ' #' + (i + 1) + (role.server ? ' (сервер ' + role.server + ')' : '') : '';
        const prefix = gameNames[game] + detail + ': ';
        try {
          lines.push(prefix + checkIn_(session, role));
        } catch (error) {
          failed = true;
          lines.push(prefix + diagnostic_(error));
        }
      });
    }
  } catch (error) {
    failed = true;
    lines.push(diagnostic_(error));
  }
  if (!failed) lines[0] = 'Автоматическая отметка для ' + label + ' завершена';
  return { failed, text: lines.join('\n') };
}

function notify_(results, properties) {
  const lines = results.map(r => r.text).join('\n\n').split('\n');
  const chunks = [];
  let chunk = '';
  for (const line of lines) {
    if (chunk.length + line.length > 1850) {
      chunks.push(chunk);
      chunk = '';
    }
    chunk += line + '\n';
  }
  if (chunk) chunks.push(chunk);
  const failures = [];
  if (discord_notify) {
    try {
      const url = setting_(properties.discordWebhook, discordWebhook);
      if (!url) return failures;
      const userID = setting_(properties.myDiscordID, myDiscordID);
      if (!/^https:\/\/(?:(?:ptb|canary)\.)?(?:discord|discordapp)\.com\/api\/webhooks\/\d+\/[\w.-]+$/.test(url)) {
        throw new CheckInError('Некорректный вебхук');
      }
      const ping = results.some(r => r.failed) && /^\d+$/.test(userID);
      chunks.forEach((text, i) => {
        const res = request_(url, {}, JSON.stringify({
          username: 'Автоотметка',
          avatar_url: 'https://ermiana.canaria.cc/pic/ef.png',
          content: (ping && !i ? '<@' + userID + '> ' : '') + text,
          allowed_mentions: { parse: [], users: ping ? [userID] : [] }
        }));
        if (res.status < 200 || res.status >= 300) throw new CheckInError('HTTP ' + res.status);
      });
    } catch (error) {
      failures.push('Discord: ' + diagnostic_(error));
    }
  }
  return failures;
}

function main() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) throw new CheckInError('Скрипт уже выполняется');
  try {
    if (!profiles.length) throw new CheckInError('Аккаунты не настроены');
    const properties = PropertiesService.getScriptProperties().getProperties();
    const results = profiles.map((profile, index) => runProfile_(profile, index, properties));
    results.forEach(r => console.log(r.text));
    const failures = notify_(results, properties);
    if (results.some(r => r.failed)) failures.unshift('Проверьте ошибки аккаунтов в журнале выполнения');
    if (failures.length) throw new CheckInError(failures.join('\n'));
    return results;
  } finally {
    lock.releaseLock();
  }
}
