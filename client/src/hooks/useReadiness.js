import { useCallback, useState } from "react";
import { assessReadiness as assessReadinessApi } from "../services/readinessApi.js";
import { validateReadinessForm } from "../utils/readinessValidation.js";

export const initialReadinessForm = {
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

export function useReadiness() {
  const [form, setForm] = useState(initialReadinessForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const updateField = useCallback((name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
    setError("");
  }, []);

  const submitAssessment = useCallback(async () => {
    const clientErrors = validateReadinessForm(form);

    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setError("");
      return false;
    }

    setLoading(true);
    setError("");
    setFieldErrors({});
    setResult(null);

    try {
      const data = await assessReadinessApi(form);
      setResult(data);
      return true;
    } catch (err) {
      if (err.errors?.length) {
        const serverErrors = {};
        err.errors.forEach(({ field, message }) => {
          serverErrors[field] = message;
        });
        setFieldErrors(serverErrors);
      }
      setError(
        err.message || "Could not generate your assessment. Please try again."
      );
      return false;
    } finally {
      setLoading(false);
    }
  }, [form]);

  const resetAssessment = useCallback(() => {
    setResult(null);
    setError("");
    setFieldErrors({});
  }, []);

  return {
    form,
    fieldErrors,
    loading,
    error,
    result,
    updateField,
    submitAssessment,
    resetAssessment,
  };
}
