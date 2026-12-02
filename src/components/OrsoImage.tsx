import { useState } from "react";

/**
 * Foto scontornata dell'orso MilleStorie (PNG trasparente in public/orso-millestorie.webp + .png).
 * Finché il file non c'è, mostra un 🧸 al suo posto, così la pagina non si rompe.
 */
export function OrsoImage({ className = "" }: { className?: string }) {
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
      <source srcSet="/orso-millestorie.webp" type="image/webp" />
      <img
        src="/orso-millestorie.png"
        alt="L'orso MilleStorie, il peluche che racconta storie"
        width={700}
        height={740}
        onError={() => setMissing(true)}
        className={`select-none object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.55)] ${className}`}
        draggable={false}
      />
    </picture>
  );
}
