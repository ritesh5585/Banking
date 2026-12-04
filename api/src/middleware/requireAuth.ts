import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { config } from "../config/config.js";
import { AppError } from "../errors.js";

export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const token = req.cookies?.token;
  if (!token) throw new AppError(401, "UNAUTHORIZED", "No token provided");

  try {
    const decoded = jwt.verify(token, config.JWT_SECRET, {
      algorithms: ["HS256"],
    });
    if (typeof decoded !== "object" || typeof decoded.sub !== "string") {
      throw new AppError(401, "UNAUTHORIZED", "Invalid token");
    }

    res.locals.user = decoded;
    res.locals.userId = decoded.sub;
    next();
  } catch (error) {
    throw new AppError(401, "UNAUTHORIZED", "Invalid token");
  }
}
