# plan.md: HOW we will build it

## Files
(What does each file do?)
- `index.html`: Simple page structure (booking form: name/phone, buttons: Book/Call Next, message area, tokens list). Normal script tags se `logic.js` phir `ui.js` load karega.
- `ui.js`: DOM events handle karega, `logic.js` ke functions call karega, messages/list render karega, state localStorage me save/load karega, aur phone input par auto-dash format karega (R9).
- `logic.js`: Sirf business rules. DOM/localStorage ko touch nahi karega. Tests ke required function names expose karega.
- `styles.css`: page design — token-counter style (bara "now serving" number, stats, status badges, cards, mobile-friendly).
- `spec.md`, `plan.md`, `tasks.md`: Kaam ka scope/steps/decisions.
- Test files (`test-tool.js`, `tests.html`, `tests.js`): existing, change nahi honge.

## Data
(What do we save, and what does it look like?)
- localStorage key: `clinic-tokens-v1` (single key).
- Saved JSON shape:
  - `{ "nextToken": 4, "tokens": [ { "token": 1, "name": "Ali", "phone": "03001234567", "status": "waiting" } ] }`
- `nextToken`: agla number jo assign hoga (kabhi reuse nahi).
- `tokens[]`: har booking ka record `{ token, name, phone, status }`.
- `status`: `"waiting" | "called" | "cancelled"`.
- UI load par localStorage se read karega aur `createClinic({ tokens: savedTokens, limit: 20 })` ko dega. Har successful state change ke baad naya state save hoga.
- "Now serving" ke liye koi extra save nahi: UI sab se bada `called` token dikhata hai (callNext lowest waiting leta hai, is liye latest called = highest called).

## Functions
(Which function follows which rule?)
- `createClinic({ limit = 20, tokens = [] })` -> clinic object return karega (R1, R3 state setup, R7 ke liye saved tokens accept).
  - internal state: token list + nextToken (max existing token + 1).
  - `book({ name, phone })` (R1,R2,R3,R4 number rule,R6):
    - trim name/phone; validate name non-empty.
    - phone validation (R1, R8):
      - agar `0` se start ho: pattern `/^03\d{2}-\d{1,7}$/` (jaise `0325-0000000`).
      - agar `92` se start ho: pattern `/^923\d{2}-\d{1,7}$/` (jaise `92325-0000000`).
      - in dono ke ilawa ya invalid format par refuse with clear message.
    - duplicate waiting phone check.
    - non-cancelled count < limit check; fail par exact limit message.
    - pass ho to token create (`waiting`), nextToken++.
  - `cancel(token)` (R4,R6):
    - token find karo; sirf `waiting` ho to `cancelled` mark karo.
    - warna refuse.
  - `callNext()` (R5,R6):
    - lowest token number with status `waiting` find karo.
    - na mile to refuse; mile to `called` mark karo.
  - `getTokens()` (R7 support/UI):
    - tokens ki copy return karo (token number order).
- `ui.js` functions (planned): `loadState()`, `saveState()`, `showMessage()`, `renderTokens()`, `handleBook()`, `handleCancel()`, `handleCallNext()`, `init()`.

## How we will test
- Manual browser test (normal page): book/cancel/call next flows, messages, refresh persistence.
- Dummy data se manual scenarios (jab aap dein): limit full, invalid phone, duplicate waiting, cancel called/cancelled, call next empty.
- Baad me (aap ke kehne par) `tests.html` / `tests.js` run kar ke T1-T8 status check karunga. Test files change nahi karunga.
