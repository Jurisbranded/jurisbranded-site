/* Five-week content plan. Same engine as the old Strategic Edge Brief (juris-schedule.php): the outline is instant,
   a fourth topic and the titles are written with AI and filled in as they arrive. */
(() => {
  const $ = id => document.getElementById(id), f = $('cp-form'); if (!f) return;
  let run = 0;
  try { const r = JSON.parse(localStorage.getItem('jb-ethos') || 'null'); if (r && r.key) { $('cp-voice').value = r.key; $('cp-vnote').textContent = 'Filled in from your ethos assessment.'; } } catch {}
  const E = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const call = async (action, voice, data) => {
    const b = new FormData(); b.set('action', action); b.set('archetype', voice);
    Object.entries(data).forEach(([k, v]) => [].concat(v).forEach(x => b.append(k, x)));
    const r = await fetch('/juris-schedule.php', { method: 'POST', body: b }), j = await r.json();
    if (!r.ok || !j.success) throw new Error('plan'); return j;
  };
  const kind = t => t.replace('Video (Blog-based)', 'Article video').replace('Blog Post', 'Article').replace('Video Short', 'Short video').replace(/FAQ Meme #\d/, 'FAQ graphic');
  const place = p => p.replace('Twitter', 'X').replace('Website Resources', 'Your website').replace(/^Website$/, 'Your website');

  function calendar(topics) {
    const mon = new Date(); mon.setDate(mon.getDate() + ((8 - mon.getDay()) % 7 || 7));
    const t = $('cp-cal'); t.replaceChildren();
    const head = t.createTHead().insertRow(); ['Week of', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].forEach(d => { const h = E('th', '', d); h.scope = 'col'; head.append(h); });
    const body = t.createTBody();
    for (let w = 0; w < 5; w++) {
      const row = body.insertRow(), d = new Date(mon); d.setDate(d.getDate() + w * 7);
      const h = E('th', '', d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })); h.scope = 'row'; row.append(h);
      for (let i = 0; i < 5; i++) { const c = row.insertCell(); topics.forEach((x, n) => { const p = x.pieces[(w - n) * 5 + i]; if (w >= n && w < n + 2 && p) c.append(E('span', '', 'Topic ' + (n + 1) + ': ' + p.kind)); }); }
    }
  }

  f.addEventListener('submit', async e => {
    e.preventDefault(); const mine = ++run, btn = f.querySelector('button[type=submit]'), voice = $('cp-voice').value;
    const problems = [...f.querySelectorAll('input[name=p]')].map(i => i.value.trim());
    if (problems.some(p => !p)) { $('cp-err').textContent = 'Please name three problems.'; return; }
    $('cp-err').textContent = ''; btn.disabled = true; btn.textContent = 'Building your plan…';
    try {
      const data = await call('get_scaffold', voice, { 'problems[]': problems });
      const topics = data.schedule.slice(0, 4).map(s => ({ problem: s.problem, pieces: [...s.weeks[1], ...s.weeks[2]].map(p => ({ day: p.day, kind: kind(p.type), places: p.platforms.map(place) })) }));
      const pieces = topics.reduce((n, t) => n + t.pieces.length, 0), spots = topics.reduce((n, t) => n + t.pieces.reduce((m, p) => m + p.places.length, 0), 0);
      $('cp-lead').textContent = pieces + ' pieces, published in ' + spots + ' places, all answering what your clients are asking.';
      $('cp-topics').replaceChildren(); calendar(topics);
      topics.forEach((t, n) => {
        const box = E('div', 'cp-topic'); t.h = E('h3', '', 'Topic ' + (n + 1) + ': ' + (n === 3 ? 'one you didn’t mention' : t.problem));
        const g = E('div', 'cp-days'); t.b = t.pieces.map((p, i) => { const c = E('div', 'cp-day cp-wait'), b = E('b', '', 'Writing the title…'); c.append(E('small', '', 'Week ' + (n + 1 + Math.floor(i / 5)) + ', ' + p.day + ' · ' + p.kind), b, E('i', '', p.places.join(', '))); g.append(c); return b; });
        box.append(t.h, g); $('cp-topics').append(box);
      });
      $('cp-send').value = problems.join(' | '); $('cp-sendv').value = $('cp-voice').selectedOptions[0].text;
      f.hidden = true; $('cp-out').hidden = false; $('cp-out').scrollIntoView({ block: 'start' }); $('cp-h').focus({ preventScroll: true });
      $('cp-status').textContent = 'Writing your titles. This takes about ten seconds.';
      const fourth = call('get_fourth_topic', voice, { 'problems[]': problems }).then(j => j.fourth_topic).catch(() => 'What clients ask next');
      let missed = 0;
      await Promise.all(topics.map(async (t, n) => {
        if (n === 3) { t.problem = await fourth; if (mine === run) t.h.textContent = 'Topic 4, one you didn’t mention: ' + t.problem; }
        let titles = []; try { titles = (await call('generate_topic_titles', voice, { problem: t.problem })).titles || []; } catch {}
        if (mine !== run) return;
        t.b.forEach((b, i) => { b.textContent = titles[i] || t.problem; if (!titles[i]) missed++; b.parentElement.classList.remove('cp-wait'); });
      }));
      if (mine === run) $('cp-status').textContent = missed ? 'Some titles could not be written just now, so the topic is shown instead.' : 'Your plan is ready. Titles are drafts, written with AI. Everything a JurisBranded client publishes is reviewed before it goes out.';
    } catch { $('cp-err').textContent = 'The plan could not be built just now. Please try again in a minute.'; }
    finally { btn.disabled = false; btn.textContent = 'Build our plan'; }
  });
  $('cp-print').onclick = () => print();
  $('cp-again').onclick = () => { run++; $('cp-out').hidden = true; f.hidden = false; $('p1').focus(); };
})();
