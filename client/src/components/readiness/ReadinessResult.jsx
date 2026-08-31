import "./readiness.css";

const SCORE_LABELS = {
  Low: "Low readiness",
  Medium: "Medium readiness",
  High: "High readiness",
};

function ResultList({ title, items, id }) {
  if (!items?.length) return null;

  return (
    <section className="result-section" aria-labelledby={id}>
      <h3 id={id}>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default function ReadinessResult({ result, onStartOver }) {
  if (!result) return null;

  const scoreClass = `readiness-score readiness-score--${result.readinessScore.toLowerCase()}`;

  return (
    <section
      className="readiness-result"
      aria-labelledby="readiness-result-heading"
      aria-live="polite"
    >
      <div className="readiness-result__header">
        <h2 id="readiness-result-heading">Your Readiness Assessment</h2>
        <div className={scoreClass}>
          <span className="readiness-score__label" aria-hidden="true">
            {result.readinessScore}
          </span>
          <span className="sr-only">{SCORE_LABELS[result.readinessScore]}</span>
        </div>
        <p className="readiness-score__text">
          Overall readiness: <strong>{result.readinessScore}</strong>
          {result.source === "fallback" && " (rule-based)"}
        </p>
      </div>

      {result.notice && (
        <div className="alert alert--info" role="status">
          {result.notice}
        </div>
      )}

      <ResultList
        id="strengths-heading"
        title="Strengths"
        items={result.strengths}
      />
      <ResultList
        id="gaps-heading"
        title="Missing Requirements"
        items={result.missingRequirements}
      />
      <ResultList
        id="steps-heading"
        title="Recommended Next Steps"
        items={result.recommendedNextSteps}
      />

      <aside className="readiness-disclaimer" role="note">
        <strong>Disclaimer:</strong> This result is AI-generated guidance (or a
        rule-based fallback when AI is unavailable). Requirements vary by
        university and program. Always verify with official sources such as DAAD,
        uni-assist, and your target universities before applying.
      </aside>

      <div className="readiness-result__actions">
        <button type="button" className="btn btn--secondary" onClick={onStartOver}>
          Start a New Assessment
        </button>
      </div>
    </section>
  );
}
