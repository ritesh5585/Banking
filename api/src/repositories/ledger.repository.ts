import { Db } from "../config/db.js";

export async function insertEntry(
  db: Db,
  data: {
    accountId: string;
    amount: number;
    type: "deposit" | "withdrawal" | "transfer_in" | "transfer_out";
  },
) {
  await db.query(
    `INSERT INTO ledger_entries (account_id, amount, type) VALUES ($1, $2, $3)`,
    [data.accountId, data.amount, data.type],
  );
}
