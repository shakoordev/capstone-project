import { useCallback, useEffect, useState } from "react";
import { getSettings, updateSettings } from "../services/settingsApi.js";
import { validateSettingsForm } from "../utils/validation.js";

export const initialFormState = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export function useSettings() {
  const [form, setForm] = useState(initialFormState);
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    getSettings()
      .then((data) =>
        setForm((prev) => ({
          ...prev,
          name: data.name ?? "",
          email: data.email ?? "",
        }))
      )
      .catch(() => setError("Failed to load settings. Is the server running?"))
      .finally(() => setLoading(false));
  }, []);

  const updateField = useCallback((name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
    setSuccess("");
  }, []);

  const saveSettings = useCallback(async () => {
    const clientErrors = validateSettingsForm(form);

    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setError("");
      return false;
    }

    setSaving(true);
    setError("");
    setSuccess("");
    setFieldErrors({});

    try {
      const updated = await updateSettings(form);
      setForm((prev) => ({
        ...prev,
        name: updated.name,
        email: updated.email,
        password: "",
        confirmPassword: "",
      }));
      setSuccess("Settings saved successfully.");
      return true;
    } catch (err) {
      if (err.errors?.length) {
        const serverErrors = {};
        err.errors.forEach(({ field, message }) => {
          serverErrors[field] = message;
        });
        setFieldErrors(serverErrors);
      }
      setError(err.message || "Could not save settings. Please try again.");
      return false;
    } finally {
      setSaving(false);
    }
  }, [form]);

  return {
    form,
    fieldErrors,
    loading,
    saving,
    error,
    success,
    updateField,
    saveSettings,
  };
}
