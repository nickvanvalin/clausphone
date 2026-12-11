// Krampus Run audio test: pressing P many times very fast must not leave the sound out of step with the game.
// While paused the AudioContext should be "suspended" and its clock stopped;
// while running it should be "running" and its clock moving.
// (An older version could end up paused with the sound clock stuck, or the other way round.)

const { openPhone, startKrampus, freezeKrampusLoop, sleep, check } = require('../helpers');

// Waits until the sound matches the game (up to 2 seconds), then checks the audio clock over a short time.
// Returns a description of the problem, or null if all is well.
async function audioProblem(game) {
  const deadline = Date.now() + 2000;
  let last = null;
  while (Date.now() < deadline) {
    last = await game.evaluate(async () => {
      const ctx = window.__audioContexts[window.__audioContexts.length - 1];
      const mode = window.__KR.S.mode;
      const expectedState = mode === 'pause' ? 'suspended' : 'running';
      if (ctx.state !== expectedState) return { mode, state: ctx.state, ok: false };
      // the state looks right; now make sure the clock agrees (it can say "running" while stuck)
      const clockBefore = ctx.currentTime;
      await new Promise((resolve) => setTimeout(resolve, 250));
      const moved = ctx.currentTime - clockBefore;
      const stillRight = window.__KR.S.mode === mode && ctx.state === expectedState;
      const clockRight = mode === 'pause' ? moved === 0 : moved > 0.1;
      return { mode, state: ctx.state, clockMoved: +moved.toFixed(3), ok: stillRight && clockRight };
    });
    if (last.ok) return null;
    await sleep(100);
  }
  return `game mode "${last.mode}" but audio is "${last.state}"` +
    (last.clockMoved !== undefined ? ` and its clock moved ${last.clockMoved}s in 0.25s` : '');
}

module.exports = [
  {
    name: 'krampus audio: rapid P bursts keep the sound in step with pause',
    modes: ['http'],
    timeout: 90000,
    async run(t) {
      const page = await openPhone(t, { trackAudio: true });
      const game = await startKrampus(page); // focus is inside the game after clicking Run!
      await freezeKrampusLoop(game); // the run stands still so Krampus can't end it during the test
      const contexts = await game.evaluate(() => window.__audioContexts.length);
      check(contexts === 1, `expected the game to make 1 AudioContext, it made ${contexts}`);
      const startProblem = await audioProblem(game);
      check(!startProblem, 'audio wrong right after starting: ' + startProblem);

      // bursts of 3, 5 and 10 presses: spread over about 150 ms, and back to back with no gap
      const REPEATS = 4;
      for (const presses of [3, 5, 10]) {
        for (const spread of [true, false]) {
          for (let repeat = 1; repeat <= REPEATS; repeat++) {
            const gap = spread ? Math.floor(150 / presses) : 0;
            for (let i = 0; i < presses; i++) {
              await page.keyboard.press('KeyP');
              if (gap) await sleep(gap);
            }
            const problem = await audioProblem(game);
            const what = `${presses} presses ${spread ? 'over 150 ms' : 'back to back'}, try ${repeat}`;
            check(!problem, `${what}: ${problem}`);
          }
        }
      }

      // finish running, with the audio clock moving
      if (await game.evaluate(() => window.__KR.S.mode) === 'pause') await page.keyboard.press('KeyP');
      await game.waitForFunction(() => window.__KR.S.mode === 'play');
      const endProblem = await audioProblem(game);
      check(!endProblem, 'audio wrong at the end: ' + endProblem);
    },
  },
];
