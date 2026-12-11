// Krampus Run pause tests: the pause and Resume buttons, P and Escape, freezing the run, and Quit.
// These press keys while focus is inside the game (the player clicked "Run!").

const {
  openPhone, openGame, startKrampus, makeKrampusSafe, freezeKrampusLoop,
  waitForMode, getMode, countGameKeys, gameKeysSeen, sleep, check,
} = require('../helpers');

// A snapshot of everything that should stay still while the game is paused.
function frozenSnapshot(game) {
  return game.evaluate(() => {
    const S = window.__KR.S;
    return {
      time: S.time,
      distance: S.dist,
      d: S.d,
      speed: S.speed,
      x: S.x,
      y: S.y,
      obstacles: S.objs.map((o) => `${o.t}@${o.lane}:${o.z.toFixed(3)}`).join(','),
      distanceOnScreen: document.getElementById('hDist').textContent,
    };
  });
}

module.exports = [
  {
    name: 'krampus pause: the pause button pauses and Resume carries on',
    modes: ['http'],
    async run(t) {
      const page = await openPhone(t);
      const game = await startKrampus(page);
      await freezeKrampusLoop(game);
      await game.click('#bPause');
      await waitForMode(game, 'pause');
      await game.click('#bResume');
      await waitForMode(game, 'play');
    },
  },

  {
    name: 'krampus pause: P and Escape each toggle pause exactly once (focus in game)',
    modes: ['http', 'file'],
    async run(t) {
      const page = await openPhone(t);
      const game = await startKrampus(page);
      await freezeKrampusLoop(game);
      await countGameKeys(game);

      const presses = ['KeyP', 'KeyP', 'Escape', 'Escape', 'KeyP', 'Escape'];
      let expected = 'play';
      for (let i = 0; i < presses.length; i++) {
        expected = expected === 'play' ? 'pause' : 'play';
        await page.keyboard.press(presses[i]);
        await waitForMode(game, expected);
        // give a duplicate copy of the key (if there were one) time to arrive and flip the mode back
        await sleep(250);
        const mode = await getMode(game);
        check(mode === expected, `press ${i + 1} (${presses[i]}): mode flipped back to "${mode}", the key was handled twice`);
        const seen = await gameKeysSeen(game);
        check(seen.length === i + 1, `press ${i + 1} (${presses[i]}): the game saw ${seen.length} key presses in total, expected ${i + 1} (${seen.join(', ')})`);
      }
      const openApp = await page.evaluate(() => window.__NP.cur);
      check(openApp === 'krampus', `Escape closed the game (open app is now "${openApp}")`);
    },
  },

  {
    name: 'krampus pause: run stays frozen while paused and resumes without a time jump',
    modes: ['http'],
    async run(t) {
      const page = await openPhone(t);
      const game = await startKrampus(page);
      await makeKrampusSafe(game);
      await sleep(600); // let the run move for a moment

      await page.keyboard.press('KeyP');
      await waitForMode(game, 'pause');
      const pausedAt = await frozenSnapshot(game);
      check(pausedAt.time > 0.2, `the run did not move before pausing (time ${pausedAt.time})`);

      await sleep(1000);
      const later = await frozenSnapshot(game);
      for (const key of Object.keys(pausedAt)) {
        check(pausedAt[key] === later[key], `${key} changed while paused: ${pausedAt[key]} -> ${later[key]}`);
      }

      // resume: the run should carry on from where it stopped, not skip ahead by the paused second
      const resumePressedAt = Date.now();
      await page.keyboard.press('KeyP');
      await waitForMode(game, 'play');
      await sleep(300);
      const after = await frozenSnapshot(game);
      const wallSeconds = (Date.now() - resumePressedAt) / 1000;
      const gameSeconds = after.time - pausedAt.time;
      check(gameSeconds > 0.05, `the run did not move again after resuming (time went ${pausedAt.time} -> ${after.time})`);
      check(gameSeconds <= wallSeconds + 0.15,
        `time jumped on resume: game time moved ${gameSeconds.toFixed(2)}s in ${wallSeconds.toFixed(2)}s of real time`);
      check(after.distance > pausedAt.distance, 'distance did not increase after resuming');
    },
  },

  {
    name: 'krampus pause: Quit returns to title, keeps best score and candy bank, new run works',
    modes: ['http'],
    async run(t) {
      const page = await openPhone(t);
      // a saved best score and candy bank (the phone and the game share storage over http)
      await page.evaluate(() => {
        localStorage.setItem('krampusRun.best', '1234');
        localStorage.setItem('krampusRun.v2', JSON.stringify({ bank: 77, up: { boost: 0, magnet: 0 }, angels: 0, done: [] }));
      });
      const game = await openGame(page, 'krampus');
      const titleText = () => game.evaluate(() => document.getElementById('startMeta').textContent);
      const before = await titleText();
      check(/Best\s*1234/.test(before) && /Candy canes\s*77/.test(before), `title screen did not show the saved best and bank: "${before}"`);

      await game.click('#bStart');
      await waitForMode(game, 'play');
      await makeKrampusSafe(game);
      await page.keyboard.press('KeyP');
      await waitForMode(game, 'pause');
      // pretend this run went well; quitting must throw it away
      await game.evaluate(() => { window.__KR.S.candies = 40; window.__KR.S.dist = 3000; });

      await game.click('#bQuit');
      await waitForMode(game, 'start');
      const screens = await game.evaluate(() => ({
        title: document.getElementById('ovStart').classList.contains('on'),
        pauseMenu: document.getElementById('ovPause').classList.contains('on'),
        gameOver: document.getElementById('ovOver').classList.contains('on'),
      }));
      check(screens.title && !screens.pauseMenu && !screens.gameOver, `wrong screens after Quit: ${JSON.stringify(screens)}`);

      const saved = await game.evaluate(() => ({
        best: localStorage.getItem('krampusRun.best'),
        bank: JSON.parse(localStorage.getItem('krampusRun.v2')).bank,
        bankInGame: window.__KR.prof().bank,
      }));
      check(saved.best === '1234', `best score changed after Quit: ${saved.best}`);
      check(saved.bank === 77 && saved.bankInGame === 77, `candy bank changed after Quit: saved ${saved.bank}, in game ${saved.bankInGame}`);
      const after = await titleText();
      check(/Best\s*1234/.test(after) && /Candy canes\s*77/.test(after), `title screen after Quit shows: "${after}"`);

      // a fresh run starts from zero and keeps going
      await game.click('#bStart');
      await waitForMode(game, 'play');
      await makeKrampusSafe(game);
      await sleep(400);
      const run = await game.evaluate(() => ({ mode: window.__KR.S.mode, time: window.__KR.S.time, dist: window.__KR.S.dist, candies: window.__KR.S.candies }));
      check(run.mode === 'play' && run.time > 0.1, `new run is not moving: ${JSON.stringify(run)}`);
      check(run.dist < 200, `new run did not start from the beginning: distance ${run.dist}`);
    },
  },
];
