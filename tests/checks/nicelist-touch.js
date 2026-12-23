// Touch tests for Operation: Nice List.
// Each test opens the phone on a small touch screen and uses real touch input (sent through Chrome's
// developer tools), so it checks the same path a finger takes: joystick, buttons and tapping the map.

const { openPhone, openGame, sleep, check } = require('../helpers');

const SCREENS = {
  portrait: { width: 390, height: 664 },
  landscape: { width: 750, height: 342 },
};

// Opens Nice List on a touch phone, runs `body`, and always closes the phone again.
// The runner's own context is a desktop one, so we make our own here.
async function onTouchPhone(t, screen, body) {
  const context = await t.browser.newContext({ viewport: SCREENS[screen], hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  try {
    context.setDefaultTimeout(10000);
    // no internet, same as the runner does it
    await context.route(/^https?:\/\/(?!127\.0\.0\.1[:/])/, (route) =>
      route.fulfill({ status: 200, contentType: 'text/css', body: '' }));
    const page = await openPhone({ ...t, context });
    const game = await openGame(page, 'nicelist');
    // the game zooms open; wait until it stands still, or taps would miss
    await page.waitForSelector('#frame:not(.opening)');
    const fingers = await makeFingers(context, page);
    await body({ page, game, fingers });
  } finally {
    await context.close().catch(() => {});
  }
}

// Real fingers. Each finger has its own number, so one can hold the joystick while another taps.
async function makeFingers(context, page) {
  const cdp = await context.newCDPSession(page);
  const down = new Map();
  const send = (type, points) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points });
  const fingers = {
    async press(id, point) { down.set(id, { id, x: point.x, y: point.y }); await send('touchStart', [...down.values()]); },
    async move(id, point) { down.set(id, { id, x: point.x, y: point.y }); await send('touchMove', [...down.values()]); },
    // Chrome wants to be told which finger was lifted, not which ones are still down
    async lift(id) { const point = down.get(id); down.delete(id); await send('touchEnd', [point]); },
    async tap(id, point) { await fingers.press(id, point); await sleep(40); await fingers.lift(id); },
  };
  return fingers;
}

// The middle of an element, in phone screen coordinates.
async function middleOf(game, selector) {
  const box = await game.locator(selector).boundingBox();
  check(box, `${selector} is not visible`);
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
}

// Starts a run by tapping the button, then removes the guards so they can't catch or push the player mid-test.
async function startRun(game, fingers) {
  await fingers.tap(1, await middleOf(game, '#bStart'));
  await game.waitForFunction(() => window.__ONL.G.mode === 'play');
  await game.evaluate(() => { window.__ONL.G.guards = []; });
}

const player = (game) => game.evaluate(() => ({ x: window.__ONL.P.x, y: window.__ONL.P.y }));

// Where the player is drawn, in phone screen coordinates (waits for two drawn frames so the camera is up to date).
async function playerOnScreen(game) {
  const stage = await game.locator('#game').boundingBox();
  const spot = await game.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => {
    const { P, cam } = window.__ONL;
    done({ x: P.x * cam.scale + cam.ox, y: P.y * cam.scale + cam.oy });
  }))));
  return { x: stage.x + spot.x, y: stage.y + spot.y };
}

async function moves(game, axis, sign, why) {
  const start = (await player(game))[axis];
  try {
    await game.waitForFunction(([a, s, from]) => (window.__ONL.P[a] - from) * s > 25, [axis, sign, start], { timeout: 4000 });
  } catch (e) {
    throw new Error(`${why}: the player went from ${axis}=${start} to ${axis}=${(await player(game))[axis]}`);
  }
}

async function staysStill(game, why) {
  await sleep(80); // let the release arrive
  const before = await player(game);
  await sleep(300);
  const after = await player(game);
  check(before.x === after.x && before.y === after.y, `${why}: the player kept moving from ${JSON.stringify(before)} to ${JSON.stringify(after)}`);
}

