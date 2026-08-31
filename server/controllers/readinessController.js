import { generateReadinessAssessment } from "../services/readinessService.js";

export async function assessReadiness(req, res) {
  try {
    const result = await generateReadinessAssessment(req.body);
    res.json(result);
  } catch (error) {
    console.error("POST /api/readiness/assess error:", error);
    res.status(500).json({ message: "Failed to generate readiness assessment." });
  }
}
