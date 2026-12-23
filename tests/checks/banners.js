// Message banner tests.
// A banner that opens an app when tapped must not show over a running game, because a tap on it closes the game.
// It waits until the player goes home. Banners are triggered with window.NPOD.pushNotif and window.__NP.incoming
// instead of waiting for the phone's own timers.

const { openPhone, openGame, sleep, check } = require('../helpers');

const SCREENS = {
  desktop: null, // the runner's own window
  portrait: { width: 390, height: 664 },
  landscape: { width: 750, height: 342 },
};

// Opens the phone on the given screen, runs `body`, and closes it again.
async function onScreen(t, screen, body) {
  if (!SCREENS[screen]) {
    const page = await openPhone(t);
    await stopOwnMessages(page);
    return body(page);
  }
  const context = await t.browser.newContext({ viewport: SCREENS[screen], hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  try {
    context.setDefaultTimeout(10000);
    // no internet, same as the runner does it
    await context.route(/^https?:\/\/(?!127\.0\.0\.1[:/])/, (route) =>
      route.fulfill({ status: 200, contentType: 'text/css', body: '' }));
    const page = await openPhone({ ...t, context });
    await stopOwnMessages(page);
    await body(page);
  } finally {
    await context.close().catch(() => {});
  }
}

// The phone gets its own message after 12 seconds. This setting turns that off, so only the test's messages arrive.
const stopOwnMessages = (page) => page.evaluate(() => { window.NPOD.S.notifs = false; });

// A real incoming text, the same way the phone's timer makes one. Returns who it was from.
function receiveText(page) {
  return page.evaluate(() => {
    const N = window.NPOD;
    N.S.notifs = true;
    const next = N.INCOMING.findIndex((event) => event[0] === 'text');
    localStorage.setItem('npod.notif.i', String(next));
    window.__NP.incoming();
    N.S.notifs = false;
    return N.INCOMING[next][1];
  });
}

// A made-up message about an app (tapping its banner opens that app).
const push = (page, app, title) => page.evaluate(([a, t]) => window.NPOD.pushNotif({ app: a, title: t, text: 'test message', arg: {} }), [app, title]);

// The title of the banner on screen, or null.
const bannerTitle = (page) => page.evaluate(() =>
  document.getElementById('banner').classList.contains('on') ? document.getElementById('bnT').textContent : null);

async function waitForBanner(page, title) {
  try {
    await page.waitForFunction((t) => document.getElementById('banner').classList.contains('on') && document.getElementById('bnT').textContent === t, title, { timeout: 4000 });
  } catch (e) {
    throw new Error(`expected the banner "${title}", got "${await bannerTitle(page)}"`);
  }
}

async function staysHidden(page, why) {
  // look several times, so a banner that shows up late or only for a moment is seen too
  for (let i = 0; i < 12; i++) {
    const title = await bannerTitle(page);
    check(!title, `${why}: the banner "${title}" is showing`);
    await sleep(100);
  }
}

const goHome = (page) => page.evaluate(() => window.__NP.goHome());
const openApp = (page) => page.evaluate(() => window.__NP.cur);

async function tapBannerOpens(page, app) {
  await page.click('#banner');
  try {
    await page.waitForFunction((a) => window.__NP.cur === a, app, { timeout: 3000 });
  } catch (e) {
    throw new Error(`tapping the banner should open ${app}, the open app is "${await openApp(page)}"`);
  }
}

const tests = [];

for (const screen of Object.keys(SCREENS)) {
  tests.push({
    name: `banners: messages wait during a game, and the newest shows after going home (${screen})`,
    modes: ['http'],
    run: (t) => onScreen(t, screen, async (page) => {
      await openGame(page, 'nicelist');
      const unread = () => page.evaluate(() => window.NPOD.badgeCount('chat'));
      await page.evaluate(() => { // start with everything read, so the count must go up
        const store = window.NPOD.msgStore();
        for (const id of Object.keys(store)) store[id].unread = false;
        window.NPOD.saveMsgs(store);
      });

      await receiveText(page);
      await staysHidden(page, 'a text arrived during the game');
      check(await unread() === 1, `the unread count is ${await unread()} after a text during the game, expected 1`);
      check(await page.evaluate(() => window.NPOD.notifs().some((n) => n.app === 'chat')), 'the text is missing from the saved notifications');

      await push(page, 'mail', 'Newest message');
      await staysHidden(page, 'a second message arrived during the game');
      check(await openApp(page) === 'nicelist', 'the game closed');

      await goHome(page);
      check(!(await bannerTitle(page)), 'the banner showed before the game had finished closing');
      const badge = await page.locator('.app[data-app="chat"] .badge').first().textContent();
      check(badge === '1', `the Chat badge on the home screen says ${badge}, expected 1`);
      await waitForBanner(page, 'Newest message');
      await tapBannerOpens(page, 'mail');
    }),
  });
}

tests.push({
  name: 'banners: tapping Pause right after a message arrives pauses and keeps the game open (landscape)',
  modes: ['http'],
  run: (t) => onScreen(t, 'landscape', async (page) => {
    const game = await openGame(page, 'nicelist');
    await page.waitForSelector('#frame:not(.opening)');
    await game.click('#bStart');
    await game.waitForFunction(() => window.__ONL.G.mode === 'play');
    await game.evaluate(() => { window.__ONL.G.guards = []; });
    const box = await game.locator('#bPause').boundingBox();
    await receiveText(page);
    await sleep(500); // a banner takes 0.4 seconds to slide in
    // tap the spot itself: whatever is on top there gets the tap, like with a finger
    await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
    await sleep(700);
    check(await openApp(page) === 'nicelist', `the tap on Pause closed the game (open app: "${await openApp(page)}")`);
    check(await game.evaluate(() => window.__ONL.G.mode) === 'pause', 'the tap on Pause did not pause the game');
  }),
});

tests.push({
  name: 'banners: a banner that is showing when a game opens is hidden and comes back later',
  modes: ['http'],
  run: (t) => onScreen(t, 'desktop', async (page) => {
    await push(page, 'mail', 'Before the game');
    await waitForBanner(page, 'Before the game');
    // check in the same moment the game opens: gone, and not still sliding away
    const stillThere = await page.evaluate(() => {
      window.__NP.openById('krampus');
      const banner = document.getElementById('banner').getBoundingClientRect();
      return banner.bottom > document.getElementById('screen').getBoundingClientRect().top;
    });
    check(!stillThere, 'the banner was still on the screen when the game opened');
    await staysHidden(page, 'after opening the game');

    // straight from one game into another: it keeps waiting
    await page.evaluate(() => { window.__NP.goHome(); window.__NP.openById('elfhop'); });
    await staysHidden(page, 'in the second game');
    await goHome(page);
    await waitForBanner(page, 'Before the game');
    await tapBannerOpens(page, 'mail');
  }),
});

tests.push({
  name: 'banners: a waiting banner is dropped when the player opens its app',
  modes: ['http'],
  run: (t) => onScreen(t, 'desktop', async (page) => {
    await openGame(page, 'krampus');
    await push(page, 'mail', 'Read me');
    await page.evaluate(() => { window.__NP.goHome(); window.__NP.openById('mail'); });
    await staysHidden(page, 'Mail is already open');
    await goHome(page);
    await staysHidden(page, 'back home after reading Mail');
  }),
});

tests.push({
  name: 'banners: a waiting banner survives locking the phone and shows after unlocking',
  modes: ['http'],
  run: (t) => onScreen(t, 'desktop', async (page) => {
    await openGame(page, 'krampus');
    await push(page, 'mail', 'While locked');
    await page.evaluate(() => window.__NP.lockDeviceNow());
    await staysHidden(page, 'the phone is locked');
    await page.evaluate(() => window.__NP.unlock());
    await waitForBanner(page, 'While locked');
  }),
});

tests.push({
  name: 'banners: home screen and normal apps still show banners, and Silent Mode still shows in a game',
  modes: ['http', 'file'],
  run: (t) => onScreen(t, 'desktop', async (page) => {
    const from = await receiveText(page);
    const name = await page.evaluate((id) => window.NPOD.CONTACTS[id].name, from);
    await waitForBanner(page, name);
    await tapBannerOpens(page, 'chat');
    check(await page.evaluate(() => window.NPOD.liveThread && window.NPOD.liveThread.id) === from, 'the banner did not open the right chat');

    // inside a normal app a banner shows right away, and a tap switches to its app
    await push(page, 'mail', 'In an app');
    await waitForBanner(page, 'In an app');
    await tapBannerOpens(page, 'mail');
    await goHome(page);

    await openGame(page, 'krampus');
    await page.click('#ring');
    await waitForBanner(page, 'Silent Mode On');
    check(await openApp(page) === 'krampus', 'the Silent Mode switch closed the game');
  }),
});

module.exports = tests;
