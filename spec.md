# spec.md: WHAT we are building

## Goal
Small clinic ke liye simple one-day token page banana hai. Is se patients ko token number milega aur staff agla patient call kar sakega, taake desk par bheer/argument kam ho.

## Features
- Book a token (name, phone).
- Cancel a token (sirf waiting token).
- Call the next patient (lowest waiting token).
- Show all tokens with status: waiting, called, cancelled.
- Data page refresh ke baad bhi rahe (localStorage).

## Rules
(Use the same numbers as client-brief.md.)
- R1: Booking ke liye name aur phone zaroori hain. Name khali/sirf spaces nahi ho sakta. Phone sirf digits me hoga, `03` se start hoga, aur total 11 digits hoga (na kam, na zyada; space/dash allow nahi). Name/phone save se pehle trim honge. Tokens 1 se start honge aur har booking par +1 (number kabhi reuse nahi hoga).
- R2: Ek phone number ke do waiting tokens nahi ho sakte. Jab us phone ka token called ya cancelled ho jaye, tab wahi phone dobara book kar sakta hai.
- R3: Daily limit 20 non-cancelled patients (waiting + called) hai. Cancelled tokens count nahi hote. 20 ke baad booking refuse hogi aur message: `aj ke patients token khatam hogae hai ab kal appointment ke lie try karen thank you`.
- R4: Sirf waiting token cancel ho sakta hai. Cancelled token number dobara use nahi hoga.
- R5: "Call next" sab se chhota (lowest) waiting token choose karega aur usko called mark karega.
- R6: Agar koi action refuse ho (invalid input, duplicate waiting phone, limit full, invalid cancel, koi waiting nahi) to kuch change nahi hoga aur page par clear message dikhega.
- R7: Data page refresh ke baad bhi mojood rahega (localStorage).

## Edge cases
(What can go wrong? What should the app do then?)
- Khali name / sirf spaces: refuse, clear message, koi token create na ho.
- Invalid phone (03 se start na ho, 11 digits na hon, ya digits ke ilawa kuch): refuse, clear message.
- Same phone ka waiting token already mojood: refuse, clear message, duplicate waiting token na bane.
- Limit 20 poori (non-cancelled): refuse, data unchanged, exact limit message dikhaye.
- Ghalat token number cancel karna ya non-waiting (called/cancelled) cancel karna: refuse, clear message, status/number change na ho.
- Call next jab koi waiting na ho: refuse, clear message, kuch change na ho.
- Double submit/click se duplicate booking na bane (logic duplicate-waiting/limit checks se roke).
- Refresh ke baad tokens/state localStorage se wapas load ho.

## Not included
(What are we NOT building?)
- Login, SMS, automatic new day.
- Ye version sirf ek din ke liye hai.
- Database/server/build tools/libraries nahi (sirf HTML, CSS, JS + localStorage).

## Change log
- Version 1: first version (initial spec based on client brief + discussion).
