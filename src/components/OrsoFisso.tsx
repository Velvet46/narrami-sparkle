import { Link } from "@tanstack/react-router";

/**
 * Orso MilleStorie fisso sullo schermo mentre si scorre la home.
 * Desktop: grande, a destra della colonna. Telefono: piccolo, sopra la barra in basso.
 * Cliccandolo si va alla pagina /peluche.
 */
export function OrsoFisso() {
  return (
    <>
      {/* Desktop */}
      <Link
        to="/peluche"
        aria-label="Scopri l'orso MilleStorie"
        className="group fixed bottom-[3vh] right-[2vw] z-30 hidden w-[min(34vw,520px)] lg:block"
      >
        <span className="pointer-events-none absolute -left-4 top-[6%] z-10 rotate-[-6deg] rounded-2xl bg-giallo px-4 py-2 font-display text-sm font-bold text-primary-foreground shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:rotate-0 group-hover:scale-110">
          Ciao! Ti racconto una storia?
          <span className="block text-xs font-semibold opacity-80">Scoprimi · 69 €</span>
        </span>
        <picture>
          <source srcSet="/orso-ai.webp" type="image/webp" />
          <img
            src="/orso-ai.png"
            alt="L'orso MilleStorie con l'intelligenza artificiale"
            width={900}
            height={895}
            className="w-full select-none animate-float drop-shadow-[0_30px_50px_rgba(0,0,0,0.55)] transition-transform duration-500 group-hover:scale-105 group-hover:rotate-[-3deg]"
            draggable={false}
          />
        </picture>
      </Link>

      {/* Telefono e tablet */}
      <Link
        to="/peluche"
        aria-label="Scopri l'orso MilleStorie"
        className="fixed bottom-24 right-3 z-30 block size-24 lg:hidden"
      >
        <picture>
          <source srcSet="/orso-ai.webp" type="image/webp" />
          <img
            src="/orso-ai.png"
            alt=""
            width={900}
            height={895}
            className="size-full select-none object-contain animate-float drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
            draggable={false}
          />
        </picture>
        <span className="absolute -top-1 left-0 rounded-full bg-giallo px-2 py-0.5 text-[10px] font-bold text-primary-foreground shadow">
          69 €
        </span>
      </Link>
    </>
  );
}
