const villaCapacity = { sylvia: 4, christina: 5 };
const languages = new Set(['el', 'en', 'fr', 'de', 'no', 'pl']);
const approvedOrigins = new Set([
  'https://christina-sylvia-villas-santorini.com',
  'https://www.christina-sylvia-villas-santorini.com'
]);
const reply = (status, ok = false) => Response.json({ ok }, {
  status,
  headers: { 'cache-control': 'no-store' }
});

function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const time = Date.parse(value);
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value;
}

async function parseInquiry(request) {
  const maxBytes = 12000;
  const reader = request.body?.getReader();
  if (!reader) return null;
  let size = 0;
  let text = '';
  const decoder = new TextDecoder();
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
  text += decoder.decode();
  const data = JSON.parse(text);
  if (!data || typeof data !== 'object' || data.website) return null;
  const { villa, arrival, departure, language } = data;
  if (!Object.hasOwn(villaCapacity, villa) || !languages.has(language)) return null;
  const guests = Number(data.guests);
  if (!Number.isInteger(guests) || guests < 1 || guests > villaCapacity[villa]) return null;
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Athens' }).format();
  if (!validDate(arrival) || !validDate(departure) || arrival < today || departure <= arrival) return null;
  const name = typeof data.name === 'string' ? data.name.trim() : '';
  const email = typeof data.email === 'string' ? data.email.trim() : '';
  const message = typeof data.message === 'string' ? data.message.trim() : '';
  if (!name || name.length > 100 || email.length > 254 || message.length > 2000) return null;
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) return null;
  return { villa, arrival, departure, guests, name, email, message, language };
}

async function notifyHost(env, id, data) {
  if (!env.INQUIRY_MAIL_URL || !env.INQUIRY_MAIL_KEY) return;

  try {
    const delivery = await fetch(env.INQUIRY_MAIL_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ...data, key: env.INQUIRY_MAIL_KEY }),
      signal: AbortSignal.timeout(25000)
    });
    const result = await delivery.json();
    if (delivery.ok && result.ok === true) {
      await env.INQUIRIES.prepare(
        'UPDATE inquiries SET email_sent_at = ? WHERE id = ?'
      ).bind(Date.now(), id).run();
    }
  } catch (error) {
    // The durable copy stays in the private inbox when mail delivery fails.
  }
}

async function acceptInquiry(request, env, context) {
  if (request.method !== 'POST') return reply(405);
  if (!request.headers.get('content-type')?.startsWith('application/json')) return reply(415);
  if (!env.INQUIRIES) return reply(503);

  let data;
  try {
    data = await parseInquiry(request);
  } catch (error) {
    return reply(400);
  }
  if (!data) return reply(400);

  const now = Date.now();
  const id = crypto.randomUUID();
  const cutoff = now - 3600000;
  try {
    const result = await env.INQUIRIES.prepare(
      `INSERT INTO inquiries (id, created_at, villa, arrival, departure, guests, name, email, message, language)
       SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
       WHERE (SELECT COUNT(*) FROM inquiries WHERE created_at > ?) < 40
         AND (SELECT COUNT(*) FROM inquiries WHERE email = ? AND created_at > ?) < 4`
    ).bind(id, now, data.villa, data.arrival, data.departure, data.guests, data.name,
      data.email.toLowerCase(), data.message, data.language, cutoff, data.email.toLowerCase(), cutoff).run();
    if (result.meta.changes !== 1) return reply(429);
    context.waitUntil(notifyHost(env, id, data));
    return reply(200, true);
  } catch (error) {
    return reply(503);
  }
}

export default {
  async fetch(request, env, context) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/inquiries') return env.ASSETS.fetch(request);
    const origin = request.headers.get('origin');
    if (!origin && request.method !== 'POST') return reply(405);
    if (origin !== url.origin && !approvedOrigins.has(origin)) return reply(403);

    const cors = {
      'access-control-allow-origin': origin,
      'access-control-allow-methods': 'POST',
      'access-control-allow-headers': 'Content-Type',
      'vary': 'Origin'
    };
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    const result = await acceptInquiry(request, env, context);
    Object.entries(cors).forEach(([name, value]) => result.headers.set(name, value));
    return result;
  }
};
