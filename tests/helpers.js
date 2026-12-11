// Shared helpers for the ClausPhone tests.
// Test files use these to open the phone, unlock it, open a game and wait for things to happen.

const http = require('http');
const fs = require('fs');
const path = require('path');

// ---------- tiny web server ----------
// Serves the project folder over http so the tests can load it like a real website.
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
};

function startServer(rootFolder) {
  const root = path.resolve(rootFolder);
  const server = http.createServer((req, res) => {
    let urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (urlPath.endsWith('/')) urlPath += 'index.html';
    const filePath = path.join(root, urlPath);
    // never serve files from outside the project folder
    if (!filePath.startsWith(root + path.sep)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const type = MIME_TYPES[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store' });
      res.end(data);
    });
  });
  // port 0 means "pick any free port"
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const port = server.address().port;
      resolve({
        url: `http://127.0.0.1:${port}/`,
        close: () => new Promise((done) => server.close(() => done())),
      });
    });
  });
}

// ---------- small utilities ----------
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Throws an error (which fails the test) when the condition is false.
function check(condition, message) {
  if (!condition) throw new Error(message);
}

// Tracks every AudioContext a page creates in window.__audioContexts,
// because Krampus Run keeps its AudioContext private.
// This runs inside the browser before the page's own scripts.
function trackAudioContexts() {
  const Original = window.AudioContext;
  if (!Original) return;
  window.__audioContexts = [];
  window.AudioContext = class extends Original {
    constructor(...args) {
      super(...args);
      window.__audioContexts.push(this);
    }
  };
}

// ---------- the phone ----------
// Opens index.html in a fresh browser tab and unlocks the phone like a person would:
// tap "Pick it up", swipe up, type 1226.
// options.trackAudio: true to record AudioContexts (see trackAudioContexts above).
async function openPhone(t, options = {}) {
  const { context } = t;
  if (options.trackAudio) await context.addInitScript(trackAudioContexts);

  const page = await context.newPage();
  t.watchForErrors(page);
  await page.addInitScript(recordInput);
  await page.goto(t.baseUrl + 'index.html');

  // wait until the browser has drawn the page, like a player who can see the phone before tapping it
  await page.waitForFunction(() => performance.getEntriesByType('paint').length > 0);

  await dismissIntro(t, page); // the "Santa lost his phone" card
  await swipeToPasscode(t, page);
  await typePasscode(page);
  await page.waitForFunction(() => window.__NP && !window.__NP.cur);
  return page;
}

// Runs inside the phone page before the page's own scripts. It writes down every tap event
// (pointerdown, pointermove, pointerup, click) that reaches the page, in window.__inputLog.
// The unlock steps use it to tell two problems apart:
//   - the tap or swipe never reached the page (a busy computer can lose input): try once more
//   - the page received it but did nothing (a real bug): fail the test
function recordInput() {
  if (window !== window.top) return; // only the phone page, not the games inside it
  window.__inputLog = [];
  for (const type of ['pointerdown', 'pointermove', 'pointerup', 'click']) {
    // "true" means capture phase: we see the event before any of the page's own handlers can stop it
    window.addEventListener(type, (e) => {
      const target = e.target && e.target.closest ? e.target.closest('[id]') : null;
      window.__inputLog.push({ type, target: target ? target.id : 'page', x: Math.round(e.clientX), y: Math.round(e.clientY), time: Math.round(performance.now()) });
    }, true);
  }
}

// Empties the input log, so the next check only sees the events of the next tap or swipe.
const clearInputLog = (page) => page.evaluate(() => { window.__inputLog.length = 0; });

// Reads the input log (everything the page received since clearInputLog).
const readInputLog = (page) => page.evaluate(() => window.__inputLog.slice()).catch(() => []);

// A short list like "pointerdown on introOk at 642,471, pointerup on introOk at 642,471" for messages.
// Pointer moves are only counted, there can be many of them.
function describeInput(events) {
  const moves = events.filter((e) => e.type === 'pointermove').length;
  const parts = events.filter((e) => e.type !== 'pointermove').map((e) => `${e.type} on ${e.target} at ${e.x},${e.y}`);
  if (moves) parts.push(`${moves} pointermove`);
  return parts.join(', ');
}

// True if the page received a tap or the press/release of a swipe.
// Pointer moves alone don't count: the mouse moving over the page is not a tap.
const receivedPress = (events) => events.some((e) => e.type !== 'pointermove');

