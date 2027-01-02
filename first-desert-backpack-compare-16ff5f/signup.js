// Interest list for "Your First Desert Backpack".
// ENDPOINT is the address of the sign-up function (functions/api/signup.js, see BUILD.md).
// Where it is empty (the pat-pages preview), the page shows its confirmation and sends nothing.
// A newsletter link carries ?s=<Kit subscriber id>. The page then asks for one tap and no email,
// and the button at the top of the page does the adding itself. Nothing is added when the page loads.
(function () {
  var ENDPOINT = document.documentElement.getAttribute("data-signup") || "";
  var $ = function (id) { return document.getElementById(id); };
  var form = $("su");
  if (!form) return;
  var btn = $("su-btn"), topAdd = $("top-add"), topJoin = $("top-join"), head = $("list-h");
  var HEAD = head.textContent;
  var sid = new URLSearchParams(location.search).get("s") || "";
  var known = /^\d{3,15}$/.test(sid);
  var added = false, who = {};
  // What this page added last, with the undo token the function handed back; and a mistyped address it replaces.
  var last = null, prev = null;
  var newOnly = function (hide) { form.querySelectorAll("[data-newonly]").forEach(function (el) { el.hidden = hide; }); };

  if (known) {
    newOnly(true);
    $("su-intro").hidden = true;
    $("su-known").hidden = false;
    $("top-known").hidden = false;
    topJoin.hidden = true;
    topAdd.hidden = false;
    // "Forwarded email? Use the form" opens this page without the subscriber id.
    document.querySelectorAll("[data-useform]").forEach(function (a) { a.href = location.pathname + "#list"; });
  }

  function say(id, msg) { var e = $(id); e.textContent = msg; e.hidden = !msg; }
  function clear() {
    say("su-err", ""); say("top-err", ""); say("su-first-err", ""); say("su-email-err", "");
    form.first_name.removeAttribute("aria-invalid"); form.email.removeAttribute("aria-invalid");
  }
  function busy(on, label) {
    btn.disabled = on; topAdd.disabled = on;
    btn.textContent = on ? label : (added ? "Send my answer" : "Add me to the list");
    if (!added) topAdd.textContent = on ? label : "Add me to the list";
  }

  function post(body, then, fail) {
    if (!ENDPOINT) return setTimeout(function () { then({}); }, 400);
    fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (d) { if (!r.ok || !d.ok) throw new Error(); then(d); }); })
      .catch(function () { if (fail) return fail(); busy(false); var m = "That didn't go through. Please try again, or call us at (801) 251-6036."; say("su-err", m); say("top-err", m); });
  }

  function noted(worry) {
    form.hidden = true; $("top-done").hidden = true;
    $("su-ans").textContent = worry; $("su-noted").hidden = false;
  }

  // inactive: Kit holds this address as unsubscribed, so no email of ours reaches it. The page says so and how to fix it.
  function onAdded(worry, fromTop, inactive) {
    added = true;
    head.textContent = (inactive ? "One more step" : "\u2713\u2002You're on the list") + (who.first_name ? ", " + who.first_name : "");
    head.classList.add("done");
    $("su-intro").hidden = true; $("su-known").hidden = true; $("top-known").hidden = true;
    $("su-where").textContent = who.email ? "you at " + who.email : "your newsletter address";
    $("su-thanks").hidden = !!inactive; $("su-inactive").hidden = !inactive;
    $("su-fixp").hidden = known; $("top-off").hidden = true;
    // A newsletter reader leaves this list with the undo, not with the unsubscribe link, which ends the whole newsletter.
    $("top-undo").hidden = !(known && fromTop); $("su-undop").hidden = !known; $("su-unsub").hidden = known;
    newOnly(true);
    topJoin.hidden = true; topAdd.hidden = false; topAdd.disabled = true;
    topAdd.textContent = inactive ? "One more step" : "\u2713\u2002You're on the list"; topAdd.classList.add("pressed");
    if (worry) { noted(worry); }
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
      if (!first) { say("su-first-err", "Please enter your first name."); form.first_name.setAttribute("aria-invalid", "true"); bad = form.first_name; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { say("su-email-err", "Please enter an email address, like you@example.com."); form.email.setAttribute("aria-invalid", "true"); bad = bad || form.email; }
      if (bad) return bad.focus();
      who = { first_name: first, email: email };
      body.first_name = first; body.email = email;
    }
    busy(true, "Adding you to the list");
    var go = function () {
      post(body, function (d) { last = { email: body.email || "", undo: d.undo || "" }; prev = null; onAdded(worry, fromTop, !!d.inactive); });
    };
    // A corrected address: take the mistyped one off first. The new address is added either way.
    if (!known && prev && prev.undo && prev.email !== body.email) post({ email: prev.email, remove: true, undo: prev.undo }, go, go);
    else go();
  }

  function sendWorry() {
    clear();
    var worry = form.worry.value;
    if (!worry) return say("su-err", "Please choose one from the list first.");
    var body = { worry: worry, company: form.company.value };
    if (known) body.subscriber = sid; else { body.first_name = who.first_name; body.email = who.email; }
    busy(true, "Sending your answer");
    post(body, function (d) { if (last && d.undo) last.undo = d.undo; busy(false); noted(worry); });
  }

  // A mistyped address: open the two fields again. The next send adds the corrected address.
  $("su-fix").addEventListener("click", function () {
    added = false; clear(); prev = last;
    head.textContent = HEAD; head.classList.remove("done");
    $("su-thanks").hidden = true; $("su-inactive").hidden = true; $("su-fixp").hidden = true; $("su-noted").hidden = true; $("top-done").hidden = true;
    $("su-intro").hidden = false;
    form.hidden = false; newOnly(false);
    btn.disabled = false; btn.textContent = "Add me to the list"; btn.classList.remove("ghost");
    topAdd.hidden = true; topAdd.disabled = false; topAdd.classList.remove("pressed"); topJoin.hidden = false;
    form.email.focus(); form.email.select();
  });
  // The undo for a newsletter reader's one tap: takes the course tag off again.
  function undo() {
    clear();
    post({ subscriber: sid, remove: true, undo: last ? last.undo : "", company: form.company.value }, function () {
      added = false; last = null;
      head.textContent = HEAD; head.classList.remove("done");
      $("su-thanks").hidden = true; $("su-inactive").hidden = true; $("su-undop").hidden = true; $("su-noted").hidden = true;
      $("top-done").hidden = true; $("top-undo").hidden = true;
      $("su-known").hidden = false; $("top-known").hidden = false; $("top-off").hidden = false;
      form.hidden = false; btn.disabled = false; btn.textContent = "Add me to the list"; btn.classList.remove("ghost");
      topAdd.disabled = false; topAdd.classList.remove("pressed"); topAdd.textContent = "Add me to the list";
    });
  }
  document.querySelectorAll(".js-undo").forEach(function (b) { b.addEventListener("click", undo); });
  $("su-change").addEventListener("click", function () {
    $("su-noted").hidden = true; form.hidden = false;
    btn.disabled = false; btn.textContent = "Send my answer"; btn.classList.add("ghost");
    form.worry.focus();
  });

  form.addEventListener("submit", function (e) { e.preventDefault(); if (added) sendWorry(); else add(false); });
  topAdd.addEventListener("click", function () { if (!added) add(true); });
})();
