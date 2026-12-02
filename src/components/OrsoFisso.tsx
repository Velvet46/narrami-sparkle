import { Link } from "@tanstack/react-router";
import { Brain, EyeOff, Heart, Moon, ShieldCheck, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

import { MusicaIntro } from "@/components/MusicaIntro";
import { OrsoImage } from "@/components/OrsoImage";

/** Dopo quanti secondi senza movimenti l'orso e le info a sinistra si nascondono. */
const SECONDI_PRIMA_DI_SPARIRE = 8;

const PUNTI = [
  { icon: EyeOff, title: "Zero schermi", text: "Solo voce e immaginazione: gli occhi riposano, la fantasia lavora." },
  { icon: ShieldCheck, title: "Un'AI gentile", text: "Pensata per i bambini: storie calme e parole adatte alla loro età." },
  { icon: Heart, title: "Intelligenza emotiva", text: "Le storie aiutano a riconoscere e dare un nome alle emozioni." },
  { icon: Brain, title: "Memoria e attenzione", text: "Ascoltare, ricordare e raccontare di nuovo: un allenamento che diverte." },
  { icon: Sparkles, title: "Fantasia senza limiti", text: "Il bambino sceglie personaggi e mondi: la storia nasce insieme a lui." },
  { icon: Moon, title: "La nanna più dolce", text: "Un rituale serale sereno, senza luci blu prima di dormire." },
];

/** Si nasconde dopo un po' di inattività; riappare appena si scorre, si muove il mouse o si tocca lo schermo. */
function useVisibileSeAttivo() {
  const [visibile, setVisibile] = useState(true);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const attivo = () => {
      setVisibile(true);
      clearTimeout(timer);
      timer = setTimeout(() => setVisibile(false), SECONDI_PRIMA_DI_SPARIRE * 1000);
    };
    const eventi = ["scroll", "mousemove", "wheel", "touchstart", "keydown"] as const;
    eventi.forEach((e) => window.addEventListener(e, attivo, { passive: true }));
    attivo();
    return () => {
      clearTimeout(timer);
      eventi.forEach((e) => window.removeEventListener(e, attivo));
    };
  }, []);
  return visibile;
}

/**
 * Ai lati della home, mentre la colonna centrale scorre:
 * - a destra l'orso MilleStorie (cliccandolo si va a /peluche)
 * - a sinistra perché MilleStorie piace ai genitori
 * Telefono: solo un orsetto piccolo sopra la barra in basso.
 */
export function OrsoFisso() {
  const visibile = useVisibileSeAttivo();
  const dissolvenza = `transition-all duration-1000 ease-out ${visibile ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-4"}`;

  return (
    <>
      <MusicaIntro />

      {/* Sinistra: qualità del servizio (solo schermi larghi) */}
      <aside
        aria-label="Perché ai genitori piace MilleStorie"
        className="fixed left-[2.5vw] top-1/2 z-30 hidden w-[min(24vw,360px)] -translate-y-1/2 xl:block"
      >
        <div className={`max-h-[86vh] overflow-hidden rounded-[32px] border border-white/10 bg-notte/60 p-6 shadow-[0_30px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl ${dissolvenza}`}>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-giallo">Per mamma e papà</span>
          <h2 className="mt-2 font-display text-2xl font-bold leading-tight">Storie che fanno crescere</h2>
          <ul className="mt-5 space-y-3.5">
            {PUNTI.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-celeste/15 text-celeste">
                  <Icon className="size-[18px]" />
                </span>
                <span>
                  <span className="block text-sm font-bold">{title}</span>
                  <span className="block text-xs leading-snug text-muted-foreground">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Destra: l'orso, con il fumetto sopra la testa */}
      <Link
        to="/peluche"
        aria-label="Scopri l'orso MilleStorie"
        className={`group fixed bottom-[3vh] right-[2vw] z-30 hidden w-[min(24vw,400px)] xl:block ${dissolvenza}`}
      >
        <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-3 -translate-x-1/2 whitespace-nowrap rounded-2xl bg-giallo px-5 py-3 text-center font-display text-base font-bold text-primary-foreground shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-110">
          Ciao! Ti racconto una storia?
          <span className="block text-xs font-semibold opacity-80">Scoprimi →</span>
          <span className="absolute left-1/2 top-full size-4 -translate-x-1/2 -translate-y-2 rotate-45 rounded-sm bg-giallo" />
        </span>
        <OrsoImage piccolo className="w-full animate-float transition-transform duration-500 group-hover:rotate-[-3deg] group-hover:scale-105" />
      </Link>

      {/* Telefono e tablet */}
      <Link
        to="/peluche"
        aria-label="Scopri l'orso MilleStorie"
        className={`fixed bottom-24 right-3 z-30 block w-24 xl:hidden ${dissolvenza}`}
      >
        <OrsoImage piccolo className="w-full animate-float" />
      </Link>
    </>
  );
}
