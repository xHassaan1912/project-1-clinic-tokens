// ui.js - page wiring + localStorage (rules logic.js me hain)

var STORAGE_KEY = "clinic-tokens-v1";
var DAILY_LIMIT = 20;

var clinic = null;
var els = {};

function loadSavedTokens() {
  try {
    var raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    var data = JSON.parse(raw);
    return data && Array.isArray(data.tokens) ? data.tokens : [];
  } catch (e) {
    return [];
  }
}

function saveState() {
  var tokens = clinic.getTokens();
  var nextToken = 1;

  tokens.forEach(function (t) {
    if (t.token >= nextToken) nextToken = t.token + 1;
  });

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ nextToken: nextToken, tokens: tokens }));
  } catch (e) {
    // storage full/blocked: page phir bhi chalta rahe
  }
}

function showMessage(text, isError) {
  els.message.textContent = text;
  els.message.className = "message " + (isError ? "error" : "ok");
}

function clearMessage() {
  els.message.textContent = "";
  els.message.className = "message";
}

function showToday() {
  var now = new Date();
  els.today.textContent = now.toLocaleDateString(undefined, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

function renderTokens() {
  var tokens = clinic.getTokens();
  var counts = { waiting: 0, called: 0, cancelled: 0 };
  var current = 0;

  els.rows.innerHTML = "";

  tokens.forEach(function (t) {
    if (counts[t.status] !== undefined) counts[t.status]++;
    if (t.status === "called" && t.token > current) current = t.token;

    var row = document.createElement("tr");

    var tokenCell = document.createElement("td");
    tokenCell.textContent = String(t.token);
    row.appendChild(tokenCell);

    var nameCell = document.createElement("td");
    nameCell.textContent = t.name;
    row.appendChild(nameCell);

    var phoneCell = document.createElement("td");
    phoneCell.textContent = t.phone;
    row.appendChild(phoneCell);

    var statusCell = document.createElement("td");
    var badge = document.createElement("span");
    badge.className = "badge badge-" + t.status;
    badge.textContent = t.status;
    statusCell.appendChild(badge);
    row.appendChild(statusCell);

    var actionCell = document.createElement("td");
    actionCell.className = "right";
    if (t.status === "waiting") {
      var cancelBtn = document.createElement("button");
      cancelBtn.type = "button";
      cancelBtn.className = "btn small";
      cancelBtn.textContent = "Cancel";
      cancelBtn.setAttribute("data-token", String(t.token));
      cancelBtn.setAttribute("aria-label", "Cancel token " + t.token);
      actionCell.appendChild(cancelBtn);
    }
    row.appendChild(actionCell);

    els.rows.appendChild(row);
  });

  els.nowServing.textContent = current ? String(current) : "--";
  els.statWaiting.textContent = String(counts.waiting);
  els.statCalled.textContent = String(counts.called);
  els.statCancelled.textContent = String(counts.cancelled);

  var hasTokens = tokens.length > 0;
  els.empty.hidden = hasTokens;
  els.table.hidden = !hasTokens;
}

function handlePhoneInput(event) {
  var input = event.target;
  var val = input.value;
  var digits = val.replace(/\D/g, "");

  if (digits.indexOf("0") === 0) {
    if (digits.length <= 4) {
      input.value = digits;
    } else {
      input.value = digits.slice(0, 4) + "-" + digits.slice(4, 11);
    }
  } else if (digits.indexOf("92") === 0) {
    if (digits.length <= 5) {
      input.value = digits;
    } else {
      input.value = digits.slice(0, 5) + "-" + digits.slice(5, 12);
    }
  } else {
    input.value = digits.slice(0, 12);
  }
}

function handleBook(event) {
  event.preventDefault();
  clearMessage();

  var result = clinic.book({ name: els.name.value, phone: els.phone.value });

  if (!result.ok) {
    showMessage(result.error, true);
    return;
  }

  saveState();
  renderTokens();
  showMessage("Token " + result.token + " booked for " + els.name.value.trim() + ".", false);
  els.form.reset();
  els.name.focus();
}

function handleCallNext() {
  clearMessage();

  var result = clinic.callNext();

  if (!result.ok) {
    showMessage(result.error, true);
    return;
  }

  saveState();
  renderTokens();
  showMessage("Now calling token " + result.token + ".", false);
}

function handleCancel(event) {
  var target = event.target;
  if (!target || target.tagName !== "BUTTON" || !target.hasAttribute("data-token")) return;

  clearMessage();

  var token = Number(target.getAttribute("data-token"));
  var result = clinic.cancel(token);

  if (!result.ok) {
    showMessage(result.error, true);
    return;
  }

  saveState();
  renderTokens();
  showMessage("Token " + token + " cancelled.", false);
}

function init() {
  els.form = document.getElementById("book-form");
  els.name = document.getElementById("name");
  els.phone = document.getElementById("phone");
  els.callNext = document.getElementById("call-next");
  els.message = document.getElementById("message");
  els.table = document.getElementById("token-table");
  els.rows = document.getElementById("token-rows");
  els.empty = document.getElementById("empty");
  els.today = document.getElementById("today");
  els.nowServing = document.getElementById("now-serving");
  els.statWaiting = document.getElementById("stat-waiting");
  els.statCalled = document.getElementById("stat-called");
  els.statCancelled = document.getElementById("stat-cancelled");

  clinic = createClinic({ limit: DAILY_LIMIT, tokens: loadSavedTokens() });

  els.form.addEventListener("submit", handleBook);
  els.phone.addEventListener("input", handlePhoneInput);
  els.callNext.addEventListener("click", handleCallNext);
  els.rows.addEventListener("click", handleCancel);

  showToday();
  renderTokens();
}

init();
