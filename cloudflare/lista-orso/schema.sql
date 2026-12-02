CREATE TABLE IF NOT EXISTS lista_attesa_orso (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  nome TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  citta TEXT,
  eta_bambino TEXT,
  consenso INTEGER NOT NULL DEFAULT 0,
  origine TEXT
);
