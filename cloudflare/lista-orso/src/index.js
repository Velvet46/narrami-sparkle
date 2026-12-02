// Worker Cloudflare dell'orso MilleStorie (database D1, binding "DB").
//   POST /            -> iscrizione alla lista d'attesa / preordine
//   POST /rivenditori -> richiesta di negozi e distributori
//   GET  /visite      -> numero di visite e di preordini
//   POST /visite      -> conta una visita e restituisce il totale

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
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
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

async function leggiJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

async function totaleVisite(env) {
  const r = await env.DB.prepare("SELECT COALESCE(SUM(conteggio), 0) AS totale FROM visite_orso").first();
  return Number(r?.totale || 0);
}

async function visite(request, env, cors) {
  try {
    if (request.method === "POST") {
      const giorno = new Date().toISOString().slice(0, 10);
      await env.DB.prepare(
        "INSERT INTO visite_orso (giorno, conteggio) VALUES (?1, 1) ON CONFLICT(giorno) DO UPDATE SET conteggio = conteggio + 1",
      )
        .bind(giorno)
        .run();
    }
    const pre = await env.DB.prepare("SELECT COUNT(*) AS n FROM lista_attesa_orso").first();
    return json({ ok: true, totale: await totaleVisite(env), preordini: Number(pre?.n || 0) }, 200, cors);
  } catch (e) {
    console.error("D1 visite error", e);
    return json({ error: "Errore del server" }, 500, cors);
  }
}

async function rivenditori(request, env, cors) {
  const b = await leggiJson(request);
  if (!b) return json({ error: "Richiesta non valida" }, 400, cors);
  if (testo(b.sito, 200)) return json({ ok: true }, 200, cors);

  const azienda = testo(b.azienda, 150);
  const referente = testo(b.referente, 100);
  const email = testo(b.email, 200).toLowerCase();
  const telefono = testo(b.telefono, 40);
  const citta = testo(b.citta, 100);
  const tipo = testo(b.tipo, 60);
  const messaggio = testo(b.messaggio, 2000);

  if (!azienda) return json({ error: "Scrivi il nome del negozio o dell'azienda." }, 400, cors);
  if (!referente) return json({ error: "Scrivi il nome del referente." }, 400, cors);
  if (!EMAIL_RE.test(email)) return json({ error: "L'email non sembra valida." }, 400, cors);
  if (b.consenso !== true) return json({ error: "Serve il consenso per poterti ricontattare." }, 400, cors);

  try {
    await env.DB.prepare(
      "INSERT INTO richieste_rivenditori (azienda, referente, email, telefono, citta, tipo, messaggio, origine) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)",
    )
      .bind(azienda, referente, email, telefono || null, citta || null, tipo || null, messaggio || null, request.headers.get("Origin") || null)
      .run();
  } catch (e) {
    console.error("D1 rivenditori error", e);
    return json({ error: "Errore del server, riprova tra poco." }, 500, cors);
  }
  return json({ ok: true }, 200, cors);
}

async function listaAttesa(request, env, cors) {
  const b = await leggiJson(request);
  if (!b) return json({ error: "Richiesta non valida" }, 400, cors);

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
}

export default {
  async fetch(request, env) {
    const cors = corsHeaders(request.headers.get("Origin") || "");
    const path = new URL(request.url).pathname.replace(/\/+$/, "") || "/";

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });

    if (path === "/visite" && (request.method === "GET" || request.method === "POST")) return visite(request, env, cors);
    if (request.method !== "POST") return json({ error: "Metodo non consentito" }, 405, cors);
    if (path === "/rivenditori") return rivenditori(request, env, cors);
    if (path === "/") return listaAttesa(request, env, cors);
    return json({ error: "Non trovato" }, 404, cors);
  },
};
