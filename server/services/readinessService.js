const LEVEL_RANK = {
  none: 0,
  a1: 1,
  a2: 2,
  b1: 3,
  b2: 4,
  c1: 5,
  c2: 6,
  native: 7,
};

function normalizeLevel(value) {
  if (!value) return "none";
  return String(value).trim().toLowerCase().replace(/\s+/g, "");
}

function parseGpa(value) {
  const gpa = Number.parseFloat(value);
  return Number.isFinite(gpa) ? gpa : null;
}

export function buildRuleBasedAssessment(input) {
  const germanRank = LEVEL_RANK[normalizeLevel(input.germanLevel)] ?? 0;
  const englishRank = LEVEL_RANK[normalizeLevel(input.englishLevel)] ?? 0;
  const gpa = parseGpa(input.gpa);
  const hasAps = input.apsCertificate === "yes";
  const hasIelts = input.ielts === "yes";

  const strengths = [];
  const missingRequirements = [];
  const recommendedNextSteps = [];

  if (hasAps) {
    strengths.push("APS certificate obtained — a key requirement for many German universities.");
  } else {
    missingRequirements.push("APS certificate not yet obtained.");
    recommendedNextSteps.push(
      "Start the APS application process early; processing can take several weeks."
    );
  }

  if (hasIelts) {
    strengths.push("IELTS (or equivalent English test) completed.");
  } else if (englishRank < LEVEL_RANK.b2) {
    missingRequirements.push("English proficiency evidence (e.g. IELTS) may be required.");
    recommendedNextSteps.push(
      "Check program language requirements and schedule an IELTS/TOEFL test if needed."
    );
  } else {
    strengths.push("Strong self-reported English level.");
  }

  if (germanRank >= LEVEL_RANK.b2) {
    strengths.push(`German level (${input.germanLevel}) meets many program expectations.`);
  } else if (germanRank >= LEVEL_RANK.b1) {
    missingRequirements.push("German level may be below B2 for German-taught programs.");
    recommendedNextSteps.push("Continue German courses toward B2/C1 if applying to German-taught programs.");
  } else {
    missingRequirements.push("German language level is a likely gap for German-taught degrees.");
    recommendedNextSteps.push("Begin or intensify German study (aim for at least B1, often B2+).");
  }

  if (gpa !== null && gpa >= 2.5) {
    strengths.push(`GPA of ${gpa} is generally competitive for many programs.`);
  } else if (gpa !== null) {
    missingRequirements.push("GPA may be below typical admission expectations — verify per program.");
    recommendedNextSteps.push("Research specific grade requirements for your target universities.");
  }

  if (input.fieldOfStudy?.trim()) {
    strengths.push(`Clear study focus: ${input.fieldOfStudy.trim()}.`);
  }

  if (input.targetIntake?.trim()) {
    recommendedNextSteps.push(
      `Plan document deadlines backward from ${input.targetIntake.trim()} intake.`
    );
  }

  recommendedNextSteps.push(
    "Verify all requirements on official university and DAAD websites before applying."
  );

  let scorePoints = 0;
  if (hasAps) scorePoints += 2;
  if (hasIelts || englishRank >= LEVEL_RANK.b2) scorePoints += 2;
  if (germanRank >= LEVEL_RANK.b2) scorePoints += 2;
  else if (germanRank >= LEVEL_RANK.b1) scorePoints += 1;
  if (gpa !== null && gpa >= 2.5) scorePoints += 1;

  let readinessScore = "Low";
  if (scorePoints >= 6) readinessScore = "High";
  else if (scorePoints >= 3) readinessScore = "Medium";

  return {
    readinessScore,
    strengths: strengths.length ? strengths : ["You have started organizing your application profile."],
    missingRequirements: missingRequirements.length
      ? missingRequirements
      : ["No major gaps identified by basic rules — still verify program-specific requirements."],
    recommendedNextSteps: [...new Set(recommendedNextSteps)],
    source: "fallback",
    notice:
      "AI analysis was unavailable. This rule-based assessment is a starting point only.",
  };
}

function buildPrompt(input) {
  return `You are an expert advisor for international students applying to study in Germany.
Analyze the following student profile and respond with ONLY valid JSON (no markdown) matching this schema:
{
  "readinessScore": "Low" | "Medium" | "High",
  "strengths": string[],
  "missingRequirements": string[],
  "recommendedNextSteps": string[]
}

Student profile:
- Name: ${input.name}
- Degree level: ${input.degreeLevel}
- Field of study: ${input.fieldOfStudy}
- GPA: ${input.gpa}
- English level: ${input.englishLevel}
- German level: ${input.germanLevel}
- Target intake: ${input.targetIntake}
- APS certificate: ${input.apsCertificate}
- IELTS completed: ${input.ielts}

Be practical, specific to Germany study applications, and mention verification with official sources in next steps.`;
}

function parseAiJson(content) {
  const trimmed = content.trim();
  const jsonText = trimmed.startsWith("```")
    ? trimmed.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "")
    : trimmed;

  const parsed = JSON.parse(jsonText);

  if (!["Low", "Medium", "High"].includes(parsed.readinessScore)) {
    throw new Error("Invalid readinessScore from AI");
  }

  const toList = (value) =>
    Array.isArray(value) ? value.filter((item) => typeof item === "string" && item.trim()) : [];

  return {
    readinessScore: parsed.readinessScore,
    strengths: toList(parsed.strengths),
    missingRequirements: toList(parsed.missingRequirements),
    recommendedNextSteps: toList(parsed.recommendedNextSteps),
    source: "ai",
    notice: null,
  };
}

async function callOpenAI(input) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        temperature: 0.3,
        messages: [
          {
            role: "system",
            content:
              "You return only valid JSON for Germany study readiness assessments. Never include markdown fences.",
          },
          { role: "user", content: buildPrompt(input) },
        ],
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error("Empty AI response");
    }

    return parseAiJson(content);
  } finally {
    clearTimeout(timeout);
  }
}

export async function generateReadinessAssessment(input) {
  try {
    const aiResult = await callOpenAI(input);
    if (aiResult) {
      return aiResult;
    }
  } catch (error) {
    console.error("AI readiness analysis failed:", error.message);
  }

  return buildRuleBasedAssessment(input);
}
