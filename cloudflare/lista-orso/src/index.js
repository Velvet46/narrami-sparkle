// Worker Cloudflare: riceve le iscrizioni alla lista d'attesa dell'orso MilleStorie
// e le salva nel database D1 (binding "DB").

const ORIGINI_AMMESSE = [
  "https://www.millestorie.me",
  "https://millestorie.me",
  "http://localhost:8080",
  "http://localhost:5173",
  "http://localhost:3000",
];

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

function corsHeaders(origin) {
  const ok = ORIGINI_AMMESSE.includes(origin) || /^https:\/\/[a-z0-9-]+\.vercel\.app$/.test(origin);
  return {
    "Access-Control-Allow-Origin": ok ? origin : ORIGINI_AMMESSE[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    Vary: "Origin",
  };
}

function json(body, status, cors) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...cors },
  });
}

function testo(v, max) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export default {
  async fetch(request, env) {
    const cors = corsHeaders(request.headers.get("Origin") || "");

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return json({ error: "Metodo non consentito" }, 405, cors);

    let b;
    try {
      b = await request.json();
    } catch {
      return json({ error: "Richiesta non valida" }, 400, cors);
    }

    // campo trappola: se è pieno è un bot, rispondiamo ok senza salvare
    if (testo(b.sito, 200)) return json({ ok: true }, 200, cors);

    const nome = testo(b.nome, 100);
    const email = testo(b.email, 200).toLowerCase();
    const citta = testo(b.citta, 100);
    const eta = testo(b.eta_bambino, 30);

    if (!nome) return json({ error: "Scrivi il tuo nome." }, 400, cors);
    if (!EMAIL_RE.test(email)) return json({ error: "L'email non sembra valida." }, 400, cors);
    if (b.consenso !== true) return json({ error: "Serve il consenso per poterti ricontattare." }, 400, cors);

    try {
      await env.DB.prepare(
        "INSERT INTO lista_attesa_orso (nome, email, citta, eta_bambino, consenso, origine) VALUES (?1, ?2, ?3, ?4, 1, ?5) ON CONFLICT(email) DO NOTHING",
      )
        .bind(nome, email, citta || null, eta || null, request.headers.get("Origin") || null)
        .run();
    } catch (e) {
      console.error("D1 insert error", e);
      return json({ error: "Errore del server, riprova tra poco." }, 500, cors);
    }

    return json({ ok: true }, 200, cors);
  },
};
