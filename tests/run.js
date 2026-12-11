// ClausPhone test runner.
//
//   node tests/run.js                 run every test
//   node tests/run.js krampus keys    run only tests whose name contains "krampus" or "keys"
//   node tests/run.js --root ../copy  test a different copy of the project (for example an older version)
//
// Each test file in tests/checks/ exports a list of tests. See tests/README.md for how to add one.

const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { startServer } = require('./helpers');

// ---------- read the command line ----------
let projectRoot = path.join(__dirname, '..');
const filters = [];
const args = process.argv.slice(2);
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--root') projectRoot = args[++i];
  else if (args[i].startsWith('--root=')) projectRoot = args[i].slice('--root='.length);
  else filters.push(args[i].toLowerCase());
  // "--root" with nothing after it
  if (!projectRoot) {
    console.error('--root needs a folder after it, for example: node tests/run.js --root ../some-other-copy');
    process.exit(1);
  }
}
projectRoot = path.resolve(projectRoot);
if (!fs.existsSync(path.join(projectRoot, 'index.html'))) {
  console.error('No index.html found in ' + projectRoot);
  process.exit(1);
}

// ---------- collect the tests ----------
// A test can run once per "mode":
//   http: the phone is loaded from a small local web server (like a real website)
//   file: the phone is opened straight from the disk (like double-clicking index.html); the game frame counts as a different site then
//   none: no browser needed (for example the syntax check)
const checksFolder = path.join(__dirname, 'checks');
const allTests = [];
for (const fileName of fs.readdirSync(checksFolder).sort()) {
  if (!fileName.endsWith('.js')) continue;
  for (const test of require(path.join(checksFolder, fileName))) {
    for (const mode of test.modes || ['http']) {
      const fullName = mode === 'none' ? test.name : `${test.name} [${mode}]`;
      allTests.push({ ...test, mode, fullName });
    }
  }
}
const tests = filters.length
  ? allTests.filter((t) => filters.some((f) => t.fullName.toLowerCase().includes(f)))
  : allTests;
if (!tests.length) {
  console.error('No tests match: ' + filters.join(' '));
  process.exit(1);
}

// Console messages that are not real problems.
function isHarmless(text, url) {
  return /favicon\.ico/.test(url || '') || /favicon\.ico/.test(text);
}

// Stops a test that hangs.
function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((resolve, reject) => {
    timer = setTimeout(() => reject(new Error(`test took longer than ${ms / 1000}s`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

async function main() {
  const startedAt = Date.now();
  console.log('Testing ' + projectRoot + '\n');

  // only start the browser and the web server when a selected test needs them
  const needsBrowser = tests.some((t) => t.mode !== 'none');
  const needsServer = tests.some((t) => t.mode === 'http');
  const server = needsServer ? await startServer(projectRoot) : null;
  let browser = null;
  if (needsBrowser) {
    const { chromium } = require('playwright');
    browser = await chromium.launch();
  }

  const results = [];
  for (const test of tests) {
    const testStart = Date.now();
    const errors = [];
    const notes = [];
    let context = null;
    const t = {
      mode: test.mode,
      root: projectRoot,
      baseUrl: test.mode === 'http' ? server.url : pathToFileURL(projectRoot).href + '/',
      browser,
      // a note to print under the test's result line (for example "had to swipe twice")
      log(message) {
        notes.push(message);
      },
      // collects console errors and crashes from the page and every frame inside it
      watchForErrors(page) {
        page.on('console', (msg) => {
          if (msg.type() !== 'error') return;
          const url = msg.location().url;
          if (!isHarmless(msg.text(), url)) errors.push(`console error: ${msg.text()} (${url})`);
        });
        page.on('pageerror', (err) => errors.push('page crashed: ' + err.message));
      },
    };
    let failure = null;
    try {
      if (test.mode !== 'none') {
        // a fresh context per test means fresh localStorage, so tests don't affect each other
        context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
        context.setDefaultTimeout(10000);
        // the games load Google Fonts; answer with an empty stylesheet so tests work offline and don't wait on the internet
        await context.route(/^https?:\/\/(?!127\.0\.0\.1[:/])/, (route) =>
          route.fulfill({ status: 200, contentType: 'text/css', body: '' }));
        t.context = context;
      }
      await withTimeout(test.run(t), test.timeout || 45000);
      if (errors.length) failure = 'errors in the browser:\n' + errors.join('\n');
    } catch (err) {
      // keep the first few lines of the message, without Playwright's colour codes
      const message = err && err.message ? err.message : String(err);
      failure = message.replace(/\x1b\[[0-9;]*m/g, '').split('\n').slice(0, 6).join('\n');
      if (errors.length) failure += '\nalso saw errors in the browser:\n' + errors.join('\n');
    }
    if (context) await context.close().catch(() => {});

    const seconds = ((Date.now() - testStart) / 1000).toFixed(1);
    if (failure) {
      console.log(`FAIL  ${test.fullName}  (${seconds}s)`);
      console.log(failure.replace(/^/gm, '        '));
    } else {
      console.log(`PASS  ${test.fullName}  (${seconds}s)`);
    }
    for (const note of notes) console.log('        note: ' + note);
    results.push({ name: test.fullName, ok: !failure });
  }

  if (browser) await browser.close();
  if (server) await server.close();

  const passed = results.filter((r) => r.ok).length;
  const failed = results.length - passed;
  const totalSeconds = ((Date.now() - startedAt) / 1000).toFixed(1);
  console.log(`\n${passed} passed, ${failed} failed, ${results.length} total in ${totalSeconds}s`);
  if (failed) {
    console.log('Failed tests:');
    for (const r of results) if (!r.ok) console.log('  ' + r.name);
  }
  process.exit(failed ? 1 : 0);
}

main().catch((err) => {
  console.error('The test runner itself crashed:', err);
  process.exit(1);
});
