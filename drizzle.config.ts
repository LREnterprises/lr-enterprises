import { defineConfig } from "drizzle-kit";
import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";

// Drizzle runs outside the app entrypoint, so `dotenv/config` from the server
// doesn't apply here. Load env from a root `.env` or fall back to `client/.env`.
if (!process.env.DATABASE_URL) {
  const rootEnvPath = path.resolve(process.cwd(), ".env");
  const clientEnvPath = path.resolve(process.cwd(), "client/.env");

  if (fs.existsSync(rootEnvPath)) dotenv.config({ path: rootEnvPath, quiet: true });
  if (!process.env.DATABASE_URL && fs.existsSync(clientEnvPath)) {
    dotenv.config({ path: clientEnvPath, quiet: true });
  }
}

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL, ensure the database is provisioned");
}

export default defineConfig({
  out: "./migrations",
  schema: "./shared/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});
