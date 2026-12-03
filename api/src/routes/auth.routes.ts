import { Router } from "express";
import { z } from "zod";
import { getMe, Login, logout, register } from "../controllers/auth.controller.js";
import { validate } from "../middleware/validate.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

const registerSchema = z.strictObject({
  username: z.string().trim().min(1).max(255),
  email: z.string().trim().email().max(255),
  password: z.string().min(8),
});

const loginSchema = z.strictObject({
  email: z.string().trim().email().max(255),
  password: z.string().min(1),
});

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), Login);
router.post("/logout", logout);

router.get("/me", requireAuth, getMe);

export default router;
