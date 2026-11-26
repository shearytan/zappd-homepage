import nextEnv from "@next/env";
import { Client } from "pg";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const projectDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { loadEnvConfig } = nextEnv;
loadEnvConfig(projectDir);

const connectionString = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!connectionString) {
  console.error("Set DATABASE_URL_UNPOOLED or DATABASE_URL before running the migration.");
  process.exitCode = 1;
} else {
  const migrationPath = resolve(projectDir, "db/migrations/202611260001_waitlist.sql");
  const migration = await readFile(migrationPath, "utf8");
  const client = new Client({ connectionString });

  try {
    await client.connect();
    await client.query("begin");
    await client.query(migration);
    await client.query("commit");
    console.info("Waitlist migration applied.");
  } catch {
    await client.query("rollback").catch(() => undefined);
    console.error("Waitlist migration failed. Check the connection and migration SQL.");
    process.exitCode = 1;
  } finally {
    await client.end().catch(() => undefined);
  }
}
