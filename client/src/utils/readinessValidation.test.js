import { describe, expect, it } from "vitest";
import { validateReadinessForm } from "./readinessValidation.js";

const validForm = {
  name: "Alex Student",
  degreeLevel: "Master",
  fieldOfStudy: "Computer Science",
  gpa: "3.2",
  englishLevel: "c1",
  germanLevel: "b1",
  targetIntake: "Winter 2026",
  apsCertificate: "yes",
  ielts: "yes",
};

describe("validateReadinessForm", () => {
  it("returns no errors for a valid form", () => {
    expect(validateReadinessForm(validForm)).toEqual({});
  });

  it("requires name and valid GPA", () => {
    const errors = validateReadinessForm({
      ...validForm,
      name: "",
      gpa: "12",
    });

    expect(errors.name).toBeTruthy();
    expect(errors.gpa).toBeTruthy();
  });

  it("requires yes/no document fields", () => {
    const errors = validateReadinessForm({
      ...validForm,
      apsCertificate: "",
      ielts: "",
    });

    expect(errors.apsCertificate).toBeTruthy();
    expect(errors.ielts).toBeTruthy();
  });
});
