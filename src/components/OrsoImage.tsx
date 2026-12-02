import { useState } from "react";

/**
 * Foto scontornata dell'orso MilleStorie (public/orso-millestorie.webp + .png).
 * piccolo: usa la versione leggera (per l'orso fisso e le miniature).
 * priorita: carica subito (solo per l'immagine principale in alto).
 * Se il file manca mostra un 🧸, così la pagina non si rompe.
 */
export function OrsoImage({
  className = "",
  piccolo = false,
  priorita = false,
}: {
  className?: string;
  piccolo?: boolean;
  priorita?: boolean;
}) {
  const [missing, setMissing] = useState(false);

  if (missing) {
    return (
      <div className={`grid aspect-square place-items-center text-[110px] leading-none ${className}`} aria-hidden>
        🧸
      </div>
    );
  }

  return (
    <picture>
      <source srcSet={piccolo ? "/orso-millestorie-piccolo.webp" : "/orso-millestorie.webp"} type="image/webp" />
      <img
        src="/orso-millestorie.png"
        alt="L'orso MilleStorie, il peluche che racconta storie"
        width={900}
        height={953}
        loading={priorita ? "eager" : "lazy"}
        decoding="async"
        {...(priorita ? { fetchPriority: "high" as const } : {})}
        onError={() => setMissing(true)}
        className={`select-none object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.55)] ${className}`}
        draggable={false}
      />
    </picture>
  );
}
