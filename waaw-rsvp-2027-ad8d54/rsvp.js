(function () {
  'use strict';
  // The office's RSVP intake (Google Apps Script web app running as hello@). It saves each RSVP to the
  // office's Sheet and sends the confirmation email.
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycby7pceRNmS0Lgn5GhxLoGpVg-z_9UJuXs3Nn7XVtWim0G5JNxRSU1UJbPdIQ8Zce84YtA/exec';
  var PHONE = '(801) 251-6036';

  var form = document.getElementById('rsvp-form');
  var done = document.getElementById('rsvp-done');
  var going = form.querySelector('.going');
  var lodging = form.querySelector('.lodging');
  var friendsMore = form.querySelector('.friends-more');
  var errorBox = form.querySelector('.form-error');
  var submit = form.querySelector('.submit');
  var startedAt = Date.now();

  function val(name) {
    var el = form.elements[name];
    if (!el) return '';
    if (el instanceof RadioNodeList || (el.length && el[0] && el[0].type === 'radio')) {
      var checked = form.querySelector('input[name="' + name + '"]:checked');
      return checked ? checked.value : '';
    }
    return (el.value || '').trim();
  }

  function isGoing() { var a = val('attending'); return a === 'Yes' || a === 'Maybe'; }

  function sync() {
    going.hidden = !isGoing();
    form.querySelector('.phone-field').hidden = !isGoing();
    form.querySelector('.maybe-note').hidden = val('attending') !== 'Maybe';
    form.classList.toggle('is-maybe', val('attending') === 'Maybe');
    lodging.hidden = val('transport') !== 'Pick me up at my lodging';
    friendsMore.hidden = val('friends') !== 'Yes';
  }
  form.addEventListener('change', function (e) {
    sync();
    var f = e.target.closest('.field');
    if (f && f.classList.contains('invalid')) clearError(f);
  });
  sync();

  function setError(field, msg) {
    field.classList.add('invalid');
    var p = field.querySelector('.err');
    if (!p) { p = document.createElement('p'); p.className = 'err'; field.appendChild(p); }
    p.textContent = '⚠ ' + msg;
    var input = field.querySelector('input');
    if (input) input.setAttribute('aria-invalid', 'true');
  }
  function clearError(field) {
    field.classList.remove('invalid');
    var p = field.querySelector('.err');
    if (p) p.remove();
    var input = field.querySelector('input');
    if (input) input.removeAttribute('aria-invalid');
  }

  function fieldOf(name) { return form.querySelector('[name="' + name + '"]').closest('.field'); }

  function validate() {
    form.querySelectorAll('.field.invalid').forEach(clearError);
    var bad = [];
    function need(name, msg) { if (!val(name)) { setError(fieldOf(name), msg); bad.push(name); } }
    need('name', 'Enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val('email'))) { setError(fieldOf('email'), 'Enter your email, like name@example.com.'); bad.push('email'); }
    need('attending', 'Choose Yes, Maybe or No.');
    if (isGoing()) need('phone', 'Enter a cell phone number, so your guide can reach you on the day.');
    if (val('attending') === 'Yes') {
      need('lunch', 'Choose a lunch.');
      need('experience', 'Choose your hiking experience.');
      need('miles', 'Choose how far you like to hike.');
      need('transport', 'Choose pickup, meeting at the office, or not sure yet.');
    }
    return bad;
  }

  function payload() {
    var names = ['website', 'name', 'email', 'phone', 'attending', 'notes'];
    if (isGoing()) {
      names = names.concat(['social', 'lunch', 'dietary', 'experience', 'miles', 'pastTours', 'transport', 'extraDays', 'friends']);
      if (val('transport') === 'Pick me up at my lodging') names.push('lodging');
      if (val('friends') === 'Yes') names = names.concat(['friendNames', 'friendsSaturday', 'grouping']);
    }
    var out = { startedAt: startedAt };
    names.forEach(function (n) { out[n] = val(n); });
    return out;
  }

  function showFormError(msg) { errorBox.textContent = msg; errorBox.hidden = false; }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    errorBox.hidden = true;
    var bad = validate();
    if (bad.length) {
      showFormError('⚠ Please check the ' + (bad.length === 1 ? 'question' : bad.length + ' questions') + ' marked in red above.');
      var first = fieldOf(bad[0]).querySelector('input,textarea');
      if (first) first.focus();
      return;
    }
    var data = payload();
    submit.disabled = true;
    submit.innerHTML = '<span class="spin" aria-hidden="true"></span>Sending your RSVP…';

    fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(data), redirect: 'follow' })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res || !res.ok) throw new Error((res && res.error) || 'not saved');
        form.hidden = true;
        var text;
        if (data.attending === 'No') text = 'We’ll miss you on Sat, Feb 27. Thanks for letting us know.';
        else if (data.attending === 'Maybe') text = 'We’ve noted you as a maybe. A confirmation is on its way to ' + data.email + '. When you know for sure, send the form again.';
        else text = 'We can’t wait to see you in Kanab! A confirmation is on its way to ' + data.email + ', and your hike and social details follow in February.';
        done.querySelector('.done-text').textContent = text;
        done.hidden = false;
        done.focus();
        done.scrollIntoView({ behavior: 'smooth', block: 'start' });
      })
      .catch(function () {
        submit.disabled = false;
        submit.textContent = 'Send my RSVP';
        showFormError('⚠ Your RSVP didn’t go through. Please try again in a minute. If it still doesn’t work, call us at ' + PHONE + ' or email hello@dreamlandtours.net.');
      });
  });

  document.getElementById('again').addEventListener('click', function () {
    done.hidden = true;
    form.hidden = false;
    submit.disabled = false;
    submit.textContent = 'Send my RSVP';
    startedAt = Date.now() - 5000;
  });
})();
