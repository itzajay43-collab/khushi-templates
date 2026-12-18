
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required");
}

const globalForDb = globalThis as typeof globalThis & {
  __khushiPostgresPool?: Pool;
};

function createPool() {
  return new Pool({
    connectionString: databaseUrl,
    max: 3,
    min: 0,
    idleTimeoutMillis: 10000,
    connectionTimeoutMillis: 10000,
    allowExitOnIdle: true,
  });
}

export const pool =
  globalForDb.__khushiPostgresPool ?? createPool();

globalForDb.__khushiPostgresPool = pool;

export const db = drizzle(pool);
