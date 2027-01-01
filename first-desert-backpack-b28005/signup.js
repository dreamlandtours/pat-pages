// Interest list for "Your First Desert Backpack".
// ENDPOINT is empty on the preview: the page then shows its confirmation and sends nothing.
// When the list is switched on, ENDPOINT is the address of the sign-up function (functions/api/signup.js, see BUILD.md).
// A newsletter link carries ?s=<Kit subscriber id>. The page then asks for one tap and no email,
// and the button at the top of the page does the adding itself.
(function () {
  var ENDPOINT = document.documentElement.getAttribute("data-signup") || "";
  var $ = function (id) { return document.getElementById(id); };
  var form = $("su");
  if (!form) return;
  var btn = $("su-btn"), topAdd = $("top-add"), topJoin = $("top-join"), head = $("list-h");
  var sid = new URLSearchParams(location.search).get("s") || "";
  var known = /^\d{3,15}$/.test(sid);
  var added = false, who = {};

  if (known) {
    form.querySelectorAll("[data-newonly]").forEach(function (el) { el.hidden = true; });
    $("su-intro").hidden = true;
    $("su-known").hidden = false;
    topJoin.hidden = true;
    topAdd.hidden = false;
  }

  function say(id, msg) { var e = $(id); e.textContent = msg; e.hidden = !msg; }
  function clear() { say("su-err", ""); say("su-first-err", ""); say("su-email-err", ""); }
  function busy(on, label) {
    btn.disabled = on; topAdd.disabled = on;
    btn.textContent = on ? label : (added ? "Send my answer" : "Add me to the list");
    if (!added) topAdd.textContent = on ? label : "Add me to the list";
  }

  function post(body, then) {
    if (!ENDPOINT) return setTimeout(then, 400);
    fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (d) { if (!r.ok || !d.ok) throw new Error(); then(); }); })
      .catch(function () { busy(false); say("su-err", "That didn't go through. Please try again, or call us at (801) 251-6036 and we'll add you."); });
  }

  function onAdded(worry, fromTop) {
    added = true;
    head.textContent = "\u2713 You're on the list" + (who.first_name ? ", " + who.first_name : "");
    head.classList.add("done");
    $("su-intro").hidden = true; $("su-known").hidden = true;
    $("su-where").textContent = who.email ? " at " + who.email : "";
    $("su-thanks").hidden = false;
    form.querySelectorAll("[data-newonly]").forEach(function (el) { el.hidden = true; });
    topJoin.hidden = true; topAdd.hidden = false; topAdd.disabled = true;
    topAdd.textContent = "\u2713 You're on the list"; topAdd.classList.add("pressed");
    if (worry) { form.hidden = true; }
    else { btn.disabled = false; btn.textContent = "Send my answer"; btn.classList.add("ghost"); if (fromTop) $("top-done").hidden = false; }
    if (!fromTop) head.focus({ preventScroll: true });
  }

  function add(fromTop) {
    clear();
    var body = { company: form.company.value };
    var worry = fromTop ? "" : form.worry.value;
    if (worry) body.worry = worry;
    if (known) { body.subscriber = sid; }
    else {
      var first = form.first_name.value.trim(), email = form.email.value.trim(), bad = null;
      if (!first) { say("su-first-err", "Please enter your first name."); bad = form.first_name; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { say("su-email-err", "Please enter an email address, like you@example.com."); bad = bad || form.email; }
      if (bad) return bad.focus();
      who = { first_name: first, email: email };
      body.first_name = first; body.email = email;
    }
    busy(true, "Adding you to the list");
    post(body, function () { onAdded(worry, fromTop); });
  }

  function sendWorry() {
    clear();
    if (!form.worry.value) return say("su-err", "Please choose one from the list first.");
    var body = { worry: form.worry.value, company: form.company.value };
    if (known) body.subscriber = sid; else { body.first_name = who.first_name; body.email = who.email; }
    busy(true, "Sending your answer");
    post(body, function () { form.hidden = true; $("top-done").hidden = true; $("su-noted").hidden = false; });
  }

  form.addEventListener("submit", function (e) { e.preventDefault(); if (added) sendWorry(); else add(false); });
  topAdd.addEventListener("click", function () { if (!added) add(true); });
})();
