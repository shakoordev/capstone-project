import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import ReadinessResult from "./ReadinessResult.jsx";

const sampleResult = {
  readinessScore: "Medium",
  strengths: ["Strong English level."],
  missingRequirements: ["APS certificate not yet obtained."],
  recommendedNextSteps: ["Start the APS application process."],
  source: "ai",
  notice: null,
};

describe("ReadinessResult", () => {
  it("renders score, sections, and disclaimer", () => {
    render(<ReadinessResult result={sampleResult} onStartOver={vi.fn()} />);

    expect(screen.getByRole("heading", { name: "Your Readiness Assessment" })).toBeInTheDocument();
    expect(screen.getByText(/Overall readiness:/)).toHaveTextContent("Medium");
    expect(screen.getByRole("heading", { name: "Strengths" })).toBeInTheDocument();
    expect(screen.getByText("Strong English level.")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Missing Requirements" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Recommended Next Steps" })).toBeInTheDocument();
    expect(screen.getByRole("note")).toHaveTextContent(/AI-generated guidance/);
  });

  it("shows fallback notice when provided", () => {
    render(
      <ReadinessResult
        result={{
          ...sampleResult,
          source: "fallback",
          notice: "AI analysis was unavailable.",
        }}
        onStartOver={vi.fn()}
      />
    );

    expect(screen.getByRole("status")).toHaveTextContent("AI analysis was unavailable.");
    expect(screen.getByText(/Overall readiness:.*rule-based/)).toBeInTheDocument();
  });

  it("calls onStartOver when button is clicked", async () => {
    const user = userEvent.setup();
    const onStartOver = vi.fn();

    render(<ReadinessResult result={sampleResult} onStartOver={onStartOver} />);
    await user.click(screen.getByRole("button", { name: "Start a New Assessment" }));

    expect(onStartOver).toHaveBeenCalled();
  });
});
