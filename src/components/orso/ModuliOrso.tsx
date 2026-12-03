import { Check, Eye, Heart, Loader2, MapPin, Phone, Search, Store } from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";

import { NEGOZI } from "@/lib/negozi-orso";

/* Indirizzo del worker Cloudflare (lista d'attesa, rivenditori, visite). */
const API = ((import.meta.env.VITE_LISTA_ORSO_URL as string | undefined) || "").replace(/\/+$/, "");

/** Numero fisso aggiunto alle visite reali. */
const VISITE_BASE = 3550;

async function invia(percorso: string, dati: Record<string, unknown>) {
  if (!API) throw new Error("Il modulo non è ancora attivo. Riprova tra poco.");
  const res = await fetch(API + percorso, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dati),
  });
  const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
  if (!res.ok || !data.ok) throw new Error(data.error || "Qualcosa è andato storto.");
}

/* ------------------------------------------------------------------ */
/* Contatori: visitatori e preordini                                   */
/* ------------------------------------------------------------------ */

/** Numero fisso aggiunto ai preordini reali (0 = solo quelli veri). */
const PREORDINI_BASE = 1569;
/** La riga dei preordini compare solo da questo numero in su. */
const PREORDINI_MINIMO = 0;

const migliaia = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

type Conteggi = { totale: number; preordini: number };
let richiesta: Promise<Conteggi> | null = null;

/** Una sola chiamata per pagina; la visita si conta una volta per sessione. */
function leggiConteggi(): Promise<Conteggi> {
  if (richiesta) return richiesta;
  let giaContata = false;
  try {
    giaContata = sessionStorage.getItem("orso-visita") === "1";
  } catch {
    /* niente */
  }
  richiesta = fetch(API + "/visite", { method: giaContata ? "GET" : "POST" })
    .then((r) => r.json())
    .then((d: Partial<Conteggi>) => {
      try {
        sessionStorage.setItem("orso-visita", "1");
      } catch {
        /* niente */
      }
      return { totale: Number(d.totale) || 0, preordini: Number(d.preordini) || 0 };
    });
  return richiesta;
}

