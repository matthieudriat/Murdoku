CREATE TABLE IF NOT EXISTS profiles (id TEXT PRIMARY KEY, session TEXT NOT NULL, name TEXT NOT NULL COLLATE NOCASE UNIQUE);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS puzzles (id TEXT PRIMARY KEY, session TEXT NOT NULL, data TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS attempts (
  id TEXT PRIMARY KEY,
  player TEXT NOT NULL REFERENCES profiles(id),
  puzzle TEXT NOT NULL,
  cells TEXT NOT NULL,
  elapsed INTEGER NOT NULL DEFAULT 0,
  started INTEGER,
  helped INTEGER NOT NULL DEFAULT 0,
  finished INTEGER,
  revision INTEGER NOT NULL DEFAULT 0
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS one_active_attempt ON attempts(player,puzzle) WHERE finished IS NULL;
