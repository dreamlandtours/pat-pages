/* The reveal: what the person who receives a Dreamland gift opens.
   Reads the gift from the link (after the #), shows the sealed card if it is too early,
   then lets them brush the sand off the photo of the place, read the note, walk through the day and see the gift code. */
(function () {
  var DG = window.DG, $ = function (id) { return document.getElementById(id); };
  var o = DG.fromHash();
  var isPreview = DG.flag('p');
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!o) { $('lost').hidden = false; document.body.classList.remove('locked'); return; }
  var g = DG.gifts[o.t];
  var to = (o.to || '').trim(), fr = (o.fr || '').trim();
  var sample = !o.c || o.s === 1;

  document.title = (to ? to + ', you' : 'You') + ' have a gift from Dreamland Safari Tours';

  if (isPreview) {
    var pb = $('previewbar'); pb.hidden = false;
    pb.textContent = 'Preview: this is what ' + (to || 'they') + ' will see.';
  }

  /* ---------- sealed until a date ---------- */
  function openAt() {
    if (!o.d) return null;
    var p = String(o.d).split('-');
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]), 0, 0, 0);
  }
  var when = openAt();
  if (when && when.getTime() > Date.now() && !isPreview) {
    $('sealed').hidden = false; document.body.classList.remove('locked');
    $('sealFor').textContent = to ? 'For ' + to : 'For you';
    $('sealTitle').textContent = (fr || 'Someone') + ' sent you a gift.';
    $('sealDate').textContent = 'It opens ' + DG.fmtDate(o.d) + '.';
    var tick = function () {
      var ms = when.getTime() - Date.now();
      if (ms <= 0) { location.reload(); return; }
      var s = Math.floor(ms / 1000);
      $('cdD').textContent = Math.floor(s / 86400);
      $('cdH').textContent = Math.floor(s % 86400 / 3600);
      $('cdM').textContent = Math.floor(s % 3600 / 60);
      $('cdS').textContent = s % 60;
    };
    tick(); setInterval(tick, 1000);
    return;
  }

  /* ---------- fill in the page ---------- */
  $('gift').hidden = false; $('foot').hidden = false;
  var hero = $('heroImg');
  /* phones hold the photo upright: use the upright photo of the place where there is one */
  var upright = window.innerWidth / window.innerHeight < 0.8;
  var useTall = upright && g.heroTall;
  hero.src = '../img/' + (useTall ? g.heroTall : g.hero) + '.jpg';
  hero.alt = (useTall ? g.heroTallAlt : g.heroAlt) || g.name;
  hero.style.objectPosition = (useTall ? g.heroTallPos : (upright && g.heroPosPhone) || g.heroPos) || '50% 50%';

  $('tagFor').textContent = to ? 'A gift for ' + to : 'A gift for you';
  $('tagLine').textContent = (fr || 'Someone') + ' is sending you somewhere.';

  $('placeEyebrow').textContent = fr ? fr + ' is sending you to' : 'You are going to';
  $('placeName').textContent = g.name;
  $('placeWhere').textContent = g.where;
  var fw = DG.forWhom(o);
  $('placeGave').textContent = g.gave ? g.gave.replace('{for}', fw ? ', ' + fw : '') : '';
  $('placeGo').textContent = g.go || 'See your day';

  if ((o.m || '').trim()) {
    $('note').hidden = false;
    $('noteFrom').textContent = fr ? 'A note from ' + fr : 'A note for you';
    $('noteText').textContent = o.m.trim();
  }

  $('storyTitle').textContent = g.storyTitle;
  $('storyLede').textContent = g.storyLede || '';
  $('beats').innerHTML = (g.story || []).map(function (b) {
    var fig = b.img ? '<figure' + (b.tall ? ' class="tall"' : '') + '><img loading="lazy" src="../img/' + b.img + '-720.jpg" srcset="../img/' + b.img + '-720.jpg 720w, ../img/' + b.img + '.jpg 1400w" sizes="(max-width:760px) 88vw, 480px" alt="' + DG.esc(b.alt) + '"></figure>' : '';
    return '<article class="beat' + (b.img ? '' : ' noimg') + '">' + fig +
      '<div><p class="when">' + DG.esc(b.k) + '</p><h3>' + DG.esc(b.h) + '</h3><p>' + DG.esc(b.p) + '</p></div></article>';
  }).join('');

  $('yoursTitle').textContent = fr ? 'Your gift from ' + fr : 'Your Dreamland gift';
  $('passName').textContent = o.t === 'any' ? 'A day in Dreamland' : (g.passName || g.name) + (fw ? ' ' + fw : '');
  $('passWho').textContent = (to ? 'For ' + to : '') + (to && fr ? ' · ' : '') + (fr ? 'From ' + fr : '');
  $('passCode').textContent = sample ? 'SAMPLE' : o.c;
  $('passWorth').textContent = o.a ? DG.money(o.a) : (sample ? DG.money(o.t === 'any' ? 250 : DG.amountFor(o.t, o.n || 2, true)) : '');
  $('passUntil').textContent = o.i ? DG.validUntil(o.i) : '36 months';
  $('passSample').hidden = !sample;

  var worth = $('passWorth').textContent;
  var lock = o.t === 'any' ? '' : DG.lockName(g) + (fw ? ' ' + fw : '');
  var how = (g.how || []).slice();
  if (lock) {
    $('passLock').hidden = false;
    $('passLock').textContent = 'Covers ' + lock + (o.i ? ' until ' + DG.validUntil(o.i) : ' for 36 months') + ', even if our prices go up.';
    how.splice(2, 0, 'Has our price gone up since your gift was bought? Call us at ' + DG.phone + ' to book, and your gift still covers ' + lock + '.');
  }
  $('how').innerHTML = how.map(function (s) { return '<li>' + s + '</li>'; }).join('');
  var book = $('bookBtn');
  book.href = g.url || DG.allTours;
  book.textContent = g.bookLabel || 'Pick your date';
  var card = 'Your gift is a Dreamland Safari Tours gift card' + (worth ? ' worth ' + worth : '') + '. ';
  $('fine').textContent = lock
    ? card + (o.i ? 'Until ' + DG.validUntil(o.i) : 'For 36 months from the day it is bought') + ' it covers ' + lock +
      (o.f ? ', sales tax and fees included' : '') + ', even if our prices go up.' + (o.f ? '' : ' Sales tax and fees are paid when you book.') +
      ' You can also put the ' + (worth || 'amount') + ' toward any other Dreamland tour or package.'
    : card + 'It is good ' + (o.i ? 'until ' + DG.validUntil(o.i) : 'for 36 months from the day it is bought') + ' on any Dreamland tour or package.';
  $('elseText').textContent = g.elseText || ('Your gift is good for any Dreamland tour. If ' + g.name + ' isn’t the day you want, put it toward a different one.');
  if (o.t === 'any') $('else').hidden = true;

  var thanks = $('thanksBtn');
  if (fr) {
    thanks.textContent = 'Say thanks to ' + fr;
    thanks.addEventListener('click', function () {
      var text = fr + ', I just opened my Dreamland gift' + (o.t === 'any' ? '' : ': ' + g.name) + '. Thank you!';
      if (navigator.share) navigator.share({ text: text }).catch(function () {});
      else copy(text, 'Thank-you note copied. Paste it into a message to ' + fr + '.');
    });
  } else thanks.hidden = true;

  $('passCode').addEventListener('click', function () {
    if (sample) return toast('This is a sample gift, so there is no code to copy.');
    copy(o.c, 'Gift code copied.');
  });

  function toast(msg) {
    var t = $('toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove('on'); }, 2600);
  }
  function copy(text, msg) {
    var done = function () { toast(msg); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, done);
    else { var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); done(); }
  }

  /* ---------- the sand ---------- */
  var stage = $('stage'), sand = $('sand'), grains = $('grains');
  var sctx = sand.getContext('2d'), gctx = grains.getContext('2d');
  var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  var sandImg = new Image(), sandReady = false, started = false, finished = false;
  var GX = 26, GY = 40, cells = new Uint8Array(GX * GY), cleared = 0;
  var parts = [], raf = 0, last = null;
  var SANDS = ['#b9643a', '#c97a4c', '#d99b6c', '#a2512c', '#e2b488', '#8f4526'];

  function size() {
    var r = stage.getBoundingClientRect();
    W = Math.round(r.width); H = Math.round(r.height);
    [sand, grains].forEach(function (c) { c.width = W * dpr; c.height = H * dpr; });
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0); gctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!finished) paintSand();
  }
  function paintSand() {
    sctx.globalCompositeOperation = 'source-over';
    if (sandReady) {
      var iw = sandImg.naturalWidth, ih = sandImg.naturalHeight, s = Math.max(W / iw, H / ih);
      sctx.drawImage(sandImg, (W - iw * s) / 2, (H - ih * s) / 2, iw * s, ih * s);
    } else { sctx.fillStyle = '#c6884f'; sctx.fillRect(0, 0, W, H); }
    cells.fill(0); cleared = 0;
  }
  sandImg.onload = function () { sandReady = true; if (!started) paintSand(); };
  sandImg.src = '../img/sand-cover.jpg';

  function brushAt(x, y) {
    var r = Math.max(38, Math.min(W, H) * 0.11);
    var grad = sctx.createRadialGradient(x, y, r * 0.25, x, y, r);
    grad.addColorStop(0, 'rgba(0,0,0,1)'); grad.addColorStop(1, 'rgba(0,0,0,0)');
    sctx.globalCompositeOperation = 'destination-out';
    sctx.fillStyle = grad; sctx.beginPath(); sctx.arc(x, y, r, 0, Math.PI * 2); sctx.fill();
    var cw = W / GX, ch = H / GY, rr = r * 0.72;
    var x0 = Math.max(0, Math.floor((x - rr) / cw)), x1 = Math.min(GX - 1, Math.floor((x + rr) / cw));
    var y0 = Math.max(0, Math.floor((y - rr) / ch)), y1 = Math.min(GY - 1, Math.floor((y + rr) / ch));
    for (var cy = y0; cy <= y1; cy++) for (var cx = x0; cx <= x1; cx++) {
      var dx = (cx + 0.5) * cw - x, dy = (cy + 0.5) * ch - y;
      if (dx * dx + dy * dy <= rr * rr && !cells[cy * GX + cx]) { cells[cy * GX + cx] = 1; cleared++; }
    }
  }
  function spray(x, y, vx, vy, n) {
    if (reduced) return;
    for (var i = 0; i < n; i++) {
      if (parts.length > 420) break;
      var a = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * 2.6;
      parts.push({ x: x + (Math.random() - 0.5) * 50, y: y + (Math.random() - 0.5) * 50, vx: Math.cos(a) * sp + vx * 0.12, vy: Math.sin(a) * sp + vy * 0.12 - 1.2, r: 0.8 + Math.random() * 2.4, life: 1, d: 0.012 + Math.random() * 0.02, c: SANDS[(Math.random() * SANDS.length) | 0] });
    }
    if (!raf) raf = requestAnimationFrame(step);
  }
  function step() {
    gctx.clearRect(0, 0, W, H);
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i];
      p.x += p.vx; p.y += p.vy; p.vy += 0.09; p.vx *= 0.99; p.life -= p.d;
      if (p.life <= 0 || p.y > H + 10) { parts.splice(i, 1); continue; }
      gctx.globalAlpha = Math.min(1, p.life * 1.4); gctx.fillStyle = p.c;
      gctx.beginPath(); gctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); gctx.fill();
    }
    gctx.globalAlpha = 1;
    raf = parts.length ? requestAnimationFrame(step) : 0;
  }
  function pos(e) { var r = sand.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  function begin() {
    if (started) return; started = true;
    $('tag').classList.add('away'); $('hint').classList.add('away');
  }
  function stroke(a, b) {
    var dx = b.x - a.x, dy = b.y - a.y, dist = Math.sqrt(dx * dx + dy * dy), n = Math.max(1, Math.ceil(dist / 14));
    for (var i = 1; i <= n; i++) brushAt(a.x + dx * i / n, a.y + dy * i / n);
    spray(b.x, b.y, dx, dy, Math.min(9, 2 + Math.round(dist / 12)));
    if (navigator.vibrate && dist > 26) { try { navigator.vibrate(4); } catch (e) {} }
    if (cleared / cells.length > 0.5) finish();
  }
  sand.addEventListener('pointerdown', function (e) {
    if (finished) return; e.preventDefault(); begin();
    try { sand.setPointerCapture(e.pointerId); } catch (x) {}
    last = pos(e); stroke(last, last); sand.style.cursor = 'grabbing';
  });
  sand.addEventListener('pointermove', function (e) {
    if (finished || !last) return; e.preventDefault();
    var p = pos(e); stroke(last, p); last = p;
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (t) {
    sand.addEventListener(t, function () { last = null; sand.style.cursor = 'grab'; });
  });
  $('skip').addEventListener('click', function () { begin(); finish(); });

  function finish() {
    if (finished) return; finished = true; last = null;
    /* the wind takes what is left */
    if (!reduced) {
      var cw = W / GX, ch = H / GY;
      for (var i = 0; i < cells.length; i++) if (!cells[i] && Math.random() < 0.34) {
        parts.push({ x: (i % GX + Math.random()) * cw, y: (Math.floor(i / GX) + Math.random()) * ch, vx: 3 + Math.random() * 7, vy: -2.5 + Math.random() * 3, r: 0.8 + Math.random() * 2.6, life: 1, d: 0.008 + Math.random() * 0.014, c: SANDS[(Math.random() * SANDS.length) | 0] });
      }
      if (!raf) raf = requestAnimationFrame(step);
    }
    sand.classList.add('gone'); stage.classList.add('done');
    setTimeout(function () {
      var pl = $('place'); pl.hidden = false;
      requestAnimationFrame(function () { requestAnimationFrame(function () {
        pl.classList.add('on');
        /* the photo pulls back so the whole place shows above the name */
        hero.style.height = Math.max(120, stage.getBoundingClientRect().height - pl.offsetHeight + 4) + 'px';
      }); });
      document.body.classList.remove('locked');
    }, reduced ? 0 : 900);
  }

  window.addEventListener('resize', function () { if (!started) size(); else { var r = stage.getBoundingClientRect(); W = Math.round(r.width); H = Math.round(r.height); } });
  size();

  $('placeGo').addEventListener('click', function (e) {
    e.preventDefault();
    var target = $('note').hidden ? $('story') : $('note');
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  });

  /* ---------- the trail fills in as you walk down the day ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.18 }) : null;
  Array.prototype.forEach.call(document.querySelectorAll('.beat'), function (b) { if (io) io.observe(b); else b.classList.add('in'); });
  var trail = $('trail'), fill = $('trailFill');
  function walk() {
    var r = trail.getBoundingClientRect(), vh = window.innerHeight;
    var done = Math.max(0, Math.min(r.height - 20, vh * 0.62 - r.top));
    fill.style.height = done + 'px';
  }
  window.addEventListener('scroll', walk, { passive: true }); window.addEventListener('resize', walk); walk();
})();
