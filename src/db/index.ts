import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const globalForDb = globalThis as typeof globalThis & {
  __desmiDrizzleDb?: ReturnType<typeof drizzle>;
};

export function getDb() {
  const databaseUrl = process.env.DATABASE_URL?.trim();

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required to use the database");
  }

  if (globalForDb.__desmiDrizzleDb) return globalForDb.__desmiDrizzleDb;

  const pool = new Pool({ connectionString: databaseUrl });
  const db = drizzle(pool);

  globalForDb.__desmiDrizzleDb = db;
  return db;
}