// Taps "Pick it up" on the intro card if the card is showing, and checks the card really went away.
// On a very busy computer Chrome sometimes loses a tap: Playwright reports the click as done,
// but no event ever reaches the page. Only in that case do we tap again (and say so in a note).
// If the page did receive the tap and the card stayed open, that is a real bug and the test fails.
async function dismissIntro(t, page) {
  if (!(await page.locator('#intro.on').count())) return;
  // the phone shrinks to fit the window just after it loads; tap only once the button has stopped moving
  await waitForPhoneToSettle(page);
  await waitForStableBox(page, '#introOk');
  await clearInputLog(page);
  await page.click('#introOk');
  if (await introGoneWithin(page, 3000)) return;

  const events = await readInputLog(page);
  if (receivedPress(events)) {
    // the page got the tap; give a slow computer a little longer before calling it a bug
    if (await introGoneWithin(page, 5000)) return;
    const clickOnButton = events.some((e) => e.type === 'click' && e.target === 'introOk');
    if (!clickOnButton) {
      throw new Error(`the tap on "Pick it up" reached the page but did not land as a click on the button (${describeInput(events)}), so the intro card stayed open`);
    }
    throw new Error(`the page received the tap on "Pick it up" (${describeInput(events)}) but the intro card stayed open (the first tap was ignored)`);
  }

  t.log('openPhone: the tap on "Pick it up" was not delivered (no pointer or click event reached the page), tapping again');
  await clearInputLog(page);
  // if the card closed by itself just now, this tap has nothing to press; that's fine, the check below decides
  await page.click('#introOk', { timeout: 3000 }).catch(() => {});
  if (!(await introGoneWithin(page, 10000))) {
    const again = await readInputLog(page);
    const second = receivedPress(again) ? `the page received the second tap (${describeInput(again)}) and ignored it` : 'the second tap was not delivered either';
    throw new Error(`the intro card stayed open: the first tap on "Pick it up" was not delivered and ${second}`);
  }
}

// True if the intro card is hidden within `timeout` ms.
async function introGoneWithin(page, timeout) {
  try {
    await page.locator('#intro').waitFor({ state: 'hidden', timeout });
    return true;
  } catch (e) {
    return false;
  }
}

// Swipes up on the lock screen and checks that the passcode screen appears.
// Same rule as dismissIntro: swipe again only if the swipe never reached the page.
async function swipeToPasscode(t, page) {
  await clearInputLog(page);
  await swipeUp(page);
  if (await passcodeShows(page, 3000)) return;

  const events = await readInputLog(page);
  if (receivedPress(events)) {
    if (await passcodeShows(page, 5000)) return;
    throw new Error(`the page received the swipe up on the lock screen (${describeInput(events)}) but the passcode screen did not appear (the first swipe was ignored; ${await lockScreenState(page)})`);
  }

  t.log('openPhone: the swipe up was not delivered (no pointer event reached the page), swiping again');
  await clearInputLog(page);
  await swipeUp(page);
  if (!(await passcodeShows(page, 10000))) {
    const again = await readInputLog(page);
    const second = receivedPress(again) ? `the page received the second swipe (${describeInput(again)}) and ignored it` : 'the second swipe was not delivered either';
    throw new Error(`the passcode screen did not appear: the first swipe up was not delivered and ${second} (${await lockScreenState(page)})`);
  }
}

// Types 1226 on the passcode keypad and waits for the phone to unlock.
async function typePasscode(page) {
  await clearInputLog(page);
  for (const digit of '1226') await page.click(`#pkeys button:text-is("${digit}")`);
  try {
    await page.waitForSelector('#lock.gone');
  } catch (e) {
    // the keypad buttons have no id of their own, so their taps are logged on "pkeys"
    const taps = (await readInputLog(page)).filter((ev) => ev.type === 'click' && ev.target === 'pkeys').length;
    const title = await page.locator('#ptitle').textContent().catch(() => 'unknown');
    throw new Error(`typed the passcode 1226 but the phone did not unlock: the passcode screen says "${title}" and the page received ${taps} of 4 keypad taps (${await lockScreenState(page)})`);
  }
}

// Drags the mouse up the lock screen like a finger: press low on the screen, move up 250 pixels, let go.
async function swipeUp(page) {
  // the phone shrinks to fit the window just after it loads; measure it once it has stopped changing size
  await waitForPhoneToSettle(page);
  await waitForStableBox(page, '#lock');
  const box = await page.locator('#lock').boundingBox();
  const x = box.x + box.width / 2;
  const y = box.y + box.height * 0.8;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y - 120, { steps: 5 });
  await page.mouse.move(x, y - 250, { steps: 5 });
  await page.mouse.up();
}

// Waits until no CSS transition is running on the page (for example the phone changing size after it loads).
// Endless decorations like the falling snow are CSS animations, not transitions, so they don't count.
async function waitForPhoneToSettle(page) {
  await page.waitForFunction(() => document.getAnimations().every((a) => !(a instanceof CSSTransition) || a.playState !== 'running'));
}

