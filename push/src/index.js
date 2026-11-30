// Push-Server für Opas Aktivwoche (Cloudflare Worker).
// POST /subscribe  {sub}           Abo speichern
// POST /done       {endpoint,date} heute schon aktiv -> keine Abend-Erinnerung
// POST /test       {endpoint}      Testmitteilung sofort senden
// Cron: 9 Uhr Tagesvorschläge, 18 Uhr Erinnerung (nur wenn noch nichts abgehakt)
import {plan, title, ACT} from '../../shared.js';
import {sendPush} from './webpush.js';

const MAX_SUBS = 5;

function berlinNow() {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23'})
    .formatToParts(new Date()).map(p => [p.type, p.value]));
  return {date: `${parts.year}-${parts.month}-${parts.day}`, hour: +parts.hour, day: new Date(+parts.year, +parts.month - 1, +parts.day)};
}

export function morningMessage(day) {
  const p = plan(day);
  return {title: 'Guten Morgen', body: `Heute: ${title(p[0])} und ${title(p[1])}.`, url: '#heute'};
}
export const eveningMessage = {title: 'Schon aktiv gewesen?', body: 'Hak ab, was du heute gemacht hast.', url: '#heute'};

async function load(env) { return (await env.STORE.get('subs', 'json')) || []; }
async function store(env, subs) { await env.STORE.put('subs', JSON.stringify(subs)); }

async function broadcast(env, msg, filter = () => true) {
  const subs = await load(env);
  let changed = false;
  const keep = [];
  for (const s of subs) {
    if (!filter(s)) { keep.push(s); continue; }
    try {
      const res = await sendPush(s.sub, JSON.stringify(msg), env);
      if (res.status === 404 || res.status === 410) { changed = true; continue; } // Abo abgelaufen
      if (!res.ok) console.log('push failed', res.status, await res.text());
    } catch (e) { console.log('push error', e.message); }
    keep.push(s);
  }
  if (changed) await store(env, keep);
  return keep.length;
}

function cors(req, env) {
  const origin = req.headers.get('Origin') || '';
  const ok = env.ALLOWED_ORIGINS.split(',').includes(origin);
  return {'Access-Control-Allow-Origin': ok ? origin : 'null', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Vary': 'Origin'};
}
const json = (data, status, headers) => new Response(JSON.stringify(data), {status, headers: {...headers, 'Content-Type': 'application/json'}});

const validSub = s => s && typeof s.endpoint === 'string' && s.endpoint.startsWith('https://') && s.endpoint.length < 1000
  && s.keys && typeof s.keys.p256dh === 'string' && typeof s.keys.auth === 'string';

export default {
  async fetch(req, env) {
    const h = cors(req, env);
    if (req.method === 'OPTIONS') return new Response(null, {headers: h});
    if (req.method !== 'POST') return json({ok: true, service: 'aktivwoche-push'}, 200, h);
    let body;
    try { body = await req.json(); } catch { return json({error: 'bad json'}, 400, h); }
    const path = new URL(req.url).pathname;
    const subs = await load(env);

    if (path === '/subscribe') {
      if (!validSub(body.sub)) return json({error: 'bad subscription'}, 400, h);
      const sub = {endpoint: body.sub.endpoint, keys: {p256dh: body.sub.keys.p256dh, auth: body.sub.keys.auth}};
      const rest = subs.filter(s => s.sub.endpoint !== sub.endpoint);
      rest.push({sub, done: body.done || '', added: Date.now()});
      await store(env, rest.slice(-MAX_SUBS));
      return json({ok: true}, 200, h);
    }
    const mine = subs.find(s => s.sub.endpoint === body.endpoint);
    if (!mine) return json({error: 'unknown subscription'}, 404, h);

    if (path === '/done') {
      if (!/^\d{4}-\d\d-\d\d$/.test(body.date || '')) return json({error: 'bad date'}, 400, h);
      if (mine.done !== body.date) { mine.done = body.date; await store(env, subs); }
      return json({ok: true}, 200, h);
    }
    if (path === '/test') {
      const res = await sendPush(mine.sub, JSON.stringify(morningMessage(berlinNow().day)), env);
      return json({ok: res.ok, status: res.status}, res.ok ? 200 : 502, h);
    }
    return json({error: 'not found'}, 404, h);
  },

  async scheduled(event, env) {
    const now = berlinNow();
    if (now.hour === 9) await broadcast(env, morningMessage(now.day));
    else if (now.hour === 18) await broadcast(env, eveningMessage, s => s.done !== now.date);
  }
};
