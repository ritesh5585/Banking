import { Request, Response, NextFunction } from "express";
import {
  getAccounts,
  getAccount,
  deposit as depositFunds,
  withdraw as withdrawFunds,
} from "../services/account.service.js";
import { AppError } from "../errors.js";

function getAccountId(req: Request): string | undefined {
  const accountId = req.params.id ?? req.params.Id;
  return typeof accountId === "string" ? accountId : undefined;
}

function requireAccountId(
  req: Request,
  next: NextFunction,
): string | undefined {
  const accountId = getAccountId(req);
  if (!accountId) {
    next(new AppError(400, "VALIDATION", "Invalid account ID"));
  }
  return accountId;
}

export async function list(req: Request, res: Response, next: NextFunction) {
  try {
    const account = await getAccounts(res.locals.userId);
    res.json(account);
  } catch (error) {
    next(error);
  }
}

export async function getOne(req: Request, res: Response, next: NextFunction) {
  try {
    const accountId = requireAccountId(req, next);
    if (!accountId) return;

    const account = await getAccount(res.locals.userId, accountId);
    res.json(account);
  } catch (error) {
    next(error);
  }
}

export async function deposit(req: Request, res: Response, next: NextFunction) {
  try {
    const accountId = requireAccountId(req, next);
    if (!accountId) return;

    const result = await depositFunds(
      res.locals.userId,
      accountId,
      req.body.amount,
    );
    res.json(result);
  } catch (error) {
    next(error);
  }
}

export async function withdraw(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const accountId = requireAccountId(req, next);
    if (!accountId) return;

    const result = await withdrawFunds(
      res.locals.userId,
      accountId,
      req.body.amount,
    );
    res.json(result);
  } catch (error) {
    next(error);
  }
}