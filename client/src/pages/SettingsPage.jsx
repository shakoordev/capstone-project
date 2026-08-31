import SettingsForm from "../components/settings/SettingsForm.jsx";
import { useSettings } from "../hooks/useSettings.js";

export default function SettingsPage() {
  const {
    form,
    fieldErrors,
    loading,
    saving,
    error,
    success,
    updateField,
    saveSettings,
  } = useSettings();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await saveSettings();
  };

  if (loading) {
    return (
      <div className="settings-loading">
        <p>Loading settings…</p>
      </div>
    );
  }

  if (error && !form.name && !success) {
    return (
      <div className="settings-error">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <SettingsForm
      form={form}
      fieldErrors={fieldErrors}
      saving={saving}
      error={error}
      success={success}
      onFieldChange={updateField}
      onCitiesChange={(cities) => updateField("preferredCities", cities)}
      onSubmit={handleSubmit}
    />
  );
}
