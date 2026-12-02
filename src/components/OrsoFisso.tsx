import { Link } from "@tanstack/react-router";

import { OrsoImage } from "@/components/OrsoImage";

/**
 * Orso MilleStorie (foto frontale) fisso sullo schermo mentre si scorre la home.
 * Desktop: grande, a destra. Telefono: piccolo, sopra la barra in basso.
 * Cliccandolo si va alla pagina /peluche.
 */
export function OrsoFisso() {
  return (
    <>
      {/* Desktop */}
      <Link
        to="/peluche"
        aria-label="Scopri l'orso MilleStorie"
        className="group fixed bottom-[3vh] right-[2vw] z-30 hidden w-[min(26vw,420px)] xl:block"
      >
        <span className="pointer-events-none absolute -left-6 top-[4%] z-10 rotate-[-6deg] rounded-2xl bg-giallo px-4 py-2.5 font-display text-sm font-bold text-primary-foreground shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:rotate-0 group-hover:scale-110">
          Ciao! Ti racconto una storia?
          <span className="block text-xs font-semibold opacity-80">Scoprimi →</span>
        </span>
        <OrsoImage piccolo className="w-full animate-float transition-transform duration-500 group-hover:rotate-[-3deg] group-hover:scale-105" />
      </Link>

      {/* Telefono e tablet */}
      <Link
        to="/peluche"
        aria-label="Scopri l'orso MilleStorie"
        className="fixed bottom-24 right-3 z-30 block w-24 xl:hidden"
      >
        <OrsoImage piccolo className="w-full animate-float" />
      </Link>
    </>
  );
}
