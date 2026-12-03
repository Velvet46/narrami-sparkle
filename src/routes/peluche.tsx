import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BatteryCharging,
  BookOpen,
  Bluetooth,
  ChevronRight,
  EyeOff,
  GraduationCap,
  Heart,
  Languages,
  MessageCircle,
  Moon,
  Package,
  Ruler,
  ShieldCheck,
  Smile,
  Sparkles,
  Store,
  Truck,
  Wand2,
} from "lucide-react";
import type { ReactNode } from "react";

import { MusicaIntro } from "@/components/MusicaIntro";
import { StarsBackground } from "@/components/StarsBackground";
import { OrsoImage } from "@/components/OrsoImage";
import { ContatoreVisite, ModuloPreordine, ModuloRivenditori, StoreLocator } from "@/components/orso/ModuliOrso";
import logo from "@/assets/millestorie-logo-orizzontale.png";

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
      { property: "og:description", content: "Fiabe, ninne nanne e giochi educativi in un peluche, senza schermi. Preordinalo a 69 €." },
      { property: "og:image", content: "https://www.millestorie.me/orso-millestorie.png" },
    ],
  }),
  component: PeluchePage,
});

/* ------------------------------------------------------------------ */
/* Testi della pagina: cambiali qui senza toccare il resto del codice. */
/* ------------------------------------------------------------------ */

const PREZZO = "69 €";

const MENU = [
  ["Il prodotto", "#cosa-fa"],
  ["Come funziona", "#come-funziona"],
  ["Scheda tecnica", "#scheda-tecnica"],
  ["Prevendita", "#prevendita"],
  ["Negozi", "#negozi"],
] as const;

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
  { icon: EyeOff, title: "Senza schermo", text: "Solo voce e coccole." },
  { icon: Languages, title: "Oltre 60 lingue", text: "Perfetto anche per imparare l'inglese." },
  { icon: Smile, title: "Riconosce le emozioni", text: "E risponde con dolcezza." },
  { icon: Bluetooth, title: "App MilleStorie", text: "Si collega e scegli tu le storie." },
  { icon: Wand2, title: "Storie su misura", text: "Con il nome del tuo bambino." },
  { icon: BatteryCharging, title: "3-5 ore di gioco", text: "Batteria 1000 mAh, ricarica USB." },
  { icon: Ruler, title: "30 cm, 870 g", text: "Giusto da abbracciare." },
  { icon: ShieldCheck, title: "Certificato CE", text: "Pensato per i bambini." },
  { icon: Heart, title: "Morbidissimo", text: "Nella sua scatola regalo con finestra." },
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

const PERCHE_RIVENDERLO = [
  { icon: Package, text: "Scatola con finestra pensata per lo scaffale: l'orso si vede e si tocca." },
  { icon: ShieldCheck, text: "Prodotto certificato CE, con tutte le indicazioni di legge in confezione." },
  { icon: Sparkles, text: "Collegato all'app MilleStorie: storie sempre nuove, il cliente torna." },
  { icon: Truck, text: "Per negozi singoli, catene e distributori: ti mandiamo listino e condizioni." },
];

/* ------------------------------------------------------------------ */

function Titolo({ kicker, children, sotto }: { kicker: string; children: ReactNode; sotto?: ReactNode }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-giallo">{kicker}</span>
      <h2 className="mt-3 text-balance font-display text-3xl font-bold leading-tight md:text-5xl">{children}</h2>
      {sotto && <p className="mt-4 text-pretty text-base text-muted-foreground md:text-lg">{sotto}</p>}
    </div>
  );
}