// What covers the player (or null): the HUD, a control, a message or the edge of the screen.
function whatCoversPlayer(game) {
  return game.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => {
    const { P, cam } = window.__ONL;
    const canvas = document.getElementById('game');
    const box = canvas.getBoundingClientRect();
    const x = box.left + P.x * cam.scale + cam.ox, y = box.top + P.y * cam.scale + cam.oy, r = 18 * cam.scale;
    if (y + r > innerHeight - 34) return done('the home bar');
    for (const [dx, dy] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) {
      const top = document.elementFromPoint(x + dx, y + dy);
      if (top !== canvas) return done(top ? '#' + (top.id || top.className || top.tagName) : 'the edge of the screen');
    }
    // these let touches through, so elementFromPoint doesn't see them
    for (const id of ['toast', 'aSub']) {
      const el = document.getElementById(id), b = el.getBoundingClientRect();
      if (el.textContent && x + r > b.left && x - r < b.right && y + r > b.top && y - r < b.bottom) return done('#' + id);
    }
    done(null);
  }))));
}

// Presses one finger on the joystick and checks the game got it, so the next tap is a second finger.
async function holdJoystick(game, fingers) {
  const joy = await middleOf(game, '#joy');
  await fingers.press(1, { x: joy.x + 40, y: joy.y });
  await game.waitForFunction(() => window.__ONL.joy.x === 1);
}

// Writes down every change of the game's mode and of the mute button, so a quick double toggle can't go unseen.
function recordToggles(game) {
  return game.evaluate(() => {
    window.__toggles = [];
    const watch = (id, attribute, name) => new MutationObserver((list) => {
      for (const _ of list) window.__toggles.push(name);
    }).observe(document.getElementById(id), { attributes: true, attributeFilter: [attribute] });
    watch('ovPause', 'class', 'pause card');
    watch('ovHelp', 'class', 'help card');
    watch('bMute', 'aria-label', 'mute');
  });
}
const toggles = (game) => game.evaluate(() => window.__toggles.splice(0).join(', '));

const tests = [];
const forEachScreen = (name, run) => {
  for (const screen of Object.keys(SCREENS)) {
    tests.push({ name: `nicelist touch: ${name} (${screen})`, modes: ['http'], run: (t) => onTouchPhone(t, screen, run) });
  }
};

forEachScreen('the joystick moves the player and letting go stops them', async ({ page, game, fingers }) => {
  await startRun(game, fingers);
  const joy = await middleOf(game, '#joy');

  await fingers.press(1, joy);
  await staysStill(game, 'touching the middle of the joystick (the dead zone)');
  await fingers.move(1, { x: joy.x + 40, y: joy.y });
  await moves(game, 'x', 1, 'joystick to the right');
  // past the rim of the joystick it must keep working
  await fingers.move(1, { x: joy.x, y: joy.y - 90 });
  await moves(game, 'y', -1, 'joystick up, finger outside the circle');
  await fingers.lift(1);
  await staysStill(game, 'after letting go');

  // any angle works, not just the eight arrow key directions
  await fingers.press(1, { x: joy.x - 40, y: joy.y + 20 });
  await game.waitForFunction(() => window.__ONL.joy.x < 0);
  const angle = await game.evaluate(() => window.__ONL.joy.y / window.__ONL.joy.x);
  check(Math.abs(angle + 0.5) < 0.05, `the joystick direction is wrong: slope ${angle}, expected -0.5`);

  // losing the window (for example a phone call) while holding must not leave the player running
  await game.evaluate(() => window.dispatchEvent(new Event('blur')));
  await staysStill(game, 'after the window lost focus');
  await fingers.lift(1);
});

