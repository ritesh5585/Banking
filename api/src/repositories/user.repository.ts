import { Db } from "../config/db.js";

export async function insertUser(
  db: Db,
  data: { username: string; email: string; password: string },
) {
  const query = `
    INSERT INTO users (username, email, password_hash)
    VALUES ($1, $2, $3)
    RETURNING id, username, email;
    `;
  const result = await db.query(query, [
    data.username,
    data.email,
    data.password,
  ]);
  return result.rows[0];
}

export async function findByEmail(db: Db, email: string) {
  const result = await db.query(
    `SELECT * FROM users WHERE lower(email) = lower($1)`,
    [email],
  );
  return result.rows[0] || null;
}

export async function findById(id: string, db: Db) {
  const result = await db.query(
    `
    SELECT id, username, email FROM users WHERE id = $1
    `,
    [id],
  );
  return result.rows[0] || null;
}

export async function insertAccount(db: Db, userId: string) {
  const result = await db.query(
    `
        INSERT INTO accounts (user_id, balance) VALUES ($1, 0) RETURNING id
        `,
    [userId],
  );
  return result.rows[0];
}
