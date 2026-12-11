# ClausPhone

**[▶ Play ClausPhone](https://nickvanvalin.github.io/clausphone/)** in your browser. No download needed.

Santa lost his phone, and you found it.

ClausPhone is a holiday-themed phone home screen you can actually use. Tap the apps to read Santa's texts and email, or open one of the playable mini-games:

- **Krampus Run**: an endless runner where an elf flees Krampus down an icy forest path
- **Elf Hop**: bounce from candy cane to candy cane up to the stars
- **Rocket Reindeer**: fly a rocket-pack reindeer through Santa's workshop
- **Sugarplum Slice**: swipe to slice ornaments and cookies, but never the coal
- **Wrapper Toss**: flick crumpled wrapping paper into the bin
- **Operation: Nice List**: a top-down stealth game where a rogue elf sneaks past guards to get on the Nice List

## Play it

Open `index.html` in any modern browser. Works on desktop and mobile. No install or build step.

## How it was built

Built with Claude as an AI pair programmer. Plain HTML, CSS and JavaScript with the Canvas API for graphics and the Web Audio API for sound, so there are no outside libraries or image files.

The `.claude/` folder holds the small agent setup I now use for changes: a manager that plans the work, a **coder** agent that makes the change, and a **tester** agent that checks it and can't edit code itself.
