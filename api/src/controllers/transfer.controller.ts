import type { Request, Response, NextFunction } from "express";
import * as transferService from "../services/transfer.service.js";

export async function createTransfer(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const key = req.headers["idempotency-key"] as string;
    const result = await transferService.transfer(
      res.locals.userId,
      key,
      req.body,
    );

    const status = result.replay ? 200 : 201;
    res.status(status).json(result);
  } catch (error) {
    next(error);
  }
}
