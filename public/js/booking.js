/* Booking tool: meeting, day and time, details. Talks to /api/booking. */
(() => {
  const box = document.getElementById('bk'); if (!box) return;
  const PUBLIC = [1, 2];   // intro and discovery calls; the paid and client sessions stay on book.jurisbranded.com
  const S = { month: null, cache: {} };
  const E = (tag, props, ...kids) => { const e = document.createElement(tag); Object.entries(props || {}).forEach(([k, v]) => k in e ? e[k] = v : e.setAttribute(k, v)); e.append(...kids.filter(k => k != null)); return e; };
  const two = n => String(n).padStart(2, '0'), iso = d => d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate());
  const ym = d => iso(d).slice(0, 7), first = d => new Date(d.getFullYear(), d.getMonth(), 1), add = (d, n) => new Date(d.getFullYear(), d.getMonth() + n, 1);
  const long = d => new Date(d + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const t12 = t => { const [h, m] = t.split(':').map(Number); return (h % 12 || 12) + ':' + two(m) + (h < 12 ? ' AM' : ' PM'); };
  const dur = m => m < 60 ? m + ' minutes' : m === 60 ? 'One hour' : m / 60 + ' hours';
  const api = async (q, body) => { try { const r = await fetch('/api/booking?op=' + q, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : undefined); return { ok: r.ok, status: r.status, body: await r.json().catch(() => ({})) }; } catch { return { ok: false, body: {} }; } };
  const show = (title, ...kids) => { const h = E('h2', { tabIndex: -1, textContent: title }); box.replaceChildren(h, ...kids.filter(Boolean)); if (S.moved) h.focus({ preventScroll: true }); S.moved = true; };
  const down = () => show('The calendar isn’t answering right now.', E('p', { className: 'lead' }, 'Please try again in a few minutes, or ', E('a', { href: '/talk/', textContent: 'send a note' }), ' and Jeff will find a time with you.'));
  const back = (text, fn) => E('button', { type: 'button', className: 'pill ghost small', textContent: text, onclick: fn });

  async function start() {
    const r = await api('types'); S.types = (r.body.types || []).filter(t => PUBLIC.includes(t.id));
    if (!S.types.length) return down();
    S.moved = false;
    const want = S.types.find(t => String(t.id) === new URLSearchParams(location.search).get('type'));
    want ? pick(want) : types();
  }
  function types() {
    show('What kind of call?', E('div', { className: 'bk-opts' }, ...S.types.map(t => E('button', { type: 'button', className: 'bk-opt', onclick: () => pick(t) }, E('b', { textContent: t.name }), E('span', { textContent: dur(t.minutes) + '. ' + t.advice })))));
  }
  function pick(t) { S.type = t; S.cache = {}; S.month = first(new Date()); S.skipped = false; month(); }
  async function month(msg) {
    const key = ym(S.month), now = new Date();
    if (!S.cache[key]) {
      show(S.type.name, E('p', { className: 'tool-note', textContent: 'Loading open times…' }));
      const r = await api('slots&type=' + S.type.id + '&from=' + iso(key === ym(now) ? now : S.month));
      if (!r.ok) return down();
      S.cache[key] = Object.fromEntries((r.body.days || []).filter(d => d.date.startsWith(key)).map(d => [d.date, d.times]));
    }
    const m = S.cache[key], days = Object.keys(m).sort(), last = add(first(now), 2);
    if (!days.length && !S.skipped && S.month < last) { S.skipped = true; S.month = add(S.month, 1); return month(msg); }
    S.date = m[S.date] ? S.date : days[0] || null;
    const move = n => () => { S.month = add(S.month, n); S.skipped = true; month(); };
    const cal = E('div', { className: 'bk-cal' }, ...['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(w => E('span', { textContent: w })));
    for (let i = 0; i < S.month.getDay(); i++) cal.append(E('i'));
    for (let d = 1, n = new Date(S.month.getFullYear(), S.month.getMonth() + 1, 0).getDate(); d <= n; d++) {
      const day = key + '-' + two(d), open = Boolean(m[day]);
      const b = E('button', { type: 'button', className: 'bk-day' + (open ? ' open' : ''), disabled: !open, textContent: d, onclick: () => { S.date = day; month(); } });
      b.setAttribute('aria-label', long(day) + (open ? ', open' : ', not available')); b.setAttribute('aria-pressed', String(day === S.date)); cal.append(b);
    }
    show(S.type.name + ', ' + dur(S.type.minutes).toLowerCase(), msg && E('p', { className: 'tool-err', role: 'alert', textContent: msg }),
      E('div', { className: 'bk-split' },
        E('div', {}, E('div', { className: 'bk-month' }, E('button', { type: 'button', textContent: '‹', ariaLabel: 'Previous month', disabled: S.month <= first(now), onclick: move(-1) }), E('strong', { textContent: S.month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) }), E('button', { type: 'button', textContent: '›', ariaLabel: 'Next month', disabled: S.month >= last, onclick: move(1) })), cal),
        E('div', {}, E('h3', { textContent: S.date ? long(S.date) : 'No open times this month' }), S.date && E('div', { className: 'bk-times' }, ...m[S.date].map(t => E('button', { type: 'button', className: 'bk-time', textContent: t12(t), onclick: () => { S.time = t; details(); } }))), E('p', { className: 'tool-note', textContent: 'All times are Eastern Time.' }))),
      E('div', { className: 'tool-row' }, back('Change the kind of call', types)));
  }
  function details(msg, keep) {
    const field = (id, label, props, full) => E('div', full ? { className: 'full' } : {}, E('label', { htmlFor: 'b-' + id, textContent: label }), E(id === 'notes' ? 'textarea' : 'input', { id: 'b-' + id, name: id, value: (keep || {})[id] || '', ...props }));
    const go = E('button', { type: 'submit', className: 'pill', textContent: 'Confirm booking' });
    const f = E('form', { className: 'form' }, field('name', 'Your name', { autocomplete: 'name', required: true }), field('email', 'Email', { type: 'email', autocomplete: 'email', required: true }), field('phone', 'Phone (optional)', { type: 'tel', autocomplete: 'tel' }), field('firm', 'Firm (optional)', { autocomplete: 'organization' }), field('notes', 'Anything to know beforehand? (optional)', { maxLength: 2000, rows: 4 }, true),
      E('div', { className: 'hp', ariaHidden: 'true' }, E('label', {}, 'Leave empty', E('input', { name: 'website', tabIndex: -1, autocomplete: 'off' }))), E('div', { className: 'full' }, go));
    f.addEventListener('submit', async e => {
      e.preventDefault(); const d = Object.fromEntries(new FormData(f)); if (d.sms_consent) d.notes = (d.notes + '\n[Text messages: ' + d.sms_consent + ']').trim(); go.disabled = true; go.textContent = 'Booking…';
      const r = await api('book', { type: S.type.id, date: S.date, time: S.time, site: 'jurisbranded.com', ...d });
      if (r.ok && r.body.ok) return show('You’re booked.', E('p', { className: 'lead', textContent: S.type.name + ' with Jeff on ' + long(S.date) + ' at ' + t12(S.time) + ' Eastern Time. A calendar invitation is on its way to ' + d.email + '.' }));
      if (r.status === 409) { S.cache = {}; return month(r.body.message || 'That time was just taken. Please choose another.'); }
      details(r.body.message || 'That did not go through. Please try again in a minute.', d);
    });
    show('Your details', E('p', { className: 'lead', textContent: S.type.name + ', ' + long(S.date) + ' at ' + t12(S.time) + ' Eastern Time' }), msg && E('p', { className: 'tool-err', role: 'alert', textContent: msg }), f, E('div', { className: 'tool-row' }, back('Change the time', () => month())));
  }
  start();
})();
