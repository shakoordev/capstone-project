import { Router } from "express";
import { assessReadiness } from "../controllers/readinessController.js";
import {
  readinessValidationRules,
  handleReadinessValidationErrors,
} from "../middleware/validateReadiness.js";

const router = Router();

router.post(
  "/assess",
  readinessValidationRules,
  handleReadinessValidationErrors,
  assessReadiness
);

export default router;
