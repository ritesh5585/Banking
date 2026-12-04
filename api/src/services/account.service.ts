import { withTx } from "../config/db.js";
import { AppError } from "../errors.js";
import {
  addToBalance,
  findOwned,
  listByUser,
} from "../repositories/account.repository.js";
import { insertEntry } from "../repositories/ledger.repository.js";

export async function getAccounts(userId: string) {
  return await listByUser((await import("../config/db.js")).pool, userId);
}

export async function getAccount(userId: string, accountId: string) {
  const account = await findOwned(
    (await import("../config/db.js")).pool,
    accountId,
    userId,
  );
  if (!account) throw new AppError(404, "NOT_FOUND", "Account not found");
  return account;
}

export async function deposit(
  userId: string,
  accountId: string,
  amount: number,
) {
  return await withTx(async (db) => {
    const account = await findOwned(db, accountId, userId, true);
    if (!account) throw new AppError(404, "NOT_FOUND", "Account not found");

    const newBalance = await addToBalance(db, accountId, amount);

    await insertEntry(db, { accountId, amount, type: "deposit" });
    return { balance: newBalance };
  });
}

export async function withdraw(
  userId: string,
  accountId: string,
  amount: number,
) {
  return await withTx(async (db) => {
    const account = await findOwned(db, accountId, userId, true);
    if (!account) throw new AppError(404, "NOT_FOUND", "Account not found");

    if (BigInt(account.balance) < BigInt(amount))
      throw new AppError(422, "INSUFFICIENT_FUNDS", "Insufficient balance");

    const newBalance = await addToBalance(db, accountId, -amount);

    await insertEntry(db, { accountId, amount, type: "withdrawal" });

    return { balance: newBalance };
  });
}
