import { Router } from "express";
import { getSettings, updateSettings } from "../controllers/settingsController.js";
import {
  settingsValidationRules,
  handleValidationErrors,
} from "../middleware/validateSettings.js";

const router = Router();

router.get("/", getSettings);
router.put("/", settingsValidationRules, handleValidationErrors, updateSettings);

export default router;