forEachScreen('Sneak turns on and off and slows the player', async ({ game, fingers }) => {
  await startRun(game, fingers);
  const sneak = await middleOf(game, '#tSneak');
  const joy = await middleOf(game, '#joy');
  await game.evaluate(() => { window.__manual = true; });
  await fingers.press(1, { x: joy.x + 40, y: joy.y });
  await game.waitForFunction(() => window.__ONL.joy.x === 1);
  // move the game forward half a second ourselves, so the distance doesn't depend on how fast this computer is
  const walkHalfASecond = () => game.evaluate(() => {
    const { P } = window.__ONL;
    P.x = 80; P.y = 880;
    for (let i = 0; i < 50; i++) window.__ONL.update(0.01);
    return P.x - 80;
  });
  const pressed = () => game.locator('#tSneak').getAttribute('aria-pressed');

  const normal = await walkHalfASecond();
  await fingers.tap(2, sneak);
  await game.waitForFunction(() => document.getElementById('tSneak').getAttribute('aria-pressed') === 'true');
  const slow = await walkHalfASecond();
  check(normal > 75 && slow > 30 && slow < normal * 0.6, `walked ${normal} normally and ${slow} while sneaking`);
  await sleep(500); // a late made-up click must not flip it back
  check(await pressed() === 'true', 'Sneak switched itself off again');

  await fingers.tap(2, sneak);
  await game.waitForFunction(() => document.getElementById('tSneak').getAttribute('aria-pressed') === 'false');
  check(Math.abs(await walkHalfASecond() - normal) < 1, 'still slow after turning Sneak off');

  // a new run starts with sneak off and the joystick let go
  await fingers.tap(2, sneak);
  await game.evaluate(() => window.__ONL.startRun());
  check(await pressed() === 'false', 'Sneak stayed on in a new run');
  check(await game.evaluate(() => window.__ONL.joy.x === 0 && window.__ONL.joy.y === 0), 'the joystick stayed pushed in a new run');
});

forEachScreen('one tap on the map throws one snowball at that spot', async ({ game, fingers }) => {
  await startRun(game, fingers);
  await game.evaluate(() => { window.__manual = true; }); // the snowball hangs in the air so we can look at it
  const from = await playerOnScreen(game);
  await fingers.tap(1, { x: from.x + 120, y: from.y - 60 });
  await game.waitForFunction(() => window.__ONL.G.thrown > 0);
  await sleep(900); // time for made-up mouse events to arrive
  const result = await game.evaluate(() => ({ thrown: window.__ONL.G.thrown, ammo: window.__ONL.G.ammo, balls: window.__ONL.G.balls.map((b) => Math.atan2(b.vy, b.vx)) }));
  check(result.thrown === 1 && result.ammo === 11 && result.balls.length === 1, `one tap gave ${JSON.stringify(result)}`);
  const expected = Math.atan2(-60, 120);
  check(Math.abs(result.balls[0] - expected) < 0.05, `the snowball flew at angle ${result.balls[0]}, expected ${expected}`);
});

forEachScreen('Bell throws a bell the way the player faces', async ({ game, fingers }) => {
  await startRun(game, fingers);
  await game.evaluate(() => { window.__manual = true; window.__ONL.P.face = -Math.PI / 2; });
  await fingers.tap(1, await middleOf(game, '#tBell'));
  await game.waitForFunction(() => window.__ONL.G.bellsThrown > 0);
  await sleep(500);
  const { thrown, bell } = await game.evaluate(() => ({ thrown: window.__ONL.G.bellsThrown, bell: window.__ONL.G.bellObjs[0] }));
  check(thrown === 1, `one tap threw ${thrown} bells`);
  // straight up from the start there is nothing in the way, so it flies the full 320 minus 4
  check(Math.abs(bell.ex - bell.sx) < 1 && Math.abs(bell.sy - bell.ey - 316) < 5, `the bell flew from ${bell.sx},${bell.sy} to ${bell.ex},${bell.ey}`);
});

