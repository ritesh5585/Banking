import { Router } from "express";
import { z } from "zod";
import {
  getMe,
  Login,
  logout,
  register,
} from "../controllers/auth.controller.js";
import {
  validate,
  registerSchema,
  loginSchema,
} from "../middleware/validate.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), Login);
router.post("/logout", logout);

router.get("/me", requireAuth, getMe);

export default router;