function PeluchePage() {
  return (
    <div className="relative min-h-[100dvh] overflow-x-hidden scroll-smooth">
      <StarsBackground />
      <MusicaIntro />

      {/* Barra in alto */}
      <header className="sticky top-0 z-40 border-b border-white/5 bg-notte/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:h-20 md:px-8">
          <Link to="/" aria-label="Torna a MilleStorie">
            <img src={logo} alt="MilleStorie" className="h-10 w-auto md:h-12" />
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-muted-foreground lg:flex">
            {MENU.map(([t, h]) => (
              <a key={h} href={h} className="transition-colors hover:text-foreground">
                {t}
              </a>
            ))}
          </nav>
          <a href="#prevendita" className="rounded-full bg-giallo px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-[0_0_25px_var(--glow)] transition-transform hover:scale-105">
            Prevendita
          </a>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero */}
        <section className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 pb-16 pt-10 md:px-8 lg:min-h-[calc(100dvh-5rem)] lg:grid-cols-2 lg:gap-12 lg:py-16">
          <div className="pointer-events-none absolute right-0 top-10 size-[520px] rounded-full bg-viola/40 blur-[120px]" />
          <div className="pointer-events-none absolute bottom-0 left-1/3 size-[360px] rounded-full bg-celeste/15 blur-[100px]" />

          <div className="relative order-2 text-center lg:order-1 lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-giallo/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-giallo">
              <Sparkles className="size-4" /> Novità · Prevendita aperta
            </span>
            <h1 className="mt-5 text-balance font-display text-5xl font-bold leading-[1.02] md:text-6xl xl:text-7xl">
              L'orso che racconta <span className="bg-[image:var(--gradient-sun)] bg-clip-text text-transparent">MilleStorie</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-pretty text-lg text-muted-foreground lg:mx-0">
              Un peluche morbido con dentro la voce di MilleStorie. Racconta fiabe, chiacchiera con il tuo bambino e lo aiuta a
              imparare giocando. Tutto senza schermi.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <a href="#prevendita" className="inline-flex items-center gap-2 rounded-full bg-giallo px-8 py-4 font-display text-lg font-bold text-primary-foreground shadow-[0_0_40px_var(--glow)] transition-transform hover:scale-105">
                Prenota in prevendita <ChevronRight className="size-5" />
              </a>
              <div className="text-center sm:text-left">
                <span className="block font-display text-3xl font-bold">{PREZZO}</span>
                <span className="text-xs font-semibold text-muted-foreground">con la sua scatola regalo</span>
              </div>
            </div>
            <ContatoreVisite className="mt-8" />
          </div>

          <div className="relative order-1 lg:order-2">
            <OrsoImage priorita className="relative mx-auto w-[80%] max-w-[560px] animate-float" />
          </div>
        </section>

        {/* Cosa fa */}
        <section id="cosa-fa" className="scroll-mt-24 px-5 py-20 md:px-8">
          <Titolo kicker="Cosa fa" sotto="Il primo amico che racconta storie senza schermi.">
            Un amico morbido, con mille storie dentro
          </Titolo>
          <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COSA_FA.map(({ icon: Icon, title, text }) => (
              <div key={title} className="glass-strong rounded-[28px] p-7 transition-transform hover:-translate-y-1">
                <span className="grid size-14 place-items-center rounded-2xl bg-giallo/15 text-giallo">
                  <Icon className="size-7" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
          <ul className="mx-auto mt-10 flex max-w-5xl flex-wrap justify-center gap-3">
            {FUNZIONI.map(({ icon: Icon, title }) => (
              <li key={title} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold">
                <Icon className="size-4 text-celeste" /> {title}
              </li>
            ))}
          </ul>
        </section>

        {/* Foto + come funziona */}
        <section id="come-funziona" className="scroll-mt-24 px-5 py-20 md:px-8">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
            <div className="relative">
              <div className="pointer-events-none absolute -inset-6 rounded-[48px] bg-viola/30 blur-3xl" />
              <img
                src="/orso-bimba.webp"
                alt="Una bambina abbraccia l'orso MilleStorie"
                width={1200}
                height={1200}
                loading="lazy"
                className="relative aspect-square w-full rounded-[40px] object-cover shadow-[0_40px_80px_rgba(0,0,0,0.5)]"
              />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-giallo">Come funziona</span>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight md:text-5xl">Semplice come un abbraccio</h2>
              <ol className="mt-10 space-y-8">
                {COME_FUNZIONA.map((s) => (
                  <li key={s.n} className="flex gap-5">
                    <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[image:var(--gradient-sun)] font-display text-2xl font-bold text-primary-foreground">
                      {s.n}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold">{s.title}</h3>
                      <p className="mt-1 text-muted-foreground">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Scatola + scheda tecnica */}
        <section id="scheda-tecnica" className="scroll-mt-24 px-5 py-20 md:px-8">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
            <div className="relative order-2 lg:order-1">
              <div className="pointer-events-none absolute left-1/2 top-1/3 size-80 -translate-x-1/2 rounded-full bg-giallo/20 blur-3xl" />
              <img
                src="/scatola-orso.webp"
                alt="La scatola regalo dell'orso Milo con la finestra aperta"
                width={900}
                height={1160}
                loading="lazy"
                className="relative mx-auto w-[80%] max-w-[440px] drop-shadow-[0_40px_60px_rgba(0,0,0,0.5)]"
              />
              <p className="relative mt-4 text-center text-sm text-muted-foreground">
                Pronto da regalare: la finestra aperta fa vedere e toccare l'orso già in negozio.
              </p>
            </div>
            <div className="order-1 lg:order-2">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-giallo">Scheda tecnica</span>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight md:text-5xl">Tutti i dettagli</h2>
              <dl className="glass-strong mt-8 divide-y divide-white/5 overflow-hidden rounded-[28px]">
                {SCHEDA_TECNICA.map(([nome, valore]) => (
                  <div key={nome} className="flex items-baseline justify-between gap-6 px-6 py-3.5">
                    <dt className="text-sm text-muted-foreground">{nome}</dt>
                    <dd className="text-right text-sm font-semibold">{valore}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* La scatola lato per lato */}
        <section className="px-5 py-12 md:px-8">
          <Titolo kicker="La confezione">La scatola, lato per lato</Titolo>
          <img
            src="/scatola-orso-v7.webp"
            alt="La scatola di Milo: fronte con la finestra, specifiche tecniche, app MilleStorie e informazioni importanti"
            width={1798}
            height={875}
            loading="lazy"
            className="mx-auto mt-10 w-full max-w-6xl rounded-[32px] shadow-[0_40px_80px_rgba(0,0,0,0.5)]"
          />
        </section>

        {/* Prevendita */}
        <section id="prevendita" className="scroll-mt-24 px-5 py-20 md:px-8">
          <div className="relative mx-auto grid max-w-6xl overflow-hidden rounded-[40px] border border-white/10 bg-white/[0.04] lg:grid-cols-[1fr_1.2fr]">
            <div className="relative flex flex-col justify-center overflow-hidden p-8 md:p-12">
              <div className="absolute inset-0 bg-[image:var(--gradient-sun)] opacity-95" />
              <div className="relative text-primary-foreground">
                <span id="preordina" className="text-xs font-bold uppercase tracking-[0.2em] opacity-70">Prevendita</span>
                <h2 className="mt-3 font-display text-4xl font-bold leading-tight md:text-5xl">Prenota il tuo orso in prevendita</h2>
                <p className="mt-4 text-lg font-medium opacity-80">
                  {PREZZO} con la scatola regalo. Nessun pagamento adesso: ti avvisiamo appena è disponibile.
                </p>
              </div>
              <OrsoImage piccolo className="relative mx-auto mt-6 w-[70%] max-w-[300px]" />
            </div>
            <div className="p-6 md:p-12">
              <ModuloPreordine />
              <ContatoreVisite className="mt-8 !items-center" />
            </div>
          </div>
        </section>

        {/* Store locator */}
        <section id="negozi" className="scroll-mt-24 px-5 py-20 md:px-8">
          <Titolo kicker="Dove si compra" sotto="Presto nei negozi di giocattoli e di puericultura di tutta Italia. Cerca la tua città.">
            Trova il negozio più vicino
          </Titolo>
          <div className="mx-auto mt-12 max-w-6xl">
            <StoreLocator />
          </div>
        </section>

        {/* Rivenditori e distributori */}
        <section id="rivenditori" className="scroll-mt-24 px-5 py-20 md:px-8">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-celeste">Negozi e distributori</span>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight md:text-4xl">Porta l'orso nel tuo negozio</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Cerchiamo negozi di giocattoli, di puericultura e distributori in tutta Italia. Compila il modulo: ti mandiamo
                listino e condizioni.
              </p>
              <ul className="mt-8 space-y-4">
                {PERCHE_RIVENDERLO.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-celeste/15 text-celeste">
                      <Icon className="size-5" />
                    </span>
                    <span className="pt-2.5 text-sm font-medium">{text}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
                <Store className="size-4" /> Oppure scrivici a{" "}
                <a href="mailto:info@millestorie.me" className="font-semibold text-celeste">
                  info@millestorie.me
                </a>
              </p>
            </div>
            <div className="glass-strong rounded-[32px] p-6 md:p-8">
              <ModuloRivenditori />
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/5 px-5 py-10 text-center text-xs text-muted-foreground/70">
        <p>
          Hai già l'orso?{" "}
          <Link to="/" className="font-semibold text-celeste">
            Collegalo dall'app MilleStorie
          </Link>
        </p>
        <p className="mt-4 font-semibold text-muted-foreground/80">Verdemente srl · P.IVA 10226680964</p>
        <p className="mt-1">
          Via Argelati 10 · 20143 Milano ·{" "}
          <a href="mailto:info@millestorie.me" className="hover:text-white/70">
            info@millestorie.me
          </a>
        </p>
        <p className="mt-1">
          <a href="https://www.iubenda.com/privacy-policy/47149969" target="_blank" rel="noopener noreferrer" className="underline">
            Privacy Policy
          </a>{" "}
          ·{" "}
          <a href="https://www.iubenda.com/privacy-policy/47149969/cookie-policy" target="_blank" rel="noopener noreferrer" className="underline">
            Cookie Policy
          </a>
        </p>
      </footer>
    </div>
  );
}
