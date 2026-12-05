import { withTx } from "../config/db.js";
import { AppError } from "../errors.js";
import * as transferRepo from "../repositories/transfer.repository.js";
import * as accountRepo from "../repositories/account.repository.js";
import * as ledgerRepo from "../repositories/ledger.repository.js";

export async function transfer(
  userId: string,
  key: string,
  data: { fromAccountId: string; toAccountId: string; amount: number },
) {
  return await withTx(async (db) => {
    const transferId = await transferRepo.claim(db, {
      userId,
      key,
      from: data.fromAccountId,
      to: data.toAccountId,
      amount: data.amount,
    });

    if (!transferId) {
      const existing = await transferRepo.findByKey(db, userId, key);
      if (!existing)
        throw new AppError(
          500,
          "UNKNOWN",
          "Claim failed but no existing found",
        );

      if (
        existing.amount !== data.amount ||
        String(existing.from_account) !== data.fromAccountId ||
        String(existing.to_account) !== data.toAccountId
      ) {
        throw new AppError(
          409,
          "IDEMPOTENCY_KEY_REUSED",
          "Same key used with different parameters",
        );
      }
      return { transferId: existing.id, replay: true };
    }

    const accounts = await transferRepo.lockAccounts(db, [
      data.fromAccountId,
      data.toAccountId,
    ]);
    if (accounts.length !== 2)
      throw new AppError(404, "NOT_FOUND", "One or both accounts not found");

    const fromAccount = accounts.find(
      (a) => String(a.id) === data.fromAccountId,
    );
    const toAccount = accounts.find((a) => String(a.id) === data.toAccountId);

    if (String(fromAccount?.user_id) !== userId) {
      throw new AppError(404, "NOT_FOUND", "Account not found"); // IDOR protection
    }

    if (BigInt(fromAccount.balance) < BigInt(data.amount)) {
      throw new AppError(422, "INSUFFICIENT_FUNDS", "Insufficient balance");
    }

    await accountRepo.addToBalance(db, data.fromAccountId, -data.amount);
    await accountRepo.addToBalance(db, data.toAccountId, data.amount);

    await ledgerRepo.insertEntry(db, {
      accountId: data.fromAccountId,
      amount: data.amount,
      type: "transfer_out",
      transferId,
    });
    await ledgerRepo.insertEntry(db, {
      accountId: data.toAccountId,
      amount: data.amount,
      type: "transfer_in",
      transferId,
    });

    return { transferId, replay: false };
  });
}