export function ContatoreVisite({ className = "" }: { className?: string }) {
  const [c, setC] = useState<Conteggi>({ totale: 0, preordini: 0 });

  useEffect(() => {
    if (!API) return;
    leggiConteggi().then(setC).catch(() => {});
  }, []);

  const preordini = PREORDINI_BASE + c.preordini;

  return (
    <div className={`flex flex-col items-center gap-2 lg:items-start ${className}`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium backdrop-blur">
        <span className="relative flex size-2.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex size-2.5 rounded-full bg-emerald-400" />
        </span>
        <Eye className="size-4 text-celeste" />
        <span>
          <b className="font-display tabular-nums">{migliaia(VISITE_BASE + c.totale)}</b> visitatori hanno conosciuto l'orso Milo
        </span>
      </span>
      {preordini >= PREORDINI_MINIMO && (
        <span className="inline-flex items-center gap-2 rounded-full border border-giallo/30 bg-giallo/10 px-4 py-2 text-sm font-medium backdrop-blur [animation:pulsa_1.6s_ease-in-out_infinite]">
          <style>{`@keyframes pulsa{0%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(255,214,0,0)}50%{transform:scale(1.08);box-shadow:0 0 28px 2px rgba(255,214,0,.35)}}`}</style>
          <Heart className="size-4 text-giallo" />
          <span>
            <b className="font-display tabular-nums">{migliaia(preordini)}</b> persone hanno già preordinato l'orso Milo
          </span>
        </span>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Pezzi comuni dei moduli                                             */
/* ------------------------------------------------------------------ */

const campo =
  "w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5 font-medium text-foreground outline-none transition-all placeholder:text-muted-foreground/70 focus:border-celeste/60 focus:bg-white/10 focus:ring-4 focus:ring-celeste/20";

function Trappola({ valore, cambia }: { valore: string; cambia: (v: string) => void }) {
  return (
    <input
      type="text"
      tabIndex={-1}
      autoComplete="off"
      value={valore}
      onChange={(e) => cambia(e.target.value)}
      className="hidden"
      aria-hidden
    />
  );
}

function Consenso({ checked, cambia, children }: { checked: boolean; cambia: (v: boolean) => void; children: ReactNode }) {
  return (
    <label className="flex items-start gap-3 px-1 py-1 text-xs text-muted-foreground">
      <input type="checkbox" checked={checked} onChange={(e) => cambia(e.target.checked)} className="mt-0.5 size-4 accent-giallo" />
      <span>
        {children}{" "}
        <a href="https://www.iubenda.com/privacy-policy/47149969" target="_blank" rel="noopener noreferrer" className="underline">
          Privacy
        </a>
      </span>
    </label>
  );
}

function Inviato({ titolo, children }: { titolo: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-[32px] border border-giallo/40 bg-giallo/10 p-10 text-center">
      <span className="grid size-16 place-items-center rounded-full bg-giallo text-primary-foreground">
        <Check className="size-8" />
      </span>
      <h3 className="mt-5 font-display text-2xl font-bold">{titolo}</h3>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">{children}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Preordine (registrazione alla lista)                                */
/* ------------------------------------------------------------------ */

const ETA = ["0-2 anni", "3-5 anni", "6-8 anni", "9+ anni"];

export function ModuloPreordine() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [citta, setCitta] = useState("");
  const [eta, setEta] = useState("");
  const [consenso, setConsenso] = useState(false);
  const [sito, setSito] = useState("");
  const [stato, setStato] = useState<"idle" | "invio" | "ok">("idle");
  const [errore, setErrore] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!consenso) return setErrore("Serve il consenso per poterti ricontattare.");
    setStato("invio");
    setErrore("");
    try {
      await invia("/", { nome, email, citta, eta_bambino: eta, consenso, sito });
      setStato("ok");
    } catch (err) {
      setErrore(err instanceof Error ? err.message : "Qualcosa è andato storto.");
      setStato("idle");
    }
  }

  if (stato === "ok")
    return (
      <Inviato titolo="Sei in lista!">
        Ti scriviamo a <b className="text-foreground">{email}</b> appena l'orso è pronto.
      </Inviato>
    );

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <input className={campo} placeholder="Nome e cognome" value={nome} onChange={(e) => setNome(e.target.value)} required maxLength={100} autoComplete="name" />
        <input className={campo} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={200} autoComplete="email" />
      </div>
      <input className={campo} placeholder="Città (facoltativa)" value={citta} onChange={(e) => setCitta(e.target.value)} maxLength={100} autoComplete="address-level2" />
      <div>
        <span className="mb-2 block px-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">Età del bambino (facoltativa)</span>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {ETA.map((x) => (
            <button
              key={x}
              type="button"
              onClick={() => setEta(eta === x ? "" : x)}
              className={`rounded-2xl border px-3 py-3 font-display text-sm font-semibold transition-all ${
                eta === x ? "border-giallo bg-giallo/15 text-foreground shadow-[0_0_25px_var(--glow)]" : "border-white/10 bg-white/5 text-muted-foreground hover:bg-white/10"
              }`}
            >
              {x}
            </button>
          ))}
        </div>
      </div>
      <Trappola valore={sito} cambia={setSito} />
      <Consenso checked={consenso} cambia={setConsenso}>
        Acconsento a essere ricontattato da MilleStorie via email per il preordine dell'orso.
      </Consenso>
      {errore && <p className="px-1 text-sm font-medium text-rose-400">{errore}</p>}
      <button
        type="submit"
        disabled={stato === "invio"}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-giallo py-4 font-display text-base font-bold text-primary-foreground shadow-[0_0_35px_var(--glow)] transition-transform hover:scale-[1.01] active:scale-[0.98] disabled:opacity-60"
      >
        {stato === "invio" && <Loader2 className="size-5 animate-spin" />}
        Prenota il mio orso
      </button>
      <p className="text-center text-xs text-muted-foreground">Nessun pagamento adesso. Ti avvisiamo noi appena è disponibile.</p>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Rivenditori e distributori                                          */
/* ------------------------------------------------------------------ */

const TIPI = ["Negozio di giocattoli", "Negozio di puericultura", "Distributore", "Catena di negozi", "Negozio online", "Altro"];

export function ModuloRivenditori() {
  const [d, setD] = useState({ azienda: "", referente: "", email: "", telefono: "", citta: "", tipo: TIPI[0], messaggio: "" });
  const [consenso, setConsenso] = useState(false);
  const [sito, setSito] = useState("");
  const [stato, setStato] = useState<"idle" | "invio" | "ok">("idle");
  const [errore, setErrore] = useState("");
  const set = (k: keyof typeof d) => (e: { target: { value: string } }) => setD({ ...d, [k]: e.target.value });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!consenso) return setErrore("Serve il consenso per poterti ricontattare.");
    setStato("invio");
    setErrore("");
    try {
      await invia("/rivenditori", { ...d, consenso, sito });
      setStato("ok");
    } catch (err) {
      setErrore(err instanceof Error ? err.message : "Qualcosa è andato storto.");
      setStato("idle");
    }
  }

  if (stato === "ok")
    return (
      <Inviato titolo="Richiesta inviata!">
        Grazie {d.referente}. Ti ricontattiamo a <b className="text-foreground">{d.email}</b> con listino e condizioni.
      </Inviato>
    );

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <input className={campo} placeholder="Negozio o azienda" value={d.azienda} onChange={set("azienda")} required maxLength={150} autoComplete="organization" />
        <input className={campo} placeholder="Referente" value={d.referente} onChange={set("referente")} required maxLength={100} autoComplete="name" />
        <input className={campo} type="email" placeholder="Email" value={d.email} onChange={set("email")} required maxLength={200} autoComplete="email" />
        <input className={campo} type="tel" placeholder="Telefono" value={d.telefono} onChange={set("telefono")} maxLength={40} autoComplete="tel" />
        <input className={campo} placeholder="Città" value={d.citta} onChange={set("citta")} maxLength={100} autoComplete="address-level2" />
        <select className={`${campo} appearance-none`} value={d.tipo} onChange={set("tipo")}>
          {TIPI.map((t) => (
            <option key={t} value={t} className="bg-notte">
              {t}
            </option>
          ))}
        </select>
      </div>
      <textarea className={`${campo} min-h-28 resize-y`} placeholder="Messaggio (facoltativo): zona, numero di punti vendita, quantità…" value={d.messaggio} onChange={set("messaggio")} maxLength={2000} />
      <Trappola valore={sito} cambia={setSito} />
      <Consenso checked={consenso} cambia={setConsenso}>
        Acconsento a essere ricontattato da MilleStorie per proposte commerciali sull'orso.
      </Consenso>
      {errore && <p className="px-1 text-sm font-medium text-rose-400">{errore}</p>}
      <button
        type="submit"
        disabled={stato === "invio"}
        className="flex w-full items-center justify-center gap-2 rounded-full border border-celeste/60 bg-celeste py-4 font-display text-base font-bold text-primary-foreground transition-transform hover:scale-[1.01] active:scale-[0.98] disabled:opacity-60"
      >
        {stato === "invio" && <Loader2 className="size-5 animate-spin" />}
        Richiedi listino e condizioni
      </button>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Store locator                                                       */
/* ------------------------------------------------------------------ */

export function StoreLocator() {
  const [q, setQ] = useState("");
  const risultati = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return NEGOZI;
    return NEGOZI.filter((n) => [n.nome, n.citta, n.provincia, n.indirizzo].join(" ").toLowerCase().includes(s));
  }, [q]);

  return (
    <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
      <div className="space-y-4">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
          <input className={`${campo} pl-14`} placeholder="Cerca città o provincia" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          {["Giocattoli", "Puericultura", "Online"].map((t) => (
            <span key={t} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-muted-foreground">
              {t}
            </span>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          {NEGOZI.length
            ? `${risultati.length} ${risultati.length === 1 ? "negozio trovato" : "negozi trovati"}`
            : "Stiamo selezionando i primi negozi di giocattoli e puericultura in Italia."}
        </p>
      </div>

      <div className="min-h-64 rounded-[28px] border border-white/10 bg-white/[0.03] p-3">
        {risultati.length ? (
          <ul className="grid gap-3 sm:grid-cols-2">
            {risultati.map((n) => (
              <li key={n.nome + n.citta} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="font-display font-bold">{n.nome}</p>
                <p className="mt-1 flex items-start gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-celeste" />
                  {n.indirizzo}, {n.citta} ({n.provincia})
                </p>
                {n.telefono && (
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Phone className="size-4 text-celeste" /> {n.telefono}
                  </p>
                )}
                <span className="mt-3 inline-block rounded-full bg-viola/30 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider">{n.tipo}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex h-full min-h-60 flex-col items-center justify-center gap-3 px-6 text-center">
            <span className="grid size-14 place-items-center rounded-2xl bg-celeste/15 text-celeste">
              <Store className="size-7" />
            </span>
            <p className="font-display text-lg font-bold">{NEGOZI.length ? "Nessun negozio in questa zona, per ora" : "I primi negozi arrivano presto"}</p>
            <p className="max-w-sm text-sm text-muted-foreground">Intanto prenotalo in prevendita e lasciaci la tua città: ti avvisiamo quando arriva vicino a te.</p>
            <div className="mt-2 flex flex-wrap justify-center gap-2">
              <a href="#prevendita" className="rounded-full bg-giallo px-5 py-2.5 text-sm font-bold text-primary-foreground">Prenota in prevendita</a>
              <a href="#rivenditori" className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-bold">Sei un negozio?</a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
