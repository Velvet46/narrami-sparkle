/**
 * Negozi dove si trova l'orso MilleStorie (store locator della pagina /peluche).
 * Per aggiungere un negozio copia una riga come questa dentro la lista:
 *   { nome: "Giocattoli Rossi", indirizzo: "Via Roma 1", citta: "Milano", provincia: "MI", tipo: "Giocattoli", telefono: "02 1234567" },
 */
export type Negozio = {
  nome: string;
  indirizzo: string;
  citta: string;
  provincia: string;
  tipo: "Giocattoli" | "Puericultura" | "Online";
  telefono?: string;
  sito?: string;
};

export const NEGOZI: Negozio[] = [];
