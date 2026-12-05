import type { RequestHandler } from "express";
import { z } from "zod";
import { AppError } from "../errors.js";

export const validate =
  (
    schema: z.ZodType,
    source: "body" | "query" | "params" | "headers" = "body",
  ): RequestHandler =>
  (req, res, next) => {
    const result = schema.safeParse(req[source]);

    if (!result.success) {
      console.log(`Validation Error in ${source}:`, result.error.format());
      return next(new AppError(400, "VALIDATION", "Invalid input"));
    }

    Object.assign(req[source], result.data);
    if (source === "body") {
      req.body = result.data;
    }
    next();
  };

export const registerSchema = z.strictObject({
  username: z.string().trim().min(1).max(255),
  email: z.string().trim().email().max(255),
  password: z.string().min(8),
});

export const loginSchema = z.strictObject({
  email: z.string().trim().email().max(255),
  password: z.string().min(1),
});
