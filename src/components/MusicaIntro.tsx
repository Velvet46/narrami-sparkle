import { Music, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const FILE = "/musica-millestorie.mp3";
const VOLUME = 0.35;

function leggi(chiave: string, store: "local" | "session") {
  try {
    return (store === "local" ? localStorage : sessionStorage).getItem(chiave);
  } catch {
    return null;
  }
}
function scrivi(chiave: string, valore: string, store: "local" | "session") {
  try {
    (store === "local" ? localStorage : sessionStorage).setItem(chiave, valore);
  } catch {
    /* niente */
  }
}

/**
 * Musica di intro della home.
 * Prova a partire subito e va in loop. Se il browser blocca l'audio automatico,
 * parte al primo tocco/clic/tasto. Il pulsante in basso a sinistra la spegne o la fa ripartire.
 * Se l'utente la spegne, resta spenta anche le volte dopo.
 */
export function MusicaIntro() {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [suona, setSuona] = useState(false);
  const [montato, setMontato] = useState(false);

  useEffect(() => {
    setMontato(true);
    const a = new Audio(FILE);
    a.volume = VOLUME;
    a.preload = "auto";
    a.loop = true;
    a.onplay = () => setSuona(true);
    a.onpause = () => setSuona(false);
    a.onended = () => setSuona(false);
    audio.current = a;

    if (leggi("musica-orso", "local") === "off") return () => a.pause();

    // prova a partire subito; se il browser lo blocca, parte al primo tocco/clic/tasto
    const eventi = ["pointerdown", "keydown", "touchstart"] as const;
    const rimuovi = () => eventi.forEach((e) => window.removeEventListener(e, avvia));
    const avvia = () => {
      rimuovi();
      if (a.paused) a.play().catch(() => {});
    };
    a.play()
      .then(rimuovi)
      .catch(() => {});
    eventi.forEach((e) => window.addEventListener(e, avvia, { passive: true }));
    return () => {
      rimuovi();
      a.pause();
    };
  }, []);

  const cambia = (e: React.MouseEvent) => {
    e.stopPropagation();
    const a = audio.current;
    if (!a) return;
    if (suona) {
      a.pause();
      scrivi("musica-orso", "off", "local");
    } else {
      scrivi("musica-orso", "on", "local");
      a.play().catch(() => {});
    }
  };

  if (!montato) return null;

  // nel body, così sta sopra la barra di navigazione in basso
  return createPortal(
    <button
      type="button"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={cambia}
      aria-label={suona ? "Spegni la musica" : "Accendi la musica"}
      className="fixed bottom-24 left-3 z-50 flex items-center gap-2 rounded-full border border-white/10 bg-notte/70 px-3 py-2 text-xs font-bold backdrop-blur-xl transition-transform hover:scale-105 xl:bottom-6 xl:left-6"
    >
      {suona ? (
        <>
          <span className="flex h-4 items-end gap-0.5" aria-hidden>
            {[0, 1, 2].map((i) => (
              <span key={i} className="w-1 animate-pulse rounded-full bg-giallo" style={{ height: `${8 + i * 4}px`, animationDelay: `${i * 0.2}s` }} />
            ))}
          </span>
          Musica
        </>
      ) : (
        <>
          {leggi("musica-orso", "local") === "off" ? <VolumeX className="size-4" /> : <Music className="size-4 text-giallo" />}
          Musica
        </>
      )}
    </button>,
    document.body,
  );
}
