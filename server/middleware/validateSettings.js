import { body, validationResult } from "express-validator";

const GERMAN_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

export const settingsValidationRules = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ max: 80 })
    .withMessage("Name must be at most 80 characters"),
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Enter a valid email address")
    .normalizeEmail(),
  body("fieldOfStudy")
    .optional({ values: "falsy" })
    .trim()
    .isLength({ max: 120 })
    .withMessage("Field of study must be at most 120 characters"),
  body("preferredCities")
    .optional()
    .isArray({ max: 10 })
    .withMessage("You can select at most 10 cities"),
  body("preferredCities.*")
    .trim()
    .notEmpty()
    .withMessage("City names cannot be empty")
    .isLength({ max: 80 })
    .withMessage("Each city must be at most 80 characters"),
  body("germanLevel")
    .optional()
    .isIn(GERMAN_LEVELS)
    .withMessage("German level must be A1 through C2"),
  body("intakeSemester")
    .optional({ values: "falsy" })
    .trim()
    .isLength({ max: 40 })
    .withMessage("Intake semester must be at most 40 characters"),
  body("emailNotifications").optional().isBoolean(),
  body("deadlineReminders").optional().isBoolean(),
];

export function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: "Validation failed",
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }

  next();
}
