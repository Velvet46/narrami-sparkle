import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BatteryCharging,
  BookOpen,
  Bluetooth,
  Check,
  EyeOff,
  GraduationCap,
  Heart,
  Languages,
  Loader2,
  MessageCircle,
  Moon,
  Ruler,
  ShieldCheck,
  Smile,
  Sparkles,
  Store,
  Wand2,
} from "lucide-react";
import { useState, type FormEvent } from "react";

import { AppShell } from "@/components/AppShell";
import { OrsoImage } from "@/components/OrsoImage";

export const Route = createFileRoute("/peluche")({
  head: () => ({
    meta: [
      { title: "L'orso MilleStorie — il peluche che racconta storie" },
      {
        name: "description",
        content:
          "Il peluche orso con la voce di MilleStorie: racconta fiabe, risponde alle domande e insegna giocando, senza schermi. 69 €. Preordinalo ora.",
      },
      { property: "og:title", content: "L'orso MilleStorie — il peluche che racconta storie" },
      {
        property: "og:description",
        content: "Fiabe, ninne nanne e giochi educativi in un peluche, senza schermi. Preordinalo a 69 €.",
      },
      { property: "og:image", content: "https://www.millestorie.me/orso-millestorie.png" },
    ],
  }),
  component: PeluchePage,
});

/* ------------------------------------------------------------------ */
/* Testi della pagina: cambiali qui senza toccare il resto del codice. */
/* ------------------------------------------------------------------ */

const PREZZO = "69 €";

const COSA_FA = [
  { icon: BookOpen, title: "Racconta fiabe", text: "Storie sempre nuove, con la voce dolce di MilleStorie." },
  { icon: MessageCircle, title: "Chiacchiera", text: "Il bambino parla e l'orso risponde, come un amico." },
  { icon: GraduationCap, title: "Insegna giocando", text: "Numeri, colori, animali e buone abitudini, dentro le storie." },
  { icon: Moon, title: "Ninna nanna", text: "Storie lente e rilassanti per accompagnare il sonno." },
];

const COME_FUNZIONA = [
  { n: "1", title: "Accendi l'orso", text: "Lo togli dalla scatola, lo accendi ed è pronto." },
  { n: "2", title: "Il bambino parla", text: "Chiede una storia o fa una domanda, a voce. Niente schermi da toccare." },
  { n: "3", title: "L'orso racconta", text: "Risponde e racconta. Con l'app MilleStorie scegli tu le storie da mandargli." },
];

const FUNZIONI = [
  { icon: EyeOff, text: "Senza schermo: solo voce e coccole" },
  { icon: Languages, text: "Parla oltre 60 lingue: perfetto anche per imparare l'inglese" },
  { icon: Smile, text: "Riconosce le emozioni e risponde con dolcezza" },
  { icon: Bluetooth, text: "Si collega all'app MilleStorie" },
  { icon: Wand2, text: "Storie personalizzate con il nome del bambino" },
  { icon: BatteryCharging, text: "Batteria 1000 mAh, da 3 a 5 ore di gioco, si ricarica con USB" },
  { icon: Ruler, text: "Alto 30 cm, pesa 870 g: giusto da abbracciare" },
  { icon: ShieldCheck, text: "Certificato per l'uso da parte dei bambini" },
  { icon: Heart, text: "Morbidissimo, nella sua scatola regalo con finestra" },
];

const SCHEDA_TECNICA: [string, string][] = [
  ["Modello", "XDT-iris"],
  ["Dimensioni", "30 x 14 cm"],
  ["Peso", "870 g"],
  ["Materiale", "Peluche in poliestere morbido"],
  ["Batteria", "1000 mAh ricaricabile"],
  ["Autonomia", "3-5 ore di racconti"],
  ["Ricarica", "Cavo USB"],
  ["Connessione", "Bluetooth, con l'app MilleStorie"],
  ["Lingue", "Oltre 60"],
  ["Schermo", "Nessuno: solo voce"],
  ["Età consigliata", "Dai 3 anni"],
  ["Certificazioni", "CE"],
  ["Confezione", "Scatola regalo con finestra"],
];

