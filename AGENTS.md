# AGENTS.md: rules for AI in this project

## How we work
- Read spec.md, plan.md and tasks.md before any work.
- Do not write app code until these three files are filled in.
- Do one task at a time. Stop after each task so I can check it.
- If a rule is missing or unclear, ask me. Do not guess.
- When a rule changes, update spec.md, plan.md and tasks.md before the code.

## Tech rules
- Use only HTML, CSS and JavaScript. Do not install anything. No build step.
- index.html: the page. Create ui.js for the buttons and for saving data with localStorage.
- logic.js: the rules only. It must not touch the page or localStorage.
- Load the files with normal script tags, not type="module".
- Do not change test-tool.js, tests.html or the given tests T1 to T8 in tests.js.

## Function names in logic.js (the tests use these names)
- `createClinic({ limit, tokens })` returns an object with the functions below. Both are optional. The normal limit is 20. `tokens` is saved data.
- `book({ name, phone })` returns `{ ok: true, token: 1 }`
- `cancel(token)` returns `{ ok: true }`
- `callNext()` returns `{ ok: true, token: 1 }`
- `getTokens()` returns a list like `[{ token: 1, name, phone, status: "waiting" }]`
- Status is "waiting", "called" or "cancelled"
- When something is refused, return `{ ok: false, error: "clear message" }`

## My rules (add 3 to 5 of your own)
Write rules about HOW AI should work, not new features.
- Ek task, ek waqt: sirf current task par kaam karun; changes ka short summary aur exact check bataun; aap ke confirm ke baad agla task shuru karun.
- Spec pehle, code baad me: behavior/message decide hone par pehle `spec.md`, `plan.md`, `tasks.md` update hon; rule clear na ho to guess na karun.
- Logic/UI alag rakhoon: `logic.js` me sirf rules (no DOM, no localStorage); `ui.js`/`index.html` me UI aur storage. Sirf zaroori files touch karun.
- Kam aur safe changes: extra library/feature/refactor na karun; existing test files (`test-tool.js`, `tests.html`, `tests.js` ke T1–T8) change na karun; custom tests T9+ me add karun.
- Client/Rule change workflow: jab naya rule (jaise R8) aye, to pehle documentation updates (spec, plan, tasks) hon, phir logic code, tests aur documentation verify hon.
- Confusion par ruk jaun: requirement ya expected message ambiguous ho to code se pehle aap se poochun.

