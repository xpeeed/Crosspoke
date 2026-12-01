CREATE TABLE crosspoke_rooms (id TEXT PRIMARY KEY NOT NULL, state TEXT NOT NULL, revision INTEGER NOT NULL DEFAULT 0, expires INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE crosspoke_commands (room TEXT NOT NULL, actor TEXT NOT NULL, id TEXT NOT NULL, digest TEXT NOT NULL, revision INTEGER NOT NULL, PRIMARY KEY(room,actor,id));
--> statement-breakpoint
CREATE TABLE crosspoke_presence (room TEXT NOT NULL, actor TEXT NOT NULL, seen INTEGER NOT NULL, PRIMARY KEY(room,actor));
--> statement-breakpoint
CREATE TABLE crosspoke_limits (key TEXT PRIMARY KEY NOT NULL, count INTEGER NOT NULL, expires INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX crosspoke_rooms_expiry ON crosspoke_rooms(expires);
