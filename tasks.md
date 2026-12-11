# tasks.md: small steps in order

Write 5 to 8 tasks. Each one needs its rule numbers and a check.

- [x] Task 1 (R1, R6): `logic.js` me `createClinic` + `book()` basic banayein: name/phone trim+validate (phone format `03` + 2 digits + `-` + 1 se 7 digits, jaise `0325-9876555`), token 1 se start aur +1, invalid input par `{ok:false,error}` aur state change na ho. Check: valid booking token 1 de; invalid phone refuse ho.
- [x] Task 2 (R2, R3, R4, R6): `book()` me duplicate-waiting phone aur daily limit (20 non-cancelled) add karein; limit message exact ho. Cancelled number reuse na ho (nextToken barhta rahe). Check: same waiting phone refuse; 20 ke baad exact limit message; cancelled slot free ho but token number naya ho.
- [x] Task 3 (R4, R6): `cancel(token)` add karein: sirf waiting token cancel ho, warna refuse; cancelled number reuse na ho. Check: waiting cancel ok; called/cancelled/missing cancel refuse with clear message.
- [x] Task 4 (R5, R6): `callNext()` add karein: lowest waiting token ko called mark kare; koi waiting na ho to refuse. Check: order sahi ho; empty/waiting-none par clear message aur no change.
- [x] Task 5 (R7): `getTokens()` aur state restore support confirm karein (`createClinic({ tokens, limit })` se saved tokens load). Check: saved tokens se clinic bane, nextToken sahi continue ho, refresh scenario data-ready ho.
- [x] Task 6 (R1-R7): `index.html` + `styles.css` banayein: token-counter style page (bara "now serving" card, stats, booking form, Call Next, message area, token table), normal script tags se `logic.js`/`ui.js` load karein. Check: page browser me load ho, mobile width par bhi theek dikhe.
- [x] Task 7 (R1-R7): `ui.js` me DOM wiring + localStorage save/load + render/message handling likhein: now-serving/stats update, status badges. Check: book/cancel/call next UI se kaam kare, messages dikhein, refresh ke baad data rahe.
- [x] Task 8 (R1-R7): Manual smoke test (aap ke dummy data ke liye ready). Check: invalid phone, duplicate waiting, limit message, cancel rules, call-next order, refresh persistence sab expected hon. (Aap kahen to baad me tests.html/tests.js check.)
- [x] Task 9 (R8): Phone prefix support (`0` wala `03XX-XXXXXXX` aur `92` wala `923XX-XXXXXXX`). Check: `0325-0000000` aur `92325-0000000` dono book hon, invalid prefix refuse ho. Naye tests likhein aur verify karein.
- [x] Task 10 (R9): Phone input auto-formatting in `ui.js` (`0` se start hone par 4 digits ke baad `-`, `92` se start hone par 5 digits ke baad `-`). Check: User input type karne par `-` automatic lag jaye (`0325-` ya `92325-`).