// Waits until an element's position and size are the same in two checks in a row.
async function waitForStableBox(page, selector) {
  let before = null;
  for (let i = 0; i < 40; i++) {
    const box = JSON.stringify(await page.locator(selector).boundingBox());
    if (box === before) return;
    before = box;
    await sleep(50);
  }
}

// True if the passcode screen shows up within `timeout` ms.
async function passcodeShows(page, timeout) {
  try {
    await page.locator('#pass.on').waitFor({ state: 'visible', timeout });
    return true;
  } catch (e) {
    return false;
  }
}

// A short description of the lock screen, for messages when unlocking goes wrong.
function lockScreenState(page) {
  return page.evaluate(() => {
    const on = (id, name) => document.getElementById(id).classList.contains(name);
    return `intro card ${on('intro', 'on') ? 'showing' : 'hidden'}, passcode screen ${on('pass', 'on') ? 'showing' : 'hidden'}, lock screen ${on('lock', 'gone') ? 'gone' : 'showing'}`;
  }).catch(() => 'page not responding');
}

// Which file each game app opens, and the name of its debug hook (window.__KR and so on).
const GAMES = {
  krampus: { file: 'krampus.html', hook: '__KR' },
  elfhop: { file: 'elfhop.html', hook: '__G' },
  rocket: { file: 'rocket.html', hook: '__G' },
  sugar: { file: 'sugarplum.html', hook: '__G' },
  wrap: { file: 'wrapper.html', hook: '__G' },
  nicelist: { file: 'nicelist.html', hook: '__ONL' },
};

// Opens a game app on the phone and returns the game's frame once its debug hook is ready.
async function openGame(page, appId) {
  const game = GAMES[appId];
  await page.evaluate((id) => window.__NP.openById(id), appId);
  let frame = null;
  for (let i = 0; i < 100 && !frame; i++) {
    frame = page.frames().find((f) => f.url().includes('games/' + game.file));
    if (!frame) await sleep(50);
  }
  check(frame, `the ${appId} game never appeared in the phone's frame`);
  await frame.waitForLoadState('load');
  await frame.waitForFunction((hook) => !!window[hook], game.hook);
  // the phone gives the game focus when it finishes loading; wait for that so keys land in the game
  await frame.waitForFunction(() => document.hasFocus());
  return frame;
}

// Opens Krampus Run and starts a run by clicking "Run!" (this leaves keyboard focus inside the game).
async function startKrampus(page) {
  const game = await openGame(page, 'krampus');
  await game.click('#bStart');
  await waitForMode(game, 'play');
  return game;
}

// Makes the current Krampus run safe so a test can't lose by accident:
// obstacles can't hurt the elf and no turn junctions appear.
async function makeKrampusSafe(game) {
  await game.evaluate(() => {
    const S = window.__KR.S;
    S.invT = 1e9;
    S.junction = null;
    S.nextJ = 1e12;
  });
}

// Stops the Krampus game loop from moving the run forward, so state only changes when a test presses keys.
async function freezeKrampusLoop(game) {
  await game.evaluate(() => { window.__manual = true; });
}

// Waits until Krampus Run's S.mode equals the given mode (start, play, pause, caught, over).
async function waitForMode(game, mode, timeout = 3000) {
  try {
    await game.waitForFunction((m) => window.__KR.S.mode === m, mode, { timeout });
  } catch (e) {
    const now = await game.evaluate(() => window.__KR.S.mode).catch(() => 'unknown (game gone)');
    throw new Error(`expected Krampus mode "${mode}" but it stayed "${now}"`);
  }
}

const getMode = (game) => game.evaluate(() => window.__KR.S.mode);

// Puts keyboard focus on the phone page (outside the game) by clicking a volume button, like a player might.
// Pass 'background' to click the empty page next to the phone instead
// (Nice List turns the phone sideways, and the volume buttons can't be clicked then).
async function focusPhone(page, button = '#volup') {
  if (button === 'background') await page.mouse.click(5, 5);
  else await page.click(button);
  const outside = await page.evaluate(() => document.activeElement && document.activeElement.id !== 'frame');
  check(outside, 'clicking the volume button did not move focus out of the game');
}

// Counts keydown events that reach the game, so a test can spot a key being handled twice.
async function countGameKeys(game) {
  await game.evaluate(() => {
    window.__keysSeen = [];
    addEventListener('keydown', (e) => window.__keysSeen.push(e.code), true);
  });
}
const gameKeysSeen = (game) => game.evaluate(() => window.__keysSeen.slice());

module.exports = {
  startServer,
  sleep,
  check,
  openPhone,
  openGame,
  GAMES,
  startKrampus,
  makeKrampusSafe,
  freezeKrampusLoop,
  waitForMode,
  getMode,
  focusPhone,
  countGameKeys,
  gameKeysSeen,
};
