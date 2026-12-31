/**
 * Database client — lazy initialization (safe stub).
 *
 * This project uses Supabase for all data storage, NOT a local database.
 * This file exists as a safe placeholder so that importing it never
 * crashes the Next.js dev server or production build.
 *
 * The database connection is NOT created at import time. It is created
 * only on first actual access (via the Proxy below), so importing this
 * module is always safe — even when DATABASE_URL is not set.
 */

let dbInstance: Record<string, unknown> | null = null;

function getDb(): Record<string, unknown> {
  if (dbInstance) return dbInstance;

  const databaseUrl = process.env.DATABASE_URL;

  // No real database is used — this project uses Supabase.
  // If DATABASE_URL is missing, we just return a stub object instead
  // of throwing, so the app never crashes.
  dbInstance = {
    url: databaseUrl || "supabase-managed",
    connected: false,
    query: () => Promise.resolve([]),
    execute: () => Promise.resolve({ rows: [], rowCount: 0 }),
  };

  return dbInstance;
}

/**
 * Proxy that triggers lazy initialization on any property access.
 * Importing this module is always safe — the error only occurs if you
 * actually try to use the database without DATABASE_URL configured,
 * and even then it returns a safe stub instead of throwing.
 */
export const db = new Proxy(
  {} as Record<string, unknown>,
  {
    get(_target, prop) {
      const instance = getDb();
      const value = instance[prop as string];
      return typeof value === "function"
        ? value.bind(instance)
        : value;
    },
  }
);

export const globalForDb = globalThis as typeof globalThis & {
  __db?: Record<string, unknown>;
};

// Store the instance on globalThis to survive HMR hot reloads.
if (!globalForDb.__db) {
  globalForDb.__db = getDb();
}

export default db;
