import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { pool } from "./config/db.js";

const dir = path.resolve("migrations");

await pool.query(`CREATE TABLE IF NOT EXISTS schema_migrations (
  filename TEXT PRIMARY KEY, applied_at TIMESTAMPTZ NOT NULL DEFAULT now())`);

const done = new Set(
  (await pool.query("SELECT filename FROM schema_migrations")).rows.map(
    (r) => r.filename,
  ),
);
const files = (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort();

for (const f of files) {
  if (done.has(f)) continue;
  const sql = await readFile(path.join(dir, f), "utf8");
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query(sql);
    await client.query("INSERT INTO schema_migrations (filename) VALUES ($1)", [
      f,
    ]);
    await client.query("COMMIT");
    console.log("applied", f);
  } catch (e) {
    await client.query("ROLLBACK");
    console.error("failed", f, e);
    process.exitCode = 1;
    break;
  } finally {
    client.release();
  }
}
await pool.end();