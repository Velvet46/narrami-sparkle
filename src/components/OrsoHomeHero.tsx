import { Link } from "@tanstack/react-router";
import { ChevronRight, Sparkles } from "lucide-react";

import { OrsoImage } from "@/components/OrsoImage";

/** Sezione della home: l'orso scontornato che "esce" dalla pagina, senza riquadro. */
export function OrsoHomeHero() {
  return (
    <Link
      to="/peluche"
      aria-label="Scopri l'orso MilleStorie"
      className="group relative mt-12 block"
    >
      {/* bagliore dietro l'orso, niente bordo né riquadro */}
      <div className="pointer-events-none absolute -right-10 -top-10 size-64 rounded-full bg-viola/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-10 bottom-0 size-48 rounded-full bg-celeste/20 blur-3xl" />

      <div className="relative flex items-center gap-2">
        <div className="min-w-0 flex-1">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-giallo/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-giallo">
            <Sparkles className="size-3.5" /> Novità
          </span>
          <h2 className="mt-3 font-display text-[28px] font-bold leading-[1.05]">
            L'orso che racconta
            <br />
            MilleStorie
          </h2>
          <p className="mt-2 text-sm font-medium text-muted-foreground">
            Un peluche morbido con la voce di MilleStorie dentro. Racconta fiabe, risponde e insegna giocando.
            Senza schermi.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <span className="font-display text-2xl font-bold">69 €</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-giallo px-4 py-2 text-xs font-bold text-primary-foreground transition-transform group-active:scale-95">
              Preordina <ChevronRight className="size-4" />
            </span>
          </div>
        </div>

        <OrsoImage className="-mr-4 w-[44%] max-w-[220px] shrink-0 animate-float transition-transform duration-500 group-hover:rotate-[-4deg] group-hover:scale-105" />
      </div>
    </Link>
  );
}
