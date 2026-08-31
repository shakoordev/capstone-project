import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import SettingsForm from "./SettingsForm.jsx";

const emptyForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

function renderForm(overrides = {}) {
  const props = {
    form: emptyForm,
    fieldErrors: {},
    saving: false,
    error: "",
    success: "",
    onFieldChange: vi.fn(),
    onSubmit: vi.fn((e) => e.preventDefault()),
    ...overrides,
  };

  render(<SettingsForm {...props} />);
  return props;
}

describe("SettingsForm", () => {
  it("renders all required fields with associated labels", () => {
    renderForm();

    expect(screen.getByLabelText("Full Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(screen.getByLabelText("Confirm Password")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Save Settings" })
    ).toBeInTheDocument();
  });

  it("uses appropriate input types and autocomplete attributes", () => {
    renderForm();

    expect(screen.getByLabelText("Full Name")).toHaveAttribute("type", "text");
    expect(screen.getByLabelText("Full Name")).toHaveAttribute(
      "autocomplete",
      "name"
    );
    expect(screen.getByLabelText("Email")).toHaveAttribute("type", "email");
    expect(screen.getByLabelText("Email")).toHaveAttribute(
      "autocomplete",
      "email"
    );
    expect(screen.getByLabelText("Password")).toHaveAttribute(
      "type",
      "password"
    );
    expect(screen.getByLabelText("Password")).toHaveAttribute(
      "autocomplete",
      "new-password"
    );
    expect(screen.getByLabelText("Confirm Password")).toHaveAttribute(
      "type",
      "password"
    );
  });

  it("displays field errors associated with their inputs", () => {
    renderForm({
      fieldErrors: {
        email: "Please enter a valid email address.",
        password: "Password must be at least 8 characters.",
        confirmPassword: "Passwords do not match.",
      },
    });

    const emailInput = screen.getByLabelText("Email");
    const passwordInput = screen.getByLabelText("Password");
    const confirmInput = screen.getByLabelText("Confirm Password");

    expect(
      screen.getByText("Please enter a valid email address.")
    ).toHaveAttribute("id", "email-error");
    expect(
      screen.getByText("Password must be at least 8 characters.")
    ).toHaveAttribute("id", "password-error");
    expect(screen.getByText("Passwords do not match.")).toHaveAttribute(
      "id",
      "confirmPassword-error"
    );

    expect(emailInput).toHaveAttribute("aria-invalid", "true");
    expect(emailInput).toHaveAttribute("aria-describedby", "email-error");
    expect(passwordInput).toHaveAttribute("aria-invalid", "true");
    expect(confirmInput).toHaveAttribute("aria-invalid", "true");
  });

  it("displays success message after submission", () => {
    renderForm({ success: "Settings saved successfully." });
    expect(screen.getByRole("status")).toHaveTextContent(
      "Settings saved successfully."
    );
  });

  it("calls onFieldChange when a field is edited", async () => {
    const user = userEvent.setup();
    const props = renderForm();

    await user.type(screen.getByLabelText("Full Name"), "A");
    expect(props.onFieldChange).toHaveBeenCalled();
  });

  it("calls onSubmit when the form is submitted", async () => {
    const user = userEvent.setup();
    const props = renderForm();

    await user.click(screen.getByRole("button", { name: "Save Settings" }));
    expect(props.onSubmit).toHaveBeenCalled();
  });

  it("disables submit button while saving", () => {
    renderForm({ saving: true });
    expect(screen.getByRole("button", { name: "Saving…" })).toBeDisabled();
  });
});
