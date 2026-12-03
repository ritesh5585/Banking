import { RequestHandler } from "express";
import { z } from "zod";
import { AppError } from "../errors.js";

export const validate =
  (schema: z.ZodType): RequestHandler =>
  (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return next(new AppError(400, "Validation Error", "Invalid input"));
    }
    req.body = result.data;
    next();
  };
