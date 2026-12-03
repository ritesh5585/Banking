import { Request, Response, NextFunction } from "express";
import { registerUser, LoginUser } from "../services/auth.service.js";
import { findById } from "../repositories/user.repository.js";
import { pool } from "../config/db.js";

export async function register(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const user = await registerUser(req.body);
    res.status(201).json({
      message: "User registered successfully",
      id: user.id,
      email: user.email,
      username: user.username,
    });
  } catch (error) {
    next(error);
  }
}

export async function Login(req: Request, res: Response, next: NextFunction) {
  try {
    const { token, user } = await LoginUser(req.body);
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 3600000,
    });
    res.status(200).json({
      message: "User logged in successfully",
      id: user.id,
      email: user.email,
    });
  } catch (error) {
    next(error);
  }
}

export function logout(req: Request, res: Response) {
  res.clearCookie("token");
  res.status(204).send();
}

export async function getMe(req: Request, res: Response, next: NextFunction) {
  try {
    const user = await findById(res.locals.userId, pool);
    if (!user) throw new Error("User not found");
    res.json(user);
  } catch (error) {
    next(error);
  }
}
