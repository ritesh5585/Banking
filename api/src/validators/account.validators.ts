import { z } from "zod";

export const idParams = z.object({
  id: z.string().regex(/^\d+$/, "Invalid ID format"),
});

export const amountBody = z.object({
  amount: z
    .number()
    .positive()
    .int()
    .max(1000000, "Amount must be less than or equal to 1,000,000"),
});
