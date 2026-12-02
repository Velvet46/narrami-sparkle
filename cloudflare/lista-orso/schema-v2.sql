-- Aggiunte per la pagina /peluche: contatore visite e richieste di negozi/distributori.
CREATE TABLE IF NOT EXISTS visite_orso (
  giorno TEXT PRIMARY KEY,
  conteggio INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS richieste_rivenditori (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  azienda TEXT NOT NULL,
  referente TEXT NOT NULL,
  email TEXT NOT NULL,
  telefono TEXT,
  citta TEXT,
  tipo TEXT,
  messaggio TEXT,
  origine TEXT
);