const ETA = ["0-2 anni", "3-5 anni", "6-8 anni", "9+ anni"];

/* ------------------------------------------------------------------ */

function PeluchePage() {
  return (
    <AppShell hideLogo>
      <header className="flex items-center justify-between pt-2">
        <Link to="/" className="glass grid size-9 place-items-center rounded-full" aria-label="Torna alla home">
          <ArrowLeft className="size-4" />
        </Link>
        <span className="rounded-full bg-giallo/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-giallo">
          Preordine aperto
        </span>
      </header>

      {/* Hero */}
      <section className="relative mt-6 text-center">
        <div className="pointer-events-none absolute left-1/2 top-10 size-72 -translate-x-1/2 rounded-full bg-viola/40 blur-3xl" />
        <div className="pointer-events-none absolute left-1/2 top-40 size-56 -translate-x-1/4 rounded-full bg-celeste/20 blur-3xl" />
        <OrsoImage className="relative mx-auto w-[78%] max-w-[340px] animate-float" />
        <h1 className="relative mt-4 text-pretty font-display text-[34px] font-bold leading-[1.05]">
          L'orso che racconta MilleStorie
        </h1>
        <p className="relative mx-auto mt-3 max-w-sm text-sm font-medium text-muted-foreground">
          Un peluche morbido con dentro la voce di MilleStorie. Racconta fiabe, chiacchiera con il tuo bambino e lo aiuta
          a imparare giocando. Tutto senza schermi.
        </p>
        <div className="relative mt-6 flex flex-col items-center gap-3">
          <span className="font-display text-4xl font-bold">{PREZZO}</span>
          <span className="text-xs font-semibold text-muted-foreground">con la sua scatola regalo</span>
          <a
            href="#preordina"
            className="mt-1 inline-flex items-center gap-2 rounded-full bg-giallo px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-[0_0_25px_var(--glow)] transition-transform active:scale-95"
          >
            Preordina ora
          </a>
        </div>
      </section>

      {/* Foto con bambina */}
      <section className="relative mt-14">
        <div className="overflow-hidden rounded-[36px] border border-white/10 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
          <img
            src="/orso-bimba.webp"
            alt="Una bambina abbraccia l'orso MilleStorie"
            width={1200}
            height={1200}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover object-[50%_35%]"
          />
        </div>
        <p className="mt-3 px-1 text-center font-display text-lg font-semibold">
          Il primo amico che racconta storie <span className="text-giallo">senza schermi</span>.
        </p>
      </section>

      {/* Cosa fa */}
      <section className="mt-14">
        <h2 className="px-1 font-display text-lg font-bold">Cosa fa</h2>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {COSA_FA.map(({ icon: Icon, title, text }) => (
            <div key={title} className="glass rounded-[28px] p-4">
              <span className="grid size-10 place-items-center rounded-2xl bg-viola/25 text-giallo">
                <Icon className="size-5" />
              </span>
              <p className="mt-3 font-display text-base font-bold leading-tight">{title}</p>
              <p className="mt-1 text-[12px] font-medium text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Come funziona */}
      <section className="mt-12">
        <h2 className="px-1 font-display text-lg font-bold">Come funziona</h2>
        <ol className="mt-3 space-y-3">
          {COME_FUNZIONA.map((s) => (
            <li key={s.n} className="flex gap-4 rounded-3xl border border-white/10 bg-white/5 p-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-giallo font-display text-lg font-bold text-primary-foreground">
                {s.n}
              </span>
              <span>
                <span className="block font-semibold">{s.title}</span>
                <span className="mt-0.5 block text-sm text-muted-foreground">{s.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* Funzioni */}
      <section className="mt-12">
        <h2 className="px-1 font-display text-lg font-bold">Funzioni</h2>
        <ul className="glass-strong mt-3 divide-y divide-white/5 overflow-hidden rounded-3xl">
          {FUNZIONI.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3 px-4 py-3.5">
              <Icon className="size-5 shrink-0 text-celeste" />
              <span className="text-sm font-medium">{text}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Scatola regalo */}
      <section className="relative mt-12">
        <div className="pointer-events-none absolute left-1/2 top-1/3 size-72 -translate-x-1/2 rounded-full bg-giallo/20 blur-3xl" />
        <h2 className="relative px-1 font-display text-lg font-bold">Pronto da regalare</h2>
        <p className="relative mt-1 px-1 text-sm text-muted-foreground">
          Arriva nella sua scatola con la finestra aperta: l'orso si vede e si tocca già in negozio.
        </p>
        <img
          src="/scatola-orso.webp"
          alt="La scatola regalo dell'orso MilleStorie con la finestra aperta"
          width={900}
          height={1132}
          loading="lazy"
          className="relative mx-auto mt-4 w-[86%] max-w-[360px]"
        />
      </section>

      {/* Dove si compra */}
      <section className="mt-12">
        <h2 className="px-1 font-display text-lg font-bold">Dove si compra</h2>
        <div className="mt-3 flex gap-4 rounded-3xl border border-white/10 bg-white/5 p-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-celeste/20 text-celeste">
            <Store className="size-5" />
          </span>
          <p className="text-sm text-muted-foreground">
            <span className="block font-semibold text-foreground">Presto nei negozi di giocattoli e di puericultura.</span>
            Nel frattempo puoi preordinarlo qui: ti scriviamo appena è pronto, senza pagare nulla adesso.
          </p>
        </div>
      </section>

      {/* Scheda tecnica */}
      <section className="mt-12">
        <h2 className="px-1 font-display text-lg font-bold">Scheda tecnica</h2>
        <dl className="glass-strong mt-3 divide-y divide-white/5 overflow-hidden rounded-3xl">
          {SCHEDA_TECNICA.map(([nome, valore]) => (
            <div key={nome} className="flex items-baseline justify-between gap-4 px-4 py-3">
              <dt className="text-sm text-muted-foreground">{nome}</dt>
              <dd className="text-right text-sm font-semibold">{valore}</dd>
            </div>
          ))}
        </dl>
      </section>

      <ListaAttesaForm />

      <p className="mt-10 pb-6 text-center text-xs text-muted-foreground">
        Hai già l'orso?{" "}
        <Link to="/" className="font-semibold text-celeste">
          Collegalo dall'app MilleStorie
        </Link>
      </p>
    </AppShell>
  );
}

/* ------------------------------------------------------------------ */
/* Modulo lista d'attesa: salva su Cloudflare D1 tramite il worker.    */
/* L'indirizzo del worker sta in .env come VITE_LISTA_ORSO_URL.        */
/* ------------------------------------------------------------------ */

const LISTA_URL = import.meta.env.VITE_LISTA_ORSO_URL as string | undefined;

function ListaAttesaForm() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [citta, setCitta] = useState("");
  const [eta, setEta] = useState("");
  const [consenso, setConsenso] = useState(false);
  const [sito, setSito] = useState(""); // campo trappola anti-spam, invisibile
  const [stato, setStato] = useState<"idle" | "invio" | "ok" | "errore">("idle");
  const [errore, setErrore] = useState("");

  async function invia(e: FormEvent) {
    e.preventDefault();
    if (!consenso) {
      setErrore("Serve il consenso per poterti ricontattare.");
      setStato("errore");
      return;
    }
    if (!LISTA_URL) {
      setErrore("Il preordine non è ancora attivo. Riprova tra poco.");
      setStato("errore");
      return;
    }
    setStato("invio");
    setErrore("");
    try {
      const res = await fetch(LISTA_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, email, citta, eta_bambino: eta, consenso, sito }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "Qualcosa è andato storto.");
      setStato("ok");
    } catch (err) {
      setErrore(err instanceof Error ? err.message : "Qualcosa è andato storto.");
      setStato("errore");
    }
  }

  if (stato === "ok") {
    return (
      <section id="preordina" className="mt-12 scroll-mt-6 rounded-[32px] border border-giallo/40 bg-giallo/10 p-6 text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-giallo text-primary-foreground">
          <Check className="size-7" />
        </span>
        <h2 className="mt-4 font-display text-xl font-bold">Sei in lista!</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Ti scriviamo a <span className="font-semibold text-foreground">{email}</span> appena l'orso è pronto.
        </p>
      </section>
    );
  }

  const input =
    "w-full rounded-3xl border border-white/10 bg-white/5 px-5 py-4 font-medium text-foreground outline-none transition-all placeholder:text-muted-foreground/70 focus:border-celeste/60 focus:bg-white/10 focus:ring-4 focus:ring-celeste/20";

  return (
    <section id="preordina" className="mt-12 scroll-mt-6">
      <div className="relative overflow-hidden rounded-[36px] p-6">
        <div className="absolute inset-0 -z-10 [background-image:var(--gradient-sun)] opacity-90" />
        <div className="absolute -right-6 -top-6 size-32 rounded-full bg-white/30 blur-2xl" />
        <h2 className="font-display text-[26px] font-bold leading-tight text-primary-foreground">Preordina l'orso</h2>
        <p className="mt-1 text-sm font-medium text-primary-foreground/80">
          {PREZZO}, nessun pagamento adesso. Ti avvisiamo noi appena è disponibile.
        </p>
      </div>

      <form onSubmit={invia} className="mt-4 space-y-3">
        <input className={input} placeholder="Il tuo nome" value={nome} onChange={(e) => setNome(e.target.value)} required maxLength={100} autoComplete="name" />
        <input className={input} type="email" placeholder="La tua email" value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={200} autoComplete="email" />
        <input className={input} placeholder="Città (facoltativa)" value={citta} onChange={(e) => setCitta(e.target.value)} maxLength={100} autoComplete="address-level2" />

        <div>
          <span className="mb-2 block px-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Età del bambino (facoltativa)
          </span>
          <div className="grid grid-cols-2 gap-2">
            {ETA.map((e) => (
              <button
                key={e}
                type="button"
                onClick={() => setEta(eta === e ? "" : e)}
                className={`rounded-2xl border px-4 py-3 font-display text-sm font-semibold transition-all ${
                  eta === e
                    ? "border-giallo bg-giallo/15 text-foreground shadow-[0_0_25px_var(--glow)]"
                    : "border-white/10 bg-white/5 text-muted-foreground"
                }`}
              >
                {e}
              </button>
            ))}
          </div>
        </div>

        {/* trappola anti-bot: le persone non la vedono */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={sito}
          onChange={(e) => setSito(e.target.value)}
          className="hidden"
          aria-hidden
        />

        <label className="flex items-start gap-3 px-1 py-2 text-xs text-muted-foreground">
          <input
            type="checkbox"
            checked={consenso}
            onChange={(e) => setConsenso(e.target.checked)}
            className="mt-0.5 size-4 accent-giallo"
          />
          <span>Acconsento a essere ricontattato da MilleStorie via email per il preordine dell'orso.</span>
        </label>

        {stato === "errore" && <p className="px-1 text-sm font-medium text-rose-400">{errore}</p>}

        <button
          type="submit"
          disabled={stato === "invio"}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-giallo py-4 font-display text-base font-bold text-primary-foreground transition-transform active:scale-[0.98] disabled:opacity-60"
        >
          {stato === "invio" ? <Loader2 className="size-5 animate-spin" /> : null}
          Mettimi in lista
        </button>
      </form>
    </section>
  );
}
