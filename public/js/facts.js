// Flip tiles: draw three at random from the pool, tap to turn.
(function () {
  var grid = document.getElementById('ftGrid');
  var poolEl = document.getElementById('ftPool');
  if (!grid || !poolEl) return;
  var pool; try { pool = JSON.parse(poolEl.textContent); } catch (e) { return; }
  var order = pool.map(function (_, i) { return i; });
  for (var i = order.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = order[i]; order[i] = order[j]; order[j] = t; }
  var cursor = 0;
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.ft'));

  function turn(card, open, focus) {
    var front = card.querySelector('.ft-front'), back = card.querySelector('.ft-back');
    card.classList.toggle('on', open);
    front.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) { back.inert = false; front.setAttribute('tabindex', '-1'); }
    else { front.removeAttribute('tabindex'); setTimeout(function () { if (!card.classList.contains('on')) back.inert = true; }, 450); }
    if (focus) (open ? back.querySelector('.ft-back-btn') : front).focus({ preventScroll: true });
  }
  function fill(card, f) {
    turn(card, false, false);
    card.querySelector('.ft-back').inert = true;
    card.querySelector('.ft-q').textContent = f.q;
    card.querySelector('.ft-bq').textContent = f.q;
    card.querySelector('.ft-a').textContent = f.a;
    card.querySelector('.ft-b').textContent = f.body;
    var a = card.querySelector('.ft-src a'); a.textContent = f.src; a.href = f.url;
    var s2 = card.querySelector('.ft-src2'), a2 = s2.querySelector('a');
    s2.hidden = !f.src2; a2.textContent = f.src2 || ''; a2.href = f.url2 || '#';
  }
  function draw() {
    cards.forEach(function (c) { fill(c, pool[order[cursor % order.length]]); cursor++; });
  }
  cards.forEach(function (c) {
    c.querySelector('.ft-front').addEventListener('click', function () { turn(c, true, true); });
    c.querySelector('.ft-back-btn').addEventListener('click', function () { turn(c, false, true); });
  });
  draw();
  var more = document.getElementById('ftMore');
  if (more) more.addEventListener('click', draw);
})();
