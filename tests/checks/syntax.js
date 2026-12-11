// Syntax check: every JavaScript file, and every <script> block inside the game pages, must at least parse.
// This catches typos like a missing bracket before anything is opened in a browser.

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

module.exports = [
  {
    name: 'syntax: js/*.js and games/common.js pass node --check',
    modes: ['none'],
    async run(t) {
      const files = fs.readdirSync(path.join(t.root, 'js'))
        .filter((f) => f.endsWith('.js'))
        .map((f) => path.join(t.root, 'js', f));
      files.push(path.join(t.root, 'games', 'common.js'));
      const problems = [];
      for (const file of files) {
        try {
          execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
        } catch (err) {
          // keep the useful part of node's message: the file and line, the code, and the error
          const lines = String(err.stderr || err.message).split('\n').filter((l) => l.trim() && !/^\s+at /.test(l) && !/^Node\.js v/.test(l));
          problems.push(lines.join('\n'));
        }
      }
      if (problems.length) throw new Error(problems.join('\n\n'));
    },
  },

  {
    name: 'syntax: inline scripts in games/*.html parse',
    modes: ['none'],
    async run(t) {
      const gamesFolder = path.join(t.root, 'games');
      const problems = [];
      let count = 0;
      for (const file of fs.readdirSync(gamesFolder).filter((f) => f.endsWith('.html'))) {
        const html = fs.readFileSync(path.join(gamesFolder, file), 'utf8');
        // every <script> ... </script> that has code inside (not <script src="...">)
        const scriptBlocks = /<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi;
        let match;
        while ((match = scriptBlocks.exec(html))) {
          const attributes = match[1] || '';
          if (/\bsrc\s*=/.test(attributes) || !match[2].trim()) continue;
          count++;
          const line = html.slice(0, match.index).split('\n').length;
          try {
            // only compiles the code (the same parser node --check uses); nothing is run
            new vm.Script(match[2], { filename: `games/${file} (script starting on line ${line})` });
          } catch (err) {
            problems.push(`games/${file}, script starting on line ${line}: ${err.message}`);
          }
        }
      }
      if (count === 0) throw new Error('found no inline scripts to check');
      if (problems.length) throw new Error(problems.join('\n'));
    },
  },
];
