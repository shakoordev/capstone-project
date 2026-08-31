import { describe, expect, it } from "vitest";
import { isValidEmail, validateSettingsForm } from "./validation.js";

const validForm = {
  name: "Jane Doe",
  email: "jane@example.com",
  password: "password123",
  confirmPassword: "password123",
};

describe("isValidEmail", () => {
  it("returns true for a valid email", () => {
    expect(isValidEmail("user@example.com")).toBe(true);
  });

  it("returns false for an invalid email", () => {
    expect(isValidEmail("not-an-email")).toBe(false);
    expect(isValidEmail("user@")).toBe(false);
    expect(isValidEmail("@domain.com")).toBe(false);
  });

  it("returns false for empty or non-string values", () => {
    expect(isValidEmail("")).toBe(false);
    expect(isValidEmail(null)).toBe(false);
  });
});

describe("validateSettingsForm", () => {
  it("returns no errors for a valid form", () => {
    expect(validateSettingsForm(validForm)).toEqual({});
  });

  it("requires full name", () => {
    const errors = validateSettingsForm({ ...validForm, name: "" });
    expect(errors.name).toBe("Full name is required.");
  });

  it("requires email", () => {
    const errors = validateSettingsForm({ ...validForm, email: "" });
    expect(errors.email).toBe("Email is required.");
  });

  it("validates email format", () => {
    const errors = validateSettingsForm({ ...validForm, email: "invalid" });
    expect(errors.email).toBe("Please enter a valid email address.");
  });

  it("requires password", () => {
    const errors = validateSettingsForm({ ...validForm, password: "" });
    expect(errors.password).toBe("Password is required.");
  });

  it("enforces minimum password length", () => {
    const errors = validateSettingsForm({ ...validForm, password: "short" });
    expect(errors.password).toBe("Password must be at least 8 characters.");
  });

  it("requires confirm password", () => {
    const errors = validateSettingsForm({ ...validForm, confirmPassword: "" });
    expect(errors.confirmPassword).toBe("Confirm password is required.");
  });

  it("requires passwords to match", () => {
    const errors = validateSettingsForm({
      ...validForm,
      confirmPassword: "different123",
    });
    expect(errors.confirmPassword).toBe("Passwords do not match.");
  });

  it("returns multiple errors when several fields are invalid", () => {
    const errors = validateSettingsForm({
      name: "",
      email: "bad",
      password: "abc",
      confirmPassword: "xyz",
    });
    expect(errors.name).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.password).toBeDefined();
    expect(errors.confirmPassword).toBeDefined();
  });
});
