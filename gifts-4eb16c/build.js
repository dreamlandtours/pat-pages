/* The gift builder on the Dreamland gifts page: pick a day, size it, add names and a note, then get a link.
   Nothing here is sent to a server. The finished gift lives inside its own link. */
(function () {
  var DG = window.DG, $ = function (id) { return document.getElementById(id); };
  var st = { t: 'wp', n: 2, fees: true, any: 250, mode: 'now', code: '' };

  /* ---------- step 1: the picks ---------- */
  var picks = $('picks');
  picks.innerHTML = DG.order.map(function (id) {
    var g = DG.gifts[id];
    var price = g.price ? 'From ' + DG.money(g.price) + ' a person' : 'You choose the amount';
    return '<button type="button" class="pick" data-id="' + id + '" aria-pressed="' + (id === st.t) + '">' +
      '<img src="img/' + g.hero + '-720.jpg" alt="' + DG.esc(g.heroAlt || g.name) + '" loading="lazy" style="object-position:' + (g.heroPos || '50% 50%') + '">' +
      '<span class="t"><b>' + DG.esc(g.pickName || g.name) + '</b><span class="k">' + DG.esc(g.kind) + '</span><span class="d">' + DG.esc(g.card) + '</span><span class="p">' + price + '</span></span></button>';
  }).join('');
  picks.addEventListener('click', function (e) {
    var b = e.target.closest('.pick'); if (!b) return;
    st.t = b.getAttribute('data-id');
    Array.prototype.forEach.call(picks.children, function (c) { c.setAttribute('aria-pressed', c === b); });
    var max = DG.gifts[st.t].maxGuests || 6; if (st.n > max) st.n = max;
    draw();
  });

  /* ---------- step 2: how many people, or how much ---------- */
  $('less').addEventListener('click', function () { if (st.n > 1) { st.n--; draw(); } });
  $('more').addEventListener('click', function () { if (st.n < (DG.gifts[st.t].maxGuests || 6)) { st.n++; draw(); } });
  $('fees').addEventListener('change', function () { st.fees = this.checked; draw(); });
  var chips = $('chips');
  chips.innerHTML = DG.gifts.any.amounts.map(function (a) { return '<button type="button" class="chip" data-a="' + a + '">' + DG.money(a) + '</button>'; }).join('');
  chips.addEventListener('click', function (e) {
    var c = e.target.closest('.chip'); if (!c) return;
    st.any = Number(c.getAttribute('data-a')); $('custom').value = ''; draw();
  });
  $('custom').addEventListener('input', function () {
    var v = Math.round(Number(this.value)); if (v >= 25 && v <= 5000) { st.any = v; draw(); }
  });

  function amount() { return st.t === 'any' ? st.any : DG.amountFor(st.t, st.n, st.fees); }
  function draw() {
    var g = DG.gifts[st.t], any = st.t === 'any', a = amount();
    $('guestsWrap').hidden = any; $('amountWrap').hidden = !any;
    $('sizeTitle').textContent = any ? 'How much do you want to give?' : 'How many people is the gift for?';
    $('guests').textContent = st.n;
    Array.prototype.forEach.call(chips.children, function (c) { c.setAttribute('aria-pressed', Number(c.getAttribute('data-a')) === st.any && !$('custom').value); });
    $('amount').textContent = DG.money(a); $('payAmount').textContent = DG.money(a);
    var people = st.n === 1 ? 'one adult' : DG.numWord(st.n) + ' adults';
    $('amountNote').textContent = any
      ? 'They can put it toward any Dreamland tour or package.'
      : 'Covers ' + DG.lockName(g) + ' for ' + people + (st.fees ? ', sales tax and fees included' : '') +
        '. We honor that for ' + DG.validMonths + ' months, even if our prices go up.' + (st.fees ? '' : ' Sales tax and fees are paid when they book.');
    $('ready').hidden = true;
  }

  /* ---------- steps 3 and 4 ---------- */
  var note = $('note');
  note.addEventListener('input', function () { $('left').textContent = 280 - note.value.length; });
  function setMode(m) {
    st.mode = m;
    $('openNow').setAttribute('aria-pressed', m === 'now'); $('openDate').setAttribute('aria-pressed', m === 'date');
    $('date').hidden = m !== 'date';
    if (m === 'date' && !$('date').value) {
      var now = new Date(), y = now.getFullYear(), x = new Date(y, 11, 25);
      if (x < now) x = new Date(y + 1, 11, 25);
      $('date').value = iso(x);
    }
  }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  $('date').min = iso(new Date());
  $('openNow').addEventListener('click', function () { setMode('now'); });
  $('openDate').addEventListener('click', function () { setMode('date'); });

  /* ---------- step 5: the link ---------- */
  function gift(sample) {
    var o = { v: 1, t: st.t, to: $('to').value.trim(), fr: $('fr').value.trim(), a: amount(), i: iso(new Date()) };
    if (st.t !== 'any') { o.n = st.n; if (st.fees) o.f = 1; }
    if (note.value.trim()) o.m = note.value.trim();
    if (st.mode === 'date' && $('date').value) o.d = $('date').value;
    if (sample) o.s = 1; else o.c = $('code').value.trim().toUpperCase();
    return o;
  }
  function url(page, o, preview) {
    return new URL(page, location.href.split('#')[0]).href + '#g=' + DG.encode(o) + (preview ? '&p=1' : '');
  }
  function named() {
    var ok = !!$('to').value.trim();
    $('needNames').hidden = ok;
    if (!ok) { $('to').focus(); $('to').scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    return ok;
  }
  $('previewBtn').addEventListener('click', function () {
    if (!named()) return;
    window.open(url('open/', gift(true), true), '_blank', 'noopener');
  });
  function ready(sample) {
    if (!named()) return;
    var o = gift(sample), link = url('open/', o, false);
    $('ready').hidden = false;
    $('readyTitle').textContent = sample ? 'Your sample gift is ready' : 'Your gift is ready';
    $('readyText').textContent = sample
      ? 'This link opens the same way a paid gift does. It carries no value.'
      : 'Send ' + o.to + ' this link, or print the card. ' + (o.d ? 'It stays sealed until ' + DG.fmtDate(o.d) + '.' : 'It opens as soon as they tap it.');
    $('link').value = link;
    $('openBtn').href = url('open/', o, true);
    $('printBtn').href = url('print/', o, false);
    $('ready').scrollIntoView({ block: 'center', behavior: 'smooth' });
    $('shareBtn').onclick = function () {
      var text = (o.to || 'Hi') + ', I have a gift for you.' + (o.d ? ' It opens ' + DG.fmtDate(o.d) + '.' : '');
      if (navigator.share) navigator.share({ title: 'A gift from ' + (o.fr || 'me'), text: text, url: link }).catch(function () {});
      else copy(text + ' ' + link, 'Message and link copied. Paste them into a text or an email.');
    };
  }
  $('sampleBtn').addEventListener('click', function () { ready(true); });
  $('finishBtn').addEventListener('click', function () {
    if (!$('code').value.trim()) { toast('Paste the gift code from your email first.'); $('code').focus(); return; }
    ready(false);
  });
  $('copyBtn').addEventListener('click', function () { copy($('link').value, 'Gift link copied.'); });
  $('link').addEventListener('focus', function () { this.select(); });

  function toast(msg) {
    var t = $('toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove('on'); }, 2800);
  }
  function copy(text, msg) {
    var done = function () { toast(msg); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, done);
    else { var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); done(); }
  }

  setMode('now'); draw();
})();
