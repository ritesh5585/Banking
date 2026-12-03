import argon2 from "argon2";
import jwt from "jsonwebtoken";
import { withTx } from "../config/db.js";
import {
  findByEmail,
  insertAccount,
  insertUser,
} from "../repositories/user.repository.js";
import { AppError } from "../errors.js";
import { config } from "../config/config.js";

export async function registerUser(data: {
  username: string;
  email: string;
  password: string;
}) {
  const passwordHash = await argon2.hash(data.password);
  try {
    const user = await withTx(async (db) => {
      const newUser = await insertUser(db, {
        username: data.username,
        email: data.email,
        password: passwordHash,
      });
      await insertAccount(db, newUser.id);
      return newUser;
    });
    return user;
  } catch (error: any) {
    if (error.code === "23505") {
      throw new AppError(409, "EMAIL_EXISTS", "Email already registered");
    }
    throw error;
  }
}

export async function LoginUser(data: { email: string; password: string }) {
  const user = await findByEmail(
    await (
      await import("../config/db.js")
    ).pool,
    data.email,
  );

  if (!user)
    throw new AppError(401, "INVALID_CREDENTIALS", "Invalid email or password");

  const isPasswordValid = await argon2.verify(
    user.password_hash,
    data.password,
  );
  if (!isPasswordValid)
    throw new AppError(401, "INVALID_CREDENTIALS", "Invalid email or password");

  const token = jwt.sign({ role: "user" }, config.JWT_SECRET, {
    subject: String(user.id),
    expiresIn: "1h",
    algorithm: "HS256",
  });
  return { token, user };
}
