import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useSettings } from "./useSettings.js";
import * as settingsApi from "../services/settingsApi.js";

vi.mock("../services/settingsApi.js", () => ({
  getSettings: vi.fn(),
  updateSettings: vi.fn(),
}));

describe("useSettings", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    settingsApi.getSettings.mockResolvedValue({
      name: "Demo Student",
      email: "demo@example.com",
    });
  });

  it("loads settings on mount", async () => {
    const { result } = renderHook(() => useSettings());

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.form.name).toBe("Demo Student");
    expect(result.current.form.email).toBe("demo@example.com");
  });

  it("prevents submission when password fields are empty", async () => {
    const { result } = renderHook(() => useSettings());

    await waitFor(() => expect(result.current.loading).toBe(false));

    await act(async () => {
      const saved = await result.current.saveSettings();
      expect(saved).toBe(false);
    });

    expect(settingsApi.updateSettings).not.toHaveBeenCalled();
    expect(result.current.fieldErrors.password).toBe("Password is required.");
    expect(result.current.fieldErrors.confirmPassword).toBe(
      "Confirm password is required."
    );
  });

  it("submits valid settings and shows success message", async () => {
    settingsApi.updateSettings.mockResolvedValue({
      name: "Jane Doe",
      email: "jane@example.com",
    });

    const { result } = renderHook(() => useSettings());

    await waitFor(() => expect(result.current.loading).toBe(false));

    act(() => {
      result.current.updateField("name", "Jane Doe");
      result.current.updateField("email", "jane@example.com");
      result.current.updateField("password", "password123");
      result.current.updateField("confirmPassword", "password123");
    });

    await act(async () => {
      const saved = await result.current.saveSettings();
      expect(saved).toBe(true);
    });

    expect(settingsApi.updateSettings).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Jane Doe",
        email: "jane@example.com",
        password: "password123",
        confirmPassword: "password123",
      })
    );
    expect(result.current.success).toBe("Settings saved successfully.");
    expect(result.current.form.password).toBe("");
    expect(result.current.form.confirmPassword).toBe("");
  });

  it("shows validation errors for invalid email and mismatched passwords", async () => {
    const { result } = renderHook(() => useSettings());

    await waitFor(() => expect(result.current.loading).toBe(false));

    act(() => {
      result.current.updateField("name", "Jane Doe");
      result.current.updateField("email", "not-valid");
      result.current.updateField("password", "short");
      result.current.updateField("confirmPassword", "different");
    });

    await act(async () => {
      await result.current.saveSettings();
    });

    expect(result.current.fieldErrors.email).toBe(
      "Please enter a valid email address."
    );
    expect(result.current.fieldErrors.password).toBe(
      "Password must be at least 8 characters."
    );
    expect(result.current.fieldErrors.confirmPassword).toBe(
      "Passwords do not match."
    );
    expect(settingsApi.updateSettings).not.toHaveBeenCalled();
  });
});
