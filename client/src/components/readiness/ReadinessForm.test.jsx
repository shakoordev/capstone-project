import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import ReadinessForm from "./ReadinessForm.jsx";

const emptyForm = {
  name: "",
  degreeLevel: "",
  fieldOfStudy: "",
  gpa: "",
  englishLevel: "",
  germanLevel: "",
  targetIntake: "",
  apsCertificate: "",
  ielts: "",
};

function renderForm(overrides = {}) {
  const props = {
    form: emptyForm,
    fieldErrors: {},
    loading: false,
    error: "",
    onFieldChange: vi.fn(),
    onSubmit: vi.fn((e) => e.preventDefault()),
    ...overrides,
  };

  render(<ReadinessForm {...props} />);
  return props;
}

describe("ReadinessForm", () => {
  it("renders all required fields with labels", () => {
    renderForm();

    expect(screen.getByLabelText("Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Degree Level")).toBeInTheDocument();
    expect(screen.getByLabelText("Field of Study")).toBeInTheDocument();
    expect(screen.getByLabelText("GPA (0–10 scale)")).toBeInTheDocument();
    expect(screen.getByLabelText("English Level")).toBeInTheDocument();
    expect(screen.getByLabelText("German Level")).toBeInTheDocument();
    expect(screen.getByLabelText("Target Intake")).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "APS Certificate" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "IELTS Completed" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Get My Assessment" })
    ).toBeInTheDocument();
  });

  it("displays field errors with aria attributes", () => {
    renderForm({
      fieldErrors: {
        name: "Name is required.",
        gpa: "GPA must be a number between 0 and 10.",
      },
    });

    const nameInput = screen.getByLabelText("Name");
    expect(nameInput).toHaveAttribute("aria-invalid", "true");
    expect(nameInput).toHaveAttribute("aria-describedby", "readiness-name-error");
    expect(screen.getByText("Name is required.")).toBeInTheDocument();
  });

  it("disables submit while loading", () => {
    renderForm({ loading: true });
    expect(
      screen.getByRole("button", { name: "Generating assessment…" })
    ).toBeDisabled();
  });

  it("calls onSubmit when submitted", async () => {
    const user = userEvent.setup();
    const props = renderForm();

    await user.click(screen.getByRole("button", { name: "Get My Assessment" }));
    expect(props.onSubmit).toHaveBeenCalled();
  });
});
