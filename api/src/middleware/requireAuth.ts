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
    const decoded = jwt.verify(token, config.JWT_SECRET);

    res.locals.user = decoded;
    next();
  } catch (error) {
    throw new AppError(401, "UNAUTHORIZED", "Invalid token");
  }
}
