/* JurisBranded stage: shared ask box, chat panel, voice prototype and scroll reveal. */
/* Ask boxes: nav button focuses the hero box; any ask box opens the chat panel */
document.querySelectorAll('[data-chat]').forEach(b => b.addEventListener('click', () => {
  document.getElementById('log').innerHTML = '<p>What brings you here today? The thing that is working, the thing that is not, or where you want the firm to be in five years.</p>';
  const c = document.getElementById('chat'); c.classList.remove('voice'); c.classList.add('open'); c.querySelector('input').focus();
}));
document.querySelectorAll('.askForm').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  const a = f.querySelector('.askInput'); const txt = a.value.trim(); if (!txt) { a.focus(); return; }
  const esc = t => t.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  document.getElementById('log').innerHTML = '<p style="color:var(--ink);font-weight:500">' + esc(txt) +
    '</p><p style="margin-top:10px">That helps. Tell me a little about the firm: practice areas, roughly how many attorneys, and where most of your best work comes from today. (Prototype reply; the live chat goes here.)</p>';
  a.value = '';
  const c = document.getElementById('chat'); c.classList.remove('voice'); c.classList.add('open'); c.querySelector('input').focus();
}));
/* Voice (prototype): dictate fills the box; talk opens a voice conversation. Live site: faster-whisper on our server + the chat model. */
document.querySelectorAll('.askForm .dictate').forEach(b => b.addEventListener('click', () => {
  const t = b.form.querySelector('textarea'); const on = b.getAttribute('aria-pressed') !== 'true';
  b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? 'Stop listening' : 'Speak instead of typing');
  if (!t.dataset.ph) t.dataset.ph = t.placeholder;
  t.placeholder = on ? 'Listening… your words will appear here as you speak.' : t.dataset.ph;
  document.getElementById('voiceStatus').textContent = on ? 'Listening.' : 'Stopped listening.';
  if (!on) t.focus();
}));
/* Voice conversation panel (prototype): pick a voice, then talk. Live site: faster-whisper in, Claude, voice out. */
const VOICES = { gefion: { name: 'Gefion', init: 'G' }, jens: { name: 'Jens', init: 'J' } };
let voicePick = 'gefion';
function voicePicker() {
  const opt = k => `<label class="vopt"><input type="radio" name="voice" value="${k}" ${voicePick === k ? 'checked' : ''}>
      <span class="vface ${k}" aria-hidden="true">${VOICES[k].init}</span><span class="vname">${VOICES[k].name}</span></label>`;
  document.getElementById('log').innerHTML = `
    <form class="vpanel" id="vpanel">
      <fieldset><legend>Who would you like to talk with?</legend>
        <p class="vsub">Same answers either way. You're only choosing the voice.</p>
        <div class="vopts">${opt('gefion')}${opt('jens')}</div>
      </fieldset>
      <button type="submit" class="pill small vstart"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4"/></svg>Start talking</button>
      <p class="vai">This is AI. Every word is written out here as we go.</p>
      
    </form>`;
  document.getElementById('vpanel').addEventListener('submit', e => {
    e.preventDefault(); voicePick = new FormData(e.target).get('voice') || 'gefion'; voiceLive();
  });
  document.querySelector('#vpanel input:checked').focus();
}
function voiceLive() {
  const v = VOICES[voicePick];
  document.getElementById('log').innerHTML = `
    <div class="vlive">
      <div class="vhead"><span class="vface ${voicePick}" aria-hidden="true">${v.init}</span>
        <div><p class="vwho">You're talking with ${v.name}</p><p class="vstate"><span class="vdot" aria-hidden="true"></span>Listening…</p></div>
        <button type="button" class="textlink vchange">Change voice</button></div>
      <p class="vline">Go ahead. Tell me what you were hoping we could do for your firm.</p>
      <p class="vai">This is AI. Every word is written out here as we go. (Prototype: the live voice chat goes here.)</p>
    </div>`;
  document.getElementById('voiceStatus').textContent = 'Voice conversation with ' + v.name + '. Listening.';
  document.querySelector('.vchange').addEventListener('click', voicePicker);
  document.querySelector('.vchange').focus();
}
document.querySelectorAll('.askForm .talk').forEach(b => b.addEventListener('click', () => {
  const c = document.getElementById('chat'); c.classList.add('open','voice'); voicePicker();
}));
document.querySelectorAll('.askForm textarea').forEach(t => t.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); t.form.requestSubmit(); }
}));
function closeChat() { const c = document.getElementById('chat'); if (!c.classList.contains('open')) return;
  c.classList.remove('open', 'voice'); document.querySelector('.askInput')?.focus({ preventScroll: true }); }
document.querySelector('.chat-x').addEventListener('click', closeChat);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeChat(); });

/* Reveal sections on scroll */
(() => {
  const els = document.querySelectorAll('.rv');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('on')); return; }
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('on'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -10% 0px' });
  els.forEach(e => io.observe(e));
})();


/* Forms: post to the shared handler (works without JavaScript too) */
document.querySelectorAll('[data-form]').forEach(f => {
  const ts = f.querySelector('input[name="ts"]'); if (ts) ts.value = String(Date.now());
  const status = f.querySelector('[data-form-status]');
  f.addEventListener('submit', async e => {
    e.preventDefault(); status.textContent = 'Sending…';
    try {
      const r = await fetch(f.action, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) { f.reset(); status.textContent = 'Got it. Jeff will be in touch personally.'; }
      else status.textContent = j.error || 'That did not go through. Please try again in a minute.';
    } catch { status.textContent = 'That did not go through. Please try again in a minute.'; }
  });
});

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
