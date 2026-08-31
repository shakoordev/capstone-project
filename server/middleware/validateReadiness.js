import { body, validationResult } from "express-validator";

const LEVELS = ["none", "a1", "a2", "b1", "b2", "c1", "c2", "native"];
const DEGREE_LEVELS = ["Bachelor", "Master"];
const YES_NO = ["yes", "no"];

export const readinessValidationRules = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required.")
    .isLength({ max: 80 })
    .withMessage("Name must be at most 80 characters."),
  body("degreeLevel")
    .trim()
    .notEmpty()
    .withMessage("Degree level is required.")
    .isIn(DEGREE_LEVELS)
    .withMessage("Degree level must be Bachelor or Master."),
  body("fieldOfStudy")
    .trim()
    .notEmpty()
    .withMessage("Field of study is required.")
    .isLength({ max: 120 })
    .withMessage("Field of study must be at most 120 characters."),
  body("gpa")
    .trim()
    .notEmpty()
    .withMessage("GPA is required.")
    .isFloat({ min: 0, max: 10 })
    .withMessage("GPA must be a number between 0 and 10."),
  body("englishLevel")
    .trim()
    .notEmpty()
    .withMessage("English level is required.")
    .custom((value) => LEVELS.includes(value.toLowerCase()))
    .withMessage("Please select a valid English level."),
  body("germanLevel")
    .trim()
    .notEmpty()
    .withMessage("German level is required.")
    .custom((value) => LEVELS.includes(value.toLowerCase()))
    .withMessage("Please select a valid German level."),
  body("targetIntake")
    .trim()
    .notEmpty()
    .withMessage("Target intake is required.")
    .isLength({ max: 60 })
    .withMessage("Target intake must be at most 60 characters."),
  body("apsCertificate")
    .trim()
    .notEmpty()
    .withMessage("APS certificate status is required.")
    .isIn(YES_NO)
    .withMessage("APS certificate must be yes or no."),
  body("ielts")
    .trim()
    .notEmpty()
    .withMessage("IELTS status is required.")
    .isIn(YES_NO)
    .withMessage("IELTS must be yes or no."),
];

export function handleReadinessValidationErrors(req, res, next) {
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
