import { Router } from "express";
import { validate } from "../middleware/validate.js";
import { requireAuth } from "../middleware/requireAuth.js";
import { idParams, amountBody } from "../validators/account.validators.js";
import {
  deposit,
  getOne,
  list,
  withdraw,
} from "../controllers/account.controller.js";

const router = Router();

router.use(requireAuth);

router.get("/", list);
router.get("/:id", validate(idParams, "params"), getOne);
router.post(
  "/:id/deposit",
  validate(idParams, "params"),
  validate(amountBody, "body"),
  deposit,
);
router.post(
  "/:id/withdraw",
  validate(idParams, "params"),
  validate(amountBody, "body"),
  withdraw,
);

export default router;
