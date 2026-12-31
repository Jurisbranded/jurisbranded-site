// /api/booking — the booking tool's calendar, served from this site. Passes three calls to the booking page's own API
// (book.jurisbranded.com, Odoo): GET ?op=types, GET ?op=slots&type=&from=&days=, POST ?op=book. No imports.
const BOOKING = 'https://book.jurisbranded.com/api/';
const answer = (body, status) => new Response(body, { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const down = () => answer(JSON.stringify({ ok: false, message: 'The calendar is not answering right now. Please try again in a few minutes.' }), 502);

export async function onRequestGet({ request }) {
  const q = new URL(request.url).searchParams, op = q.get('op');
  let path = 'types';
  if (op === 'slots') {
    const type = q.get('type') || '', from = q.get('from') || '';
    if (!/^\d{1,3}$/.test(type) || !/^\d{4}-\d{2}-\d{2}$/.test(from)) return answer('{"ok":false}', 400);
    path = `slots?type=${type}&from=${from}&days=31`;
  } else if (op !== 'types') return answer('{"ok":false}', 400);
  try { const r = await fetch(BOOKING + path); return answer(await r.text(), r.status); } catch { return down(); }
}

export async function onRequestPost({ request }) {
  if (new URL(request.url).searchParams.get('op') !== 'book') return answer('{"ok":false}', 400);
  const body = await request.text();
  if (body.length > 8000) return answer('{"ok":false}', 413);
  try {
    const r = await fetch(BOOKING + 'book', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });
    return answer(await r.text(), r.status);
  } catch { return down(); }
}
