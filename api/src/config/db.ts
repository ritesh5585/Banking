import pg from "pg";
import { config } from "./config.js";

export const pool = new pg.Pool({
  connectionString: config.DATABASE_URL,
});

export const query = <T extends pg.QueryResultRow>(
  text: string,
  params?: unknown[],
) => pool.query<T>(text, params);

export type Db = Pick<pg.Pool, "query">;

export async function withTx<T>(
  fn: (db: pg.PoolClient) => Promise<T>,
): Promise<T> {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await fn(client);
    await client.query("COMMIT");
    return result;
  } catch (e) {
    await client.query("ROLLBACK");
    throw e;
  } finally {
    client.release();
  }
}
