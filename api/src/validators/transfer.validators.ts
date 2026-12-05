import { z } from "zod";

export const transferBody = z
  .object({
    fromAccountId: z.string().regex(/^\d+$/),
    toAccountId: z.string().regex(/^\d+$/),
    amount: z.number().int().positive().max(1_000_000_000),
  })
  .refine((b) => b.fromAccountId !== b.toAccountId, {
    message: "Cannot transfer to the same account",
  });

export const transferHeaders = z.object({
  "idempotency-key": z.string().min(8).max(64),
});