forEachScreen('buttons and map taps work while the joystick is held', async ({ game, fingers }) => {
  await startRun(game, fingers);
  const joy = await middleOf(game, '#joy');
  await fingers.press(1, { x: joy.x, y: joy.y - 40 });
  await moves(game, 'y', -1, 'joystick up');

  await fingers.tap(2, await middleOf(game, '#tSneak'));
  await game.waitForFunction(() => window.__ONL.P.sneak === true);
  await fingers.tap(2, await middleOf(game, '#tBell'));
  await game.waitForFunction(() => window.__ONL.G.bellsThrown === 1);
  const spot = await playerOnScreen(game);
  await fingers.tap(2, { x: spot.x + 100, y: spot.y });
  await game.waitForFunction(() => window.__ONL.G.thrown === 1);
  await moves(game, 'y', -1, 'joystick still held after the taps');

  await fingers.lift(1);
  await staysStill(game, 'after letting go');
});

forEachScreen('the Nap button naps a guard, then says Sign and signs at the list', async ({ game, fingers }) => {
  await startRun(game, fingers);
  // a guard right in front of the player, looking away
  await game.evaluate(() => {
    window.__manual = true;
    const O = window.__ONL;
    O.startRun();
    O.G.guards.length = 1;
    Object.assign(O.G.guards[0], { x: 120, y: 880, face: 0 });
  });
  await game.waitForFunction(() => document.getElementById('tAct').classList.contains('ready'));
  const button = await middleOf(game, '#tAct');
  await fingers.tap(1, button);
  await game.waitForFunction(() => window.__ONL.G.napped === 1);
  await sleep(500);

  await game.evaluate(() => Object.assign(window.__ONL.P, { x: 1440, y: 230 }));
  await game.waitForFunction(() => document.getElementById('tAct').textContent === 'Sign');
  await fingers.tap(1, button);
  await game.waitForFunction(() => window.__ONL.G.mode === 'name');
});

forEachScreen('nothing covers the player at the start or at the edges of the map', async ({ game, fingers }) => {
  await startRun(game, fingers);
  await game.evaluate(() => { window.__manual = true; });
  check(await game.evaluate(() => window.__ONL.P.x === 80 && window.__ONL.P.y === 880), 'the player did not start at 80,880');
  let cover = await whatCoversPlayer(game);
  check(!cover, `${cover} covers the player at the start`);

  await game.evaluate(() => { const O = window.__ONL; O.triggerAlarm('spotted'); }); // shows the messages at the top
  for (const [x, y] of [[80, 880], [40, 40], [800, 40], [1560, 40], [40, 480], [1560, 480], [40, 920], [800, 920], [1560, 920], [800, 480]]) {
    await game.evaluate(([px, py]) => Object.assign(window.__ONL.P, { x: px, y: py }), [x, y]);
    cover = await whatCoversPlayer(game);
    check(!cover, `${cover} covers the player at ${x},${y}`);
  }
});

forEachScreen('everything fits: start button, HUD and controls', async ({ page, game, fingers }) => {
  const screen = page.viewportSize();
  const fits = async (selector, minSize, bottom) => {
    const b = await game.locator(selector).boundingBox();
    check(b, `${selector} is not visible`);
    check(b.x >= 0 && b.y >= 0 && b.x + b.width <= screen.width && b.y + b.height <= bottom, `${selector} is cut off: ${JSON.stringify(b)}`);
    check(b.width >= minSize && b.height >= minSize, `${selector} is too small to tap: ${JSON.stringify(b)}`);
  };
  await fits('#bStart', 48, screen.height - 34);
  check(await game.evaluate(() => !document.getElementById('ctlStart').textContent.includes('Shift')), 'the start card still lists keyboard keys');

  await startRun(game, fingers);
  await game.evaluate(() => { window.__manual = true; window.__ONL.triggerAlarm('spotted'); });
  await game.waitForFunction(() => document.getElementById('aSub').textContent);
  for (const id of ['aC', 'aS', 'aA', 'aSub', 'mugs', 'hAmmo', 'hBells', 'hNaps', 'hTime', 'bPause', 'bHelp', 'bMute']) await fits('#' + id, 0, screen.height);
  await fits('#joy', 110, screen.height - 34);
  for (const id of ['tSneak', 'tBell', 'tAct']) await fits('#' + id, 48, screen.height - 34);
  const hud = await game.locator('#hud').boundingBox();
  const mostHud = screen.width > screen.height ? 60 : 100;
  check(hud.height <= mostHud, `the HUD is ${hud.height} pixels tall, expected at most ${mostHud}`);
});

