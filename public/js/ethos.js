/* Ethos assessment (Chrysalis part 1). Same scoring as the live intake (juris-voice.php):
   plurality of answer keys, up to three tie-breaker rounds offering only the tied (or, on round one,
   the close) profiles, trait shape scaled 20..90. Internal keys are saved, never shown. */
(() => {
  const el = document.getElementById('eth-data'); if (!el) return;
  const { QUESTIONS, TIEBREAKERS, PROFILES, TRAITS } = JSON.parse(el.textContent);
  const $ = id => document.getElementById(id);
  const KEY = 'jb-ethos';
  let answers = [], q = 0, tie = 0;

  const shuffle = a => { const s = a.slice(); for (let i = s.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [s[i], s[j]] = [s[j], s[i]]; } return s; };

  function standings(list) {
    const c = {}; list.forEach(k => { c[k] = (c[k] || 0) + 1; });
    const keys = Object.keys(c).sort((a, b) => c[b] - c[a]);
    const top = c[keys[0]], second = keys.length > 1 ? c[keys[1]] : 0;
    return { leaders: keys.filter(k => c[k] === top), close: keys.filter(k => c[k] >= top - 1), margin: top - second };
  }
  function winner(list) {
    const st = standings(list);
    if (st.leaders.length === 1) return st.leaders[0];
    for (let i = list.length - 1; i >= 0; i--) if (st.leaders.includes(list[i])) return list[i];
    return st.leaders[0];
  }
  function traitScores(list) {
    const raw = {}; Object.keys(TRAITS).forEach(t => { raw[t] = 0; });
    list.forEach(a => { const p = PROFILES[a]; if (p) Object.entries(p.traits).forEach(([t, w]) => { raw[t] += w; }); });
    const v = Object.values(raw), hi = Math.max(...v), lo = Math.min(...v), out = {};
    Object.keys(raw).forEach(t => { out[t] = hi > lo ? Math.round(20 + (raw[t] - lo) / (hi - lo) * 70) : 50; });
    return out;
  }

  function options(items, onPick) {
    const box = $('eth-opts'); box.innerHTML = '';
    items.forEach(it => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'eth-opt'; b.textContent = it.text;
      b.onclick = () => { box.querySelectorAll('button').forEach(x => { x.disabled = true; }); b.classList.add('picked'); setTimeout(() => onPick(it.val), 180); };
      box.appendChild(b);
    });
  }
  function focusQ() { const h = $('eth-q'); if (q > 0 || tie > 0) h.focus({ preventScroll: true }); }

  function ask() {
    const Q = QUESTIONS[q];
    $('eth-label').textContent = 'Your firm’s voice';
    $('eth-count').style.visibility = '';
    $('eth-n').textContent = q + 1;
    $('eth-bar').style.width = Math.round(q / QUESTIONS.length * 100) + '%';
    $('eth-hint').textContent = 'Pick the answer that sounds most like your firm on its best day.';
    $('eth-q').textContent = Q.text;
    options(shuffle(Q.options).map(o => ({ text: o[0], val: o[1] })), v => { answers.push(v); q++; q < QUESTIONS.length ? ask() : tieBreak(); });
    focusQ();
  }

  function tieBreak() {
    const st = standings(answers);
    const needed = st.leaders.length > 1 || (tie === 0 && st.margin <= 1 && st.close.length > 1);
    if (!needed || tie >= TIEBREAKERS.length) return finish();
    const pool = st.leaders.length > 1 ? st.leaders : st.close, tb = TIEBREAKERS[tie++];
    $('eth-label').textContent = 'One more, to be sure';
    $('eth-count').style.visibility = 'hidden';
    $('eth-bar').style.width = '100%';
    $('eth-hint').textContent = 'Your answers were close between these. Pick the one that fits best.';
    $('eth-q').textContent = tb.q;
    options(shuffle(pool).map(k => ({ text: tb.o[k], val: k })), v => { answers.push(v); tieBreak(); });
    focusQ();
  }

  function finish() {
    const key = winner(answers);
    const res = { key, name: PROFILES[key].name, answers: answers.slice(), tiebreaks: tie, traits: traitScores(answers), at: new Date().toISOString() };
    try { localStorage.setItem(KEY, JSON.stringify(res)); } catch {}
    show(res, true);
  }

  function show(res, scroll) {
    const p = PROFILES[res.key]; if (!p) return;
    $('eth-quiz').hidden = true; $('eth-result').hidden = false;
    $('r-name').textContent = p.name; $('r-voice').textContent = p.voice; $('r-lead').textContent = p.lead;
    $('r-how').innerHTML = ''; p.how.forEach(h => { const li = document.createElement('li'); li.textContent = h; $('r-how').appendChild(li); });
    const tops = Object.keys(p.traits).filter(t => p.traits[t] === Math.max(...Object.values(p.traits)));
    $('r-traits').innerHTML = '';
    Object.entries(TRAITS).forEach(([t, label]) => {
      const row = document.createElement('div'); row.className = 'eth-tr' + (tops.includes(t) ? ' top' : '');
      row.innerHTML = '<span></span><b><i></i></b>'; row.firstChild.textContent = label;
      row.setAttribute('aria-label', label + ': ' + res.traits[t] + ' out of 100');
      $('r-traits').appendChild(row);
      requestAnimationFrame(() => requestAnimationFrame(() => { row.querySelector('i').style.width = res.traits[t] + '%'; }));
    });
    $('r-pdf').href = '/chrysalis/profiles/the-' + p.slug + '.pdf';
    const f = $('eth-form');
    f.ethos_profile.value = p.name; f.ethos_key.value = res.key; f.ethos_answers.value = res.answers.join(',');
    f.ethos_traits.value = Object.entries(res.traits).map(([t, v]) => t + ':' + v).join(','); f.ethos_tiebreaks.value = String(res.tiebreaks || 0);
    const url = location.origin + location.pathname + (campaign.campaign ? '?c=' + encodeURIComponent(campaign.campaign) : '');
    $('r-share').href = 'mailto:?subject=' + encodeURIComponent('Which voice is our firm?') + '&body=' + encodeURIComponent('I took this seven-question ethos assessment and got ' + p.name + '. Take it and see if you get the same: ' + url);
    if (scroll) { $('eth').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); $('r-name').focus({ preventScroll: true }); }
  }

  // Campaign attribution: ?c= or utm_* on arrival, kept for the visit.
  const qs = new URLSearchParams(location.search), campaign = {};
  let saved = {}; try { saved = JSON.parse(sessionStorage.getItem('jb-campaign') || '{}'); } catch {}
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(k => { campaign[k] = qs.get(k) || saved[k] || ''; });
  campaign.campaign = qs.get('c') || saved.campaign || campaign.utm_campaign || '';
  try { sessionStorage.setItem('jb-campaign', JSON.stringify(campaign)); } catch {}
  const form = $('eth-form');
  Object.entries(campaign).forEach(([k, v]) => { if (form[k]) form[k].value = v; });
  form.ts.value = String(Date.now());

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const status = form.querySelector('[data-form-status]'); status.textContent = 'Sending…';
    try {
      const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) {
        status.textContent = 'Saved. Your profile is on its way, and you never have to take this again.';
        form.querySelector('button[type=submit]').disabled = true;
        try { const s = JSON.parse(localStorage.getItem(KEY) || '{}'); s.saved = true; localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
      } else status.textContent = j.error || 'That did not go through. Please try again in a minute.';
    } catch { status.textContent = 'That did not go through. Please try again in a minute.'; }
  });

  $('r-retake').addEventListener('click', () => {
    answers = []; q = 0; tie = 0;
    try { localStorage.removeItem(KEY); } catch {}
    $('eth-result').hidden = true; $('eth-quiz').hidden = false; ask(); $('eth-q').focus();
  });

  // A returning visitor sees the result they already have.
  let prev = null; try { prev = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch {}
  if (prev && PROFILES[prev.key]) show(prev, false); else ask();
})();
