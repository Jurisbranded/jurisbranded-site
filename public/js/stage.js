/* JurisBranded: ask boxes, scroll reveal and forms. */
/* Enter sends an ask box; the drawer script in Stage.astro carries the words into the contact form. */
document.querySelectorAll('.askForm textarea').forEach(t => t.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); t.form.requestSubmit(); }
}));

/* Reveal sections on scroll */
(() => {
  const els = document.querySelectorAll('.rv');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('on')); return; }
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('on'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -10% 0px' });
  els.forEach(e => io.observe(e));
})();


/* Forms: post to /api/contact with a Cloudflare Turnstile token. Turnstile loads only when someone starts on a form. */
(() => {
  const sitekey = document.currentScript.dataset.sitekey;
  let lib = null;
  const load = () => lib ||= new Promise((ok, no) => {
    const s = document.createElement('script'); s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.onload = () => ok(window.turnstile); s.onerror = () => { lib = null; no(new Error('turnstile')); }; document.head.appendChild(s);
  });
  const state = new WeakMap();
  const widget = async f => {
    const t = await load(); let w = state.get(f);
    if (!w) {
      const box = document.createElement('div'); box.className = 'full ts-box'; f.querySelector('[data-form-status]').before(box);
      w = { token: '', wait: [] }; state.set(f, w);
      const done = v => { w.token = v; w.wait.splice(0).forEach(fn => fn(v)); };
      w.id = t.render(box, { sitekey, appearance: 'interaction-only', callback: done, 'expired-callback': () => { w.token = ''; }, 'error-callback': () => { done(''); return true; } });
    }
    return w;
  };
  const token = async f => {
    const w = await widget(f); if (w.token) return w.token;
    return new Promise(ok => { w.wait.push(ok); setTimeout(() => ok(w.token), 20000); });
  };
  /* Sends a form and answers { ok, error }. Also used by ethos.js. */
  window.jbSend = async f => {
    try {
      const body = new FormData(f); body.set('page', location.href);
      if (sitekey) body.set('cf-turnstile-response', await token(f));
      const r = await fetch(f.action, { method: 'POST', body, headers: { Accept: 'application/json' } });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) return { ok: true };
      return { ok: false, error: j.error || 'That did not go through. Please try again in a minute.' };
    } catch { return { ok: false, error: 'That did not go through. Please try again in a minute.' }; }
    finally { const w = state.get(f); if (w && window.turnstile) { w.token = ''; window.turnstile.reset(w.id); } }
  };
  document.querySelectorAll('form[action="/api/contact"]').forEach(f => {
    const ts = f.querySelector('input[name="ts"]'); if (ts) ts.value = String(Date.now());
    f.addEventListener('focusin', () => { if (sitekey) widget(f).catch(() => {}); }, { once: true });
  });
  document.querySelectorAll('[data-form]').forEach(f => {
    const status = f.querySelector('[data-form-status]'), btn = f.querySelector('button[type="submit"]');
    f.addEventListener('submit', async e => {
      e.preventDefault(); status.textContent = 'Sending…'; btn.disabled = true;
      const r = await window.jbSend(f); btn.disabled = false;
      if (r.ok) { f.reset(); f.dispatchEvent(new CustomEvent('jb:sent', { bubbles: true })); status.textContent = f.elements.form.value === 'newsletter' ? 'You are on the list.' : 'Got it. Jeff will be in touch personally.'; }
      else status.textContent = r.error;
    });
  });
})();

/* Ethos result taken on /tools/ethos-assessment/ rides along with every other form,
   so the firm never repeats the assessment after it gets in touch. */
(() => {
  let r = null; try { r = JSON.parse(localStorage.getItem('jb-ethos') || 'null'); } catch {}
  if (!r || !r.key) return;
  const add = (f, n, v) => { if (f.querySelector(`input[name="${n}"]`)) return; const i = document.createElement('input'); i.type = 'hidden'; i.name = n; i.value = v; f.appendChild(i); };
  document.querySelectorAll('[data-form]').forEach(f => {
    add(f, 'ethos_profile', r.name || ''); add(f, 'ethos_key', r.key); add(f, 'ethos_answers', (r.answers || []).join(','));
    add(f, 'ethos_traits', Object.entries(r.traits || {}).map(([t, v]) => t + ':' + v).join(','));
  });
})();
