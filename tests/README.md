# ClausPhone tests

These tests open ClausPhone in a real (hidden) Chrome browser, press keys and click buttons like a player would, and check that the games react the right way. Run them after every change so old bugs can't sneak back in.

## What the tests check

| File | What it checks |
| --- | --- |
| `checks/syntax.js` | Every JavaScript file in `js/`, `games/common.js`, and every `<script>` block inside `games/*.html` has no typos that stop it from loading. |
| `checks/smoke.js` | The phone loads and unlocks (tap "Pick it up", swipe up, type 1226), and each game (Krampus Run, Elf Hop, Rocket Reindeer, Sugarplum Slice, Wrapper Toss, Nice List) opens and starts when you press Enter on the phone page. No errors may show up in the browser console. |
| `checks/krampus-pause.js` | Krampus Run's pause: clicking the pause button pauses and clicking Resume carries on; P and Escape each toggle pause exactly once; nothing moves while paused; resuming doesn't skip ahead; Quit goes back to the title without changing the best score or the candy bank; a new run after Quit works. Whether the pause button is shown or hidden is not checked (see Known issues). |
| `checks/banners.js` | Message banners wait while a game is open (desktop, and a phone held upright and sideways) but the unread badge still goes up; tapping Pause right after a message arrives pauses and keeps the game open; the newest waiting banner shows after going home and tapping it opens the right app; a banner that is showing when a game opens is hidden; a waiting banner is dropped when its app is opened, and shows after unlocking if the phone was locked; banners on the home screen and in normal apps work as usual. |
| `checks/keys.js` | Keys pressed while the phone page has focus (for example right after clicking a volume button) still reach the open game: P pauses and resumes, Escape pauses instead of closing the game, the arrow keys move Krampus, and letting go of a held arrow key on the phone page lets go of it in Elf Hop and Rocket Reindeer too (so the key doesn't get stuck down). Escape still closes normal apps like Notes and Mail. A key message sent by some other window is ignored. |
| `checks/krampus-audio.js` | Pressing P many times very fast (bursts of 3, 5 and 10 presses) never leaves Krampus Run's sound out of step with the game: sound is stopped while paused and playing while running. |
| `checks/nicelist-touch.js` | Operation: Nice List with real touch input, on a small phone screen held upright and sideways: the joystick moves the player and letting go stops them, Sneak turns on and off and slows the player, one tap on the map throws exactly one snowball at that spot, Bell, Nap and Sign work, buttons (also Pause, Help and Mute) work once per tap while the joystick is held, the tap that opens a card doesn't press a button on it, Space presses a focused touch button, nothing covers the player at the start or at the map edges, and the start button, HUD and controls fit on the screen. On a desktop the touch controls stay hidden until the first touch. |

Most browser tests run twice:

- **[http]**: the phone is loaded from a small web server that the test runner starts by itself, like a real website.
- **[file]**: the phone is opened straight from the disk, like double-clicking `index.html`. The browser then treats each game as a separate website, so keys have to be passed on with messages. That is why the key tests run this way too.

The test browser does not use the internet. The games ask Google Fonts for their fonts; the tests answer that request with an empty file, so the tests also work offline and never wait on a slow connection.

## What you need

- **Node.js** (version 18 or newer). Download it from nodejs.org.
- **Playwright** with its Chromium browser. In the project folder, run:

  ```
  npm install playwright
  npx playwright install chromium
  ```

  The first command also creates a `package.json` and a `node_modules` folder. That is normal. Don't commit `node_modules`. The `.gitignore` file in the project folder already tells git to leave it out.

## How to run the tests

From the project folder:

```
node tests/run.js
```

Each test prints one line, `PASS` or `FAIL`, with the time it took. A failing test also prints why it failed. Some tests print a `note:` line under their result when something needed a second try (for example `the tap on "Pick it up" was not delivered (no pointer or click event reached the page), tapping again`). That is not a failure, but if you see the same note often, something may be getting slower. At the end you get a summary like `68 passed, 0 failed, 68 total in 280.0s`. The whole run takes about five minutes.

Run only some tests by adding part of their name:

```
node tests/run.js krampus        every test with "krampus" in its name
node tests/run.js keys smoke     the key tests and the smoke tests
node tests/run.js "[file]"       only the tests that open the phone from the disk
```

Test a different copy of the project (for example an older version, to see a test fail on a bug it is meant to catch):

```
node tests/run.js --root ../some-other-copy
```

The command finishes with exit code 0 when everything passes and 1 when anything fails, so other tools can tell the result.

## How to add a test

Tests live in `tests/checks/`. Each file there exports a list of tests, and the runner finds new files by itself. A test has:

- `name`: what it checks, written as a short sentence.
- `modes`: which ways to open the phone: `'http'`, `'file'`, or both. Use `['none']` for a test that doesn't need a browser.
- `run(t)`: the test itself. If it finishes, the test passes. If it throws an error, the test fails with that error's message.

Useful helpers from `tests/helpers.js`:

- `openPhone(t)` opens and unlocks the phone and gives back the page. It waits until the browser has drawn the page, checks that each step worked, and tries the tap or the swipe once more only if it never reached the page (on a very busy computer the browser sometimes loses a tap). If the page received the tap or swipe and did nothing, the test fails right away, because that is a real bug.
- `openGame(page, 'krampus')` opens a game and gives back the game's frame, so you can look inside the game.
- `startKrampus(page)` opens Krampus Run and clicks "Run!".
- `waitForMode(game, 'pause')` waits until Krampus Run is in that mode, and fails if it doesn't happen.
- `focusPhone(page)` clicks a volume button so the phone page has keyboard focus instead of the game.
- `check(condition, message)` fails the test with `message` when `condition` is false.
- `t.log(message)` prints a `note:` line under the test's result, without failing it.

A tiny example, saved as `tests/checks/krampus-jump.js`:

```js
const { openPhone, startKrampus, check } = require('../helpers');

module.exports = [
  {
    name: 'krampus: Space makes the elf jump',
    modes: ['http'],
    async run(t) {
      const page = await openPhone(t);
      const game = await startKrampus(page);
      await page.keyboard.press('Space');
      const goingUp = await game.evaluate(() => window.__KR.S.vy > 0);
      check(goingUp, 'the elf did not jump after pressing Space');
    },
  },
];
```

Then run just that test with `node tests/run.js "elf jump"`.

Tips for tests that don't fail at random:

- Wait for the game to reach a state (`waitForMode`, `frame.waitForFunction(...)`) instead of waiting a fixed time.
- Games keep moving on their own. Use the debug hooks to hold them still: `window.__manual = true` inside Krampus Run stops the run from moving, and `makeKrampusSafe(game)` stops obstacles from ending the run.
- Each test gets a fresh browser with empty saved data, so tests don't affect each other.

## Known issues

- **Forwarded keys can arrive late.** When focus is on the phone page, a key reaches the game as a message, which takes about 40 to 80 ms. If you click the phone and then press two keys very quickly, the second key can go straight into the game and be handled before the first one arrives, so the two keys can happen in the wrong order. Players are unlikely to notice. There is no test for this on purpose: the tests always wait for each key to take effect before pressing the next one.
- The pause button's show/hide state is not tested.
