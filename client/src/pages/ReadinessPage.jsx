import ReadinessForm from "../components/readiness/ReadinessForm.jsx";
import ReadinessResult from "../components/readiness/ReadinessResult.jsx";
import { useReadiness } from "../hooks/useReadiness.js";

export default function ReadinessPage() {
  const {
    form,
    fieldErrors,
    loading,
    error,
    result,
    updateField,
    submitAssessment,
    resetAssessment,
  } = useReadiness();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await submitAssessment();
  };

  return (
    <div className="readiness-page">
      {!result && (
        <ReadinessForm
          form={form}
          fieldErrors={fieldErrors}
          loading={loading}
          error={error}
          onFieldChange={updateField}
          onSubmit={handleSubmit}
        />
      )}

      {loading && (
        <div className="readiness-loading" role="status" aria-live="polite">
          <p>Generating your readiness assessment…</p>
        </div>
      )}

      {result && !loading && (
        <ReadinessResult result={result} onStartOver={resetAssessment} />
      )}
    </div>
  );
}
