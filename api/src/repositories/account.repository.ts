import { Db } from "../config/db.js";

export async function listByUser(db: Db, userId: string) {
  const res = await db.query(
    `SELECT id, balance FROM accounts WHERE user_id = $1`,
    [userId],
  );
  return res.rows;
}

export async function findOwned(
  db: Db,
  id: string,
  userId: string,
  lock = false,
) {
  const lockQuery = lock ? "FOR UPDATE" : "";
  const res = await db.query(
    `SELECT * FROM accounts WHERE id = $1 AND user_id = $2 ${lockQuery}`,
    [id, userId],
  );
  return res.rows[0] || null;
}

export async function addToBalance(db: Db, id: string, delta: number) {
  const res = await db.query(
    `UPDATE accounts SET balance = balance + $2 WHERE id = $1 RETURNING balance`,
    [id, delta],
  );
  return res.rows[0].balance;
}
