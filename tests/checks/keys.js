// Key forwarding tests.
// When a game is open but keyboard focus is on the phone page (for example after clicking a volume button),
// js/core.js sends the key to the game with postMessage. These tests check that path, which matters most
// over file:// where the game frame counts as a different site.

const {
  openPhone, openGame, startKrampus, freezeKrampusLoop, waitForMode, getMode,
  focusPhone, countGameKeys, gameKeysSeen, sleep, check,
} = require('../helpers');

// How long to wait after a key before checking it was not handled twice.
const SETTLE_MS = 250;

async function openAppName(page) {
  return page.evaluate(() => window.__NP.cur);
}

// Games that track held keys, and the key each one uses (the game reads window.__G.keys[code]).
const HELD_KEY_GAMES = [
  { app: 'elfhop', title: 'Elf Hop', code: 'ArrowLeft' },
  { app: 'rocket', title: 'Rocket Reindeer', code: 'ArrowUp' },
];

// How long to hold or wait after releasing a key. Generous, so a forwarded key that arrives
// 40-80 ms late (see "Known issues" in tests/README.md) can't make the test fail.
const HOLD_MS = 300;

// Key releases (keyup) pressed on the phone page must reach the game too, or the key stays stuck down.
const heldKeyTests = HELD_KEY_GAMES.map((g) => ({
  name: `keys: releasing a held key on the phone page reaches ${g.title}`,
  modes: ['http', 'file'],
  async run(t) {
    const page = await openPhone(t);
    const game = await openGame(page, g.app);
    const isHeld = () => game.evaluate((code) => window.__G.keys[code] === true, g.code);

    await focusPhone(page);
    await page.keyboard.down(g.code);
    try {
      await game.waitForFunction((code) => window.__G.keys[code] === true, g.code, { timeout: 2000 });
    } catch (e) {
      throw new Error(`${g.title} never saw ${g.code} pressed down from the phone page`);
    }
    await sleep(HOLD_MS);
    check(await isHeld(), `${g.title} stopped seeing ${g.code} as held while it was still pressed`);

    await page.keyboard.up(g.code);
    await sleep(HOLD_MS);
    check(!(await isHeld()), `${g.title} still sees ${g.code} held down ${HOLD_MS} ms after it was released on the phone page (the key release was not passed on)`);
  },
}));

module.exports = [
  {
    name: 'keys: P on the phone page pauses and resumes Krampus',
    modes: ['http', 'file'],
    async run(t) {
      const page = await openPhone(t);
      const game = await startKrampus(page);
      await freezeKrampusLoop(game);
      await countGameKeys(game);

      await focusPhone(page, '#volup');
      await page.keyboard.press('KeyP');
      await waitForMode(game, 'pause');

      await focusPhone(page, '#voldn');
      await page.keyboard.press('KeyP');
      await waitForMode(game, 'play');

      await sleep(SETTLE_MS);
      check(await getMode(game) === 'play', 'mode changed again after the second P');
      const seen = await gameKeysSeen(game);
      check(seen.length === 2, `the game saw ${seen.length} key presses, expected 2 (${seen.join(', ')})`);
    },
  },

  {
    name: 'keys: Escape on the phone page pauses Krampus and does not close it',
    modes: ['http', 'file'],
    async run(t) {
      const page = await openPhone(t);
      const game = await startKrampus(page);
      await freezeKrampusLoop(game);

      await focusPhone(page, '#volup');
      await page.keyboard.press('Escape');
      await sleep(SETTLE_MS);
      check(await openAppName(page) === 'krampus', `Escape closed the game (open app is "${await openAppName(page)}")`);
      await waitForMode(game, 'pause');

      // a second Escape from the phone page resumes, and the game is still open
      await focusPhone(page, '#voldn');
      await page.keyboard.press('Escape');
      await waitForMode(game, 'play');
      await sleep(SETTLE_MS);
      check(await openAppName(page) === 'krampus', 'the second Escape closed the game');
      const src = await page.evaluate(() => document.getElementById('frame').getAttribute('src'));
      check(src && src.includes('krampus.html'), `the game frame no longer shows Krampus Run (src "${src}")`);
    },
  },

  {
    name: 'keys: arrow keys on the phone page move Krampus',
    modes: ['http', 'file'],
    async run(t) {
      const page = await openPhone(t);
      const game = await startKrampus(page);
      await freezeKrampusLoop(game); // the run stands still, so only our keys change the lane
      const lane = () => game.evaluate(() => window.__KR.S.lane);
      check(await lane() === 1, 'the elf did not start in the middle lane');

      for (const [key, expectedLane] of [['ArrowLeft', 0], ['ArrowRight', 1], ['ArrowRight', 2]]) {
        await focusPhone(page);
        await page.keyboard.press(key);
        try {
          await game.waitForFunction((l) => window.__KR.S.lane === l, expectedLane, { timeout: 2000 });
        } catch (e) {
          throw new Error(`${key} from the phone page: expected lane ${expectedLane}, got ${await lane()}`);
        }
      }

      // up arrow jumps
      await focusPhone(page);
      await page.keyboard.press('ArrowUp');
      try {
        await game.waitForFunction(() => window.__KR.S.vy > 0, null, { timeout: 2000 });
      } catch (e) {
        throw new Error('ArrowUp from the phone page did not make the elf jump');
      }
    },
  },

  {
    name: 'keys: Escape closes Notes and Mail',
    modes: ['http', 'file'],
    async run(t) {
      const page = await openPhone(t);
      for (const app of ['notes', 'mail']) {
        await page.evaluate((id) => window.__NP.openById(id), app);
        await page.waitForFunction((id) => window.__NP.cur === id, app);
        await page.keyboard.press('Escape');
        try {
          await page.waitForFunction(() => window.__NP.cur === null, null, { timeout: 2000 });
        } catch (e) {
          throw new Error(`Escape did not close ${app} (open app is still "${await openAppName(page)}")`);
        }
      }
    },
  },

  {
    name: 'keys: key messages from windows other than the phone are ignored',
    modes: ['http', 'file'],
    async run(t) {
      const page = await openPhone(t);
      const game = await startKrampus(page);
      await freezeKrampusLoop(game);
      await countGameKeys(game);
      const message = { npkey: { type: 'keydown', key: 'p', code: 'KeyP', location: 0, repeat: false, shiftKey: false } };

      // 1. another frame on the phone page sends the message to every frame it can reach
      await page.evaluate(() => {
        const intruder = document.createElement('iframe');
        intruder.name = 'intruder';
        intruder.src = 'about:blank';
        document.body.append(intruder);
      });
      let intruder = null;
      for (let i = 0; i < 40 && !intruder; i++) {
        intruder = page.frame({ name: 'intruder' });
        if (!intruder) await sleep(50);
      }
      check(intruder, 'could not create the test frame');
      await intruder.evaluate((m) => {
        for (let i = 0; i < top.frames.length; i++) if (top.frames[i] !== window) top.frames[i].postMessage(m, '*');
      }, message);

      // 2. the game sends the message to itself
      await game.evaluate((m) => window.postMessage(m, '*'), message);

      await sleep(400);
      const seen = await gameKeysSeen(game);
      check(await getMode(game) === 'play' && seen.length === 0,
        `the game acted on a key message that did not come from the phone (mode "${await getMode(game)}", keys seen: ${seen.join(', ') || 'none'})`);

      // 3. control: the same message from the phone page itself does pause the game
      await page.evaluate((m) => document.getElementById('frame').contentWindow.postMessage(m, '*'), message);
      await waitForMode(game, 'pause');
    },
  },

  ...heldKeyTests,
];
