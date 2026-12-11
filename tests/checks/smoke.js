// Smoke tests: the phone loads and unlocks, and every game opens and starts.
// Each game is started by pressing Enter while focus is on the phone page (not inside the game),
// so this also checks that the phone forwards keys to the game.
// Any console error or crash in the page or the game also fails the test (the runner checks that).

const { openPhone, openGame, focusPhone, check } = require('../helpers');

// app id on the phone, and the JavaScript expression that reads the game's current mode
const GAMES = [
  { app: 'krampus', mode: 'window.__KR.S.mode' },
  { app: 'elfhop', mode: 'window.__G.G.mode' },
  { app: 'rocket', mode: 'window.__G.G.mode' },
  { app: 'sugar', mode: 'window.__G.G.mode' },
  { app: 'wrap', mode: 'window.__G.G.mode' },
  // Nice List turns the phone sideways, so we click the page background instead of a volume button
  { app: 'nicelist', mode: 'window.__ONL.G.mode', focusBy: 'background' },
];

module.exports = GAMES.map((game) => ({
  name: `smoke: ${game.app} opens and starts with a forwarded Enter`,
  modes: ['http', 'file'],
  async run(t) {
    const page = await openPhone(t);
    const frame = await openGame(page, game.app);
    const before = await frame.evaluate(game.mode);
    check(before !== 'play', `${game.app} was already in "play" before pressing Enter`);

    await focusPhone(page, game.focusBy);
    await page.keyboard.press('Enter');
    try {
      await frame.waitForFunction(`${game.mode} === 'play'`, null, { timeout: 3000 });
    } catch (e) {
      const now = await frame.evaluate(game.mode);
      throw new Error(`${game.app} did not start after Enter on the phone page (mode is "${now}")`);
    }
  },
}));
