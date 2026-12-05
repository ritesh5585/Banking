import { Db } from "../config/db.js";

export async function claim(
  db: Db,
  data: {
    userId: string;
    key: string;
    from: string;
    to: string;
    amount: number;
  },
) {

  const query = `
    INSERT INTO transfers (user_id, idempotency_key, from_account, to_account, amount)
    VALUES ($1, $2, $3, $4, $5)
    ON CONFLICT (user_id, idempotency_key) DO NOTHING
    RETURNING id
  `;
  const res = await db.query(query, [
    data.userId,
    data.key,
    data.from,
    data.to,
    data.amount,
  ]);
  return res.rows[0]?.id || null;
}

export async function findByKey(db: Db, userId: string, key: string) {
  const res = await db.query(
    `SELECT * FROM transfers WHERE user_id = $1 AND idempotency_key = $2`,
    [userId, key],
  );
  return res.rows[0] || null;
}

export async function lockAccounts(db: Db, ids: string[]) {
  const query = `
    SELECT id, user_id, balance 
    FROM accounts 
    WHERE id = ANY($1::bigint[]) 
    ORDER BY id 
    FOR UPDATE
  `;
  const res = await db.query(query, [ids]);
  return res.rows;
}