forEachScreen('Pause, Help and Mute work once per tap while the joystick is held', async ({ game, fingers }) => {
  await startRun(game, fingers);
  await holdJoystick(game, fingers);
  await recordToggles(game);
  const mode = () => game.evaluate(() => window.__ONL.G.mode);
  const cardIsOpen = (id) => game.evaluate((i) => document.getElementById(i).classList.contains('on'), id);
  const tapWithSecondFinger = async (selector) => {
    await fingers.tap(2, await middleOf(game, selector));
    await sleep(500); // time for a late click to arrive
  };

  await tapWithSecondFinger('#bPause');
  check(await mode() === 'pause' && await cardIsOpen('ovPause'), 'Pause did nothing while the joystick was held');
  check(await toggles(game) === 'pause card', 'one tap on Pause changed the pause card more than once');
  await tapWithSecondFinger('#bResume');
  check(await mode() === 'play', 'Resume did nothing while the joystick was held');
  await toggles(game);

  await tapWithSecondFinger('#bHelp');
  check(await mode() === 'pause' && await cardIsOpen('ovHelp') && !(await cardIsOpen('ovPause')), 'Help did not open while the joystick was held');
  await tapWithSecondFinger('#bHelpClose');
  check(await mode() === 'play' && !(await cardIsOpen('ovHelp')), 'Back to the heist did nothing while the joystick was held');
  await toggles(game);

  const label = () => game.locator('#bMute').getAttribute('aria-label');
  check(await label() === 'Mute', 'the sound was already off');
  await tapWithSecondFinger('#bMute');
  check(await label() === 'Unmute', 'Mute did nothing (or switched twice) while the joystick was held');
  check(await toggles(game) === 'mute', 'one tap on Mute switched it more than once');
  await tapWithSecondFinger('#bMute');
  check(await label() === 'Mute', 'the second tap on Mute did not turn the sound back on');
  check(await game.evaluate(() => window.__ONL.joy.x === 1), 'the joystick let go during the taps');
  await fingers.lift(1);
});

forEachScreen('the tap that opens a card does not press a button on that card', async ({ game, fingers }) => {
  await startRun(game, fingers);
  await game.evaluate(() => { window.__manual = true; });
  for (const [opener, card, closer] of [['#bPause', '#ovPause', '#bResume'], ['#bHelp', '#ovHelp', '#bHelpClose']]) {
    // stretch the card's button over the whole screen, so it is certain to be under the finger
    await game.addStyleTag({ content: `${closer}{position:fixed!important;inset:0;z-index:99}` });
    await fingers.tap(1, await middleOf(game, opener));
    await sleep(500);
    check(await game.locator(card).isVisible(), `the tap on ${opener} also pressed ${closer} underneath it`);
    // a new tap does press it
    await fingers.tap(1, await middleOf(game, closer));
    await game.waitForFunction(() => window.__ONL.G.mode === 'play');
  }
});

