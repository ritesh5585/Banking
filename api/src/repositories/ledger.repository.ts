import { Db } from "../config/db.js";

export async function insertEntry(
  db: Db,
  data: {
    accountId: string;
    amount: number;
    type: "deposit" | "withdrawal" | "transfer_in" | "transfer_out";
    transferId?: string | number;
  },
) {
  await db.query(
    `INSERT INTO ledger_entries (account_id, amount, type, transfer_id)
     VALUES ($1, $2, $3, $4)`,
    [data.accountId, data.amount, data.type, data.transferId ?? null],
  );
}
