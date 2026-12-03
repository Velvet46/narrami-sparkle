import { useState } from "react";

/* Popup dopo la registrazione: prenotazione senza impegno del peluche.
   Usa lo stesso worker Cloudflare della pagina /peluche: il contatore dei preordini si aggiorna da solo. */
const API = ((import.meta.env.VITE_LISTA_ORSO_URL as string | undefined) || "").replace(/\/+$/, "");

export type DatiPrenotazione = { nome: string; email: string; citta: string };

export function PrenotaOrsoPopup({ dati, onClose }: { dati: DatiPrenotazione; onClose: () => void }) {
  const [stato, setStato] = useState<"domanda" | "invio" | "fatto" | "errore">("domanda");
  const [errore, setErrore] = useState("");

  async function prenota() {
    setStato("invio");
    try {
      if (!API) throw new Error("La prenotazione non è ancora attiva. Riprova dalla pagina del peluche.");
      const res = await fetch(API + "/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome: dati.nome || dati.email, email: dati.email, citta: dati.citta, consenso: true }),
      });
      const j = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !j.ok) throw new Error(j.error || "Qualcosa è andato storto.");
      setStato("fatto");
    } catch (e) {
      setErrore(e instanceof Error ? e.message : "Qualcosa è andato storto.");
      setStato("errore");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 sm:items-center" role="dialog" aria-modal="true">
      <div className="glass-strong w-full max-w-sm rounded-3xl p-6 text-center">
        <div className="text-4xl" aria-hidden="true">🧸</div>
        {stato === "fatto" ? (
          <>
            <h2 className="mt-3 font-display text-xl font-bold">Prenotazione fatta!</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Ti scriviamo a <strong>{dati.email}</strong> appena il peluche Millestorie è disponibile. Poi decidi tu, senza nessun impegno.
            </p>
            <button type="button" onClick={onClose} className="mt-5 w-full rounded-2xl bg-giallo py-3 font-bold text-primary-foreground">
              Perfetto
            </button>
          </>
        ) : (
          <>
            <h2 className="mt-3 font-display text-xl font-bold">Vuoi prenotare il peluche Millestorie?</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              È gratis e senza impegno: ti mandiamo una mail appena è disponibile e decidi tu se acquistarlo.
            </p>
            {stato === "errore" && <p className="mt-3 text-sm text-red-300">{errore}</p>}
            <button type="button" onClick={prenota} disabled={stato === "invio"} className="mt-5 w-full rounded-2xl bg-giallo py-3 font-bold text-primary-foreground disabled:opacity-60">
              {stato === "invio" ? "Prenoto…" : "Sì, prenotalo senza impegno"}
            </button>
            <button type="button" onClick={onClose} className="mt-2 w-full rounded-2xl py-3 text-sm text-muted-foreground">
              No, grazie
            </button>
          </>
        )}
      </div>
    </div>
  );
}
