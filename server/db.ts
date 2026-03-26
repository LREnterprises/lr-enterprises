import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";
import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";

const { Pool } = pg;

// The server expects DATABASE_URL in the process environment (typically from a root `.env`).
// In this project, some setups store it in `client/.env`; load that as a fallback.
if (!process.env.DATABASE_URL) {
  const clientEnvPath = path.resolve(process.cwd(), "client/.env");
  if (fs.existsSync(clientEnvPath)) {
    dotenv.config({ path: clientEnvPath, quiet: true });
  }
}

if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL must be set. Did you forget to provision a database?",
  );
}

export const pool = new Pool({ connectionString: process.env.DATABASE_URL });
export const db = drizzle(pool, { schema });
