import { Router } from "express";
import { validate } from "../middleware/validate.js";
import { requireAuth } from "../middleware/requireAuth.js";
import {
  transferBody,
  transferHeaders,
} from "../validators/transfer.validators.js";
import * as transferController from "../controllers/transfer.controller.js";

const router = Router();

router.use(requireAuth);

router.post(
  "/",
  validate(transferHeaders, "headers"),
  validate(transferBody, "body"),
  transferController.createTransfer,
);

export default router;
