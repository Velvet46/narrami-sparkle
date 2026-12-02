import { useRouterState } from "@tanstack/react-router";
import { Music, VolumeX } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const FILE = "/musica-millestorie.mp3";
const VOLUME = 0.35;

/** Pagine dove la musica si ferma da sola, perché c'è la voce che racconta o il microfono. */
const PAGINE_SENZA_MUSICA = ["/ascolta", "/parla", "/test-audio", "/genera"];

function leggi(chiave: string) {
  try {
    return localStorage.getItem(chiave);
  } catch {
    return null;
  }
}
function scrivi(chiave: string, valore: string) {
  try {
    localStorage.setItem(chiave, valore);
  } catch {
    /* niente */
  }
}

/* Un solo lettore per tutto il sito: continua a suonare quando si cambia pagina. */
let lettore: HTMLAudioElement | null = null;
const ascoltatori = new Set<(suona: boolean) => void>();
function getLettore() {
  if (!lettore) {
    lettore = new Audio(FILE);
    lettore.volume = VOLUME;
    lettore.loop = true;
    lettore.preload = "auto";
    const avvisa = () => ascoltatori.forEach((f) => f(!lettore!.paused));
    lettore.addEventListener("play", avvisa);
    lettore.addEventListener("pause", avvisa);
  }
  return lettore;
}

let avviata = false;
/** Prova a partire subito; se il browser blocca l'audio automatico, parte al primo tocco/clic/tasto. */
function avviaUnaVolta() {
  if (avviata || leggi("musica-orso") === "off") return;
  avviata = true;
  const a = getLettore();
  const eventi = ["pointerdown", "keydown", "touchstart"] as const;
  const rimuovi = () => eventi.forEach((e) => window.removeEventListener(e, avvia));
  const avvia = () => {
    rimuovi();
    if (a.paused && !pausaPerPagina && leggi("musica-orso") !== "off") a.play().catch(() => {});
  };
  eventi.forEach((e) => window.addEventListener(e, avvia, { passive: true }));
  if (!pausaPerPagina) a.play().then(rimuovi).catch(() => {});
}

let pausaPerPagina = false;

/**
 * Musica di MilleStorie: parte appena si entra nel sito, va in loop e continua
 * cambiando pagina. Si ferma da sola nelle pagine con la voce (vedi PAGINE_SENZA_MUSICA).
 * Il pulsante "Musica" in basso a sinistra la spegne o la riaccende (la scelta viene ricordata).
 */
export function MusicaIntro() {
  const [suona, setSuona] = useState(false);
  const [montato, setMontato] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const nascosta = PAGINE_SENZA_MUSICA.some((p) => pathname.startsWith(p));

  useEffect(() => {
    setMontato(true);
    const a = getLettore();
    setSuona(!a.paused);
    ascoltatori.add(setSuona);
    avviaUnaVolta();
    return () => {
      ascoltatori.delete(setSuona);
    };
  }, []);

  // pagine con la voce: pausa; uscendo riparte se era accesa
  useEffect(() => {
    const a = getLettore();
    if (nascosta) {
      if (!a.paused) {
        pausaPerPagina = true;
        a.pause();
      }
    } else if (pausaPerPagina) {
      pausaPerPagina = false;
      if (leggi("musica-orso") !== "off") a.play().catch(() => {});
    }
  }, [nascosta]);

  const cambia = (e: React.MouseEvent) => {
    e.stopPropagation();
    const a = getLettore();
    if (!a.paused) {
      a.pause();
      scrivi("musica-orso", "off");
    } else {
      scrivi("musica-orso", "on");
      a.play().catch(() => {});
    }
  };

  if (!montato || nascosta) return null;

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
        <span className="flex h-4 items-end gap-0.5" aria-hidden>
          {[0, 1, 2].map((i) => (
            <span key={i} className="w-1 animate-pulse rounded-full bg-giallo" style={{ height: `${8 + i * 4}px`, animationDelay: `${i * 0.2}s` }} />
          ))}
        </span>
      ) : leggi("musica-orso") === "off" ? (
        <VolumeX className="size-4" />
      ) : (
        <Music className="size-4 text-giallo" />
      )}
      Musica
    </button>,
    document.body,
  );
}
