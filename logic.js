// logic.js - clinic token rules only (no DOM, no localStorage)

// createClinic({ limit, tokens }) -> clinic object
// Task 1: book() ka basic part (name/phone validate, token 1 se +1).
// Task 2: duplicate waiting phone + daily limit (cancelled count nahi hota).
function createClinic(options) {
  var opts = options || {};
  var limit = opts.limit === undefined ? 20 : opts.limit;
  var limitMessage = "aj ke patients token khatam hogae hai ab kal appointment ke lie try karen thank you";
  var saved = opts.tokens || [];
  var tokens = saved.map(function (t) {
    return { token: t.token, name: t.name, phone: t.phone, status: t.status };
  });
  var nextToken = 1;

  tokens.forEach(function (t) {
    if (t.token >= nextToken) {
      nextToken = t.token + 1;
    }
  });

  function countBooked() {
    return tokens.filter(function (t) { return t.status !== "cancelled"; }).length;
  }

  // book({ name, phone }) -> { ok: true, token } ya { ok: false, error }
  function book(patient) {
    var input = patient || {};
    var name = String(input.name === undefined ? "" : input.name).trim();
    var phone = String(input.phone === undefined ? "" : input.phone).trim();

    if (!name) {
      return { ok: false, error: "Name is required." };
    }
    // R1, R8: Phone prefix check (0 -> 03XX-XXXXXXX, 92 -> 923XX-XXXXXXX)
    var isValid0 = /^03\d{2}-\d{1,7}$/.test(phone);
    var isValid92 = /^923\d{2}-\d{1,7}$/.test(phone);

    if (phone.indexOf("0") === 0) {
      if (!isValid0) {
        return { ok: false, error: "Phone starting with 0 must match 03XX-XXXXXXX format." };
      }
    } else if (phone.indexOf("92") === 0) {
      if (!isValid92) {
        return { ok: false, error: "Phone starting with 92 must match 923XX-XXXXXXX format." };
      }
    } else {
      return { ok: false, error: "Phone must start with 0 (e.g. 0325-0000000) or 92 (e.g. 92325-0000000)." };
    }

    var hasWaiting = tokens.some(function (t) {
      return t.phone === phone && t.status === "waiting";
    });
    if (hasWaiting) {
      return { ok: false, error: "This phone already has a waiting token." };
    }
    if (countBooked() >= limit) {
      return { ok: false, error: limitMessage };
    }

    var token = nextToken;
    tokens.push({ token: token, name: name, phone: phone, status: "waiting" });
    nextToken = token + 1;

    return { ok: true, token: token };
  }

  // cancel(token) -> { ok: true } ya { ok: false, error }
  // Task 3: sirf waiting token cancel hota hai; number dobara use nahi hota.
  function cancel(tokenNumber) {
    var wanted = Number(tokenNumber);
    var found = null;

    for (var i = 0; i < tokens.length; i++) {
      if (tokens[i].token === wanted) {
        found = tokens[i];
      }
    }
    if (!found) {
      return { ok: false, error: "Token " + tokenNumber + " not found." };
    }
    if (found.status !== "waiting") {
      return { ok: false, error: "Only a waiting token can be cancelled." };
    }

    found.status = "cancelled";
    return { ok: true };
  }

  // callNext() -> { ok: true, token } ya { ok: false, error }
  // Task 4: sab se chhota (lowest) waiting token called hota hai.
  function callNext() {
    var next = null;

    for (var i = 0; i < tokens.length; i++) {
      if (tokens[i].status === "waiting" && (next === null || tokens[i].token < next.token)) {
        next = tokens[i];
      }
    }
    if (!next) {
      return { ok: false, error: "Nobody is waiting." };
    }

    next.status = "called";
    return { ok: true, token: next.token };
  }

  // getTokens() -> tokens ki copy (token number order)
  // Task 5: UI/tests ke liye read-only copy.
  function getTokens() {
    return tokens
      .slice()
      .sort(function (a, b) { return a.token - b.token; })
      .map(function (t) {
        return { token: t.token, name: t.name, phone: t.phone, status: t.status };
      });
  }

  return { book: book, cancel: cancel, callNext: callNext, getTokens: getTokens };
}