tests.push({
  name: 'nicelist touch: Space presses a focused touch button',
  modes: ['http'],
  run: (t) => onTouchPhone(t, 'landscape', async ({ page, game, fingers }) => {
    await startRun(game, fingers);
    await game.evaluate(() => { window.__manual = true; });
    const state = () => game.evaluate(() => [document.getElementById('tSneak').getAttribute('aria-pressed'), window.__ONL.G.bellsThrown].join(' '));
    await game.focus('#tSneak');
    await page.keyboard.press('Space');
    await sleep(100);
    check(await state() === 'true 0', `Space on Sneak gave "sneak bells" = ${await state()}, expected true 0`);
    await game.focus('#tBell');
    await page.keyboard.press('Space');
    await sleep(100);
    check(await state() === 'true 1', `Space on Bell gave "sneak bells" = ${await state()}, expected true 1`);
    // a Space passed on by the phone page works too
    await game.focus('#tSneak');
    await page.evaluate(() => {
      for (const type of ['keydown', 'keyup']) document.getElementById('frame').contentWindow.postMessage({ npkey: { type, key: ' ', code: 'Space', location: 0, repeat: false, shiftKey: false } }, '*');
    });
    await game.waitForFunction(() => document.getElementById('tSneak').getAttribute('aria-pressed') === 'false');
    check(await state() === 'false 1', 'a passed on Space also threw a bell');
    // with no button focused it throws a bell
    await game.evaluate(() => document.activeElement.blur());
    await page.keyboard.press('Space');
    await game.waitForFunction(() => window.__ONL.G.bellsThrown === 2);
  }),
});

for (const how of ['mouse', 'Enter']) {
  tests.push({
    name: `nicelist desktop: after starting with ${how}, Space throws a bell and the HUD buttons work`,
    modes: ['http'],
    async run(t) {
      const page = await openPhone(t);
      const game = await openGame(page, 'nicelist');
      await game.evaluate(() => { window.__manual = true; });
      if (how === 'mouse') await game.click('#bStart');
      else { await game.focus('#bStart'); await page.keyboard.press('Enter'); }
      await page.keyboard.press('Space');
      await sleep(100);
      check(await game.evaluate(() => window.__ONL.G.bellsThrown) === 1, 'Space did not throw exactly one bell right after the start');

      await recordToggles(game);
      const press = async (selector) => {
        if (how === 'mouse') await game.click(selector);
        else { await game.focus(selector); await page.keyboard.press('Enter'); }
        await sleep(200);
        return toggles(game);
      };
      check(await press('#bPause') === 'pause card', 'Pause did not switch exactly once');
      await press('#bResume');
      check(await press('#bMute') === 'mute', 'Mute did not switch exactly once');
      await press('#bHelp');
      check(await game.locator('#ovHelp').isVisible(), 'Help did not open');
      await press('#bHelpClose');
      check(await game.evaluate(() => window.__ONL.G.mode) === 'play', 'the run did not go on after closing Help');
    },
  });
}

tests.push({
  name: 'nicelist touch: controls stay hidden on a desktop, and the first touch shows them',
  modes: ['http', 'file'],
  async run(t) {
    const page = await openPhone(t);
    const game = await openGame(page, 'nicelist');
    await game.click('#bStart');
    await game.waitForFunction(() => window.__ONL.G.mode === 'play');
    await game.evaluate(() => { window.__manual = true; window.__ONL.G.guards = []; });
    check(!(await game.locator('#joy').isVisible()) && !(await game.locator('#tSneak').isVisible()), 'the touch controls show on a desktop');
    check((await game.locator('#ctlHelp').textContent()).includes('Shift'), 'the help card lost its keyboard keys');

    // the mouse still throws exactly one snowball per click
    await game.locator('#game').click({ position: { x: 400, y: 200 } });
    await sleep(100);
    check(await game.evaluate(() => window.__ONL.G.thrown) === 1, 'a mouse click did not throw exactly one snowball');

    // now touch the same spot, like on a laptop with a touch screen
    const box = await game.locator('#game').boundingBox();
    const fingers = await makeFingers(t.context, page);
    await fingers.tap(1, { x: box.x + 400, y: box.y + 200 });
    await game.waitForFunction(() => document.body.classList.contains('touch'));
    check(await game.locator('#joy').isVisible(), 'the joystick did not appear after a touch');
    await sleep(900);
    check(await game.evaluate(() => window.__ONL.G.thrown) === 2, 'the first tap did not throw exactly one snowball');
  },
});

module.exports = tests;
