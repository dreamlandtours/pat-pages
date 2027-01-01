// Interest list for "Your First Desert Backpack".
// ENDPOINT is empty on the preview: the form then shows its confirmation and sends nothing.
// When the list is switched on, ENDPOINT is the address of the sign-up function (see BUILD.md).
// A newsletter link carries ?s=<Kit subscriber id>; the page then asks for one tap and no email.
(function () {
  var ENDPOINT = document.documentElement.getAttribute("data-signup") || "";
  var form = document.getElementById("su");
  if (!form) return;
  var err = document.getElementById("su-err");
  var btn = document.getElementById("su-btn");
  var done = document.getElementById("su-done");
  var sid = new URLSearchParams(location.search).get("s") || "";
  var known = /^[0-9a-z]{1,24}$/i.test(sid);

  if (known) {
    form.querySelectorAll("[data-newonly]").forEach(function (el) { el.hidden = true; });
    document.getElementById("su-intro").hidden = true;
    document.getElementById("su-known").hidden = false;
  }

  function fail(msg, field) {
    err.textContent = msg;
    err.hidden = false;
    btn.disabled = false;
    btn.textContent = "Add me to the list";
    if (field) field.focus();
  }

  function finish(first, email) {
    document.getElementById("su-name").textContent = first ? ", " + first : "";
    document.getElementById("su-where").textContent = email ? " at " + email : "";
    document.getElementById("su-form").hidden = true;
    done.hidden = false;
    done.focus({ preventScroll: true });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    err.hidden = true;
    var first = form.first_name.value.trim();
    var email = form.email.value.trim();
    if (!known) {
      if (!first) return fail("Please enter your first name.", form.first_name);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return fail("Please enter an email address, like you@example.com.", form.email);
    }
    btn.disabled = true;
    btn.textContent = "Adding you to the list";
    var body = { worry: form.worry.value, company: form.company.value };
    if (known) body.subscriber = sid; else { body.first_name = first; body.email = email; }
    if (!ENDPOINT) return setTimeout(function () { finish(first, email); }, 400);
    fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (d) { if (!r.ok || !d.ok) throw new Error(); finish(first, email); }); })
      .catch(function () { fail("That didn't go through. Please try again, or call us at (801) 251-6036 and we'll add you."); });
  });
})();
