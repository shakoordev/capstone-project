import ProfileSection from "./ProfileSection.jsx";
import StudyPreferencesSection from "./StudyPreferencesSection.jsx";
import NotificationSection from "./NotificationSection.jsx";
import "./settings.css";

export default function SettingsForm({
  form,
  fieldErrors,
  saving,
  error,
  success,
  onFieldChange,
  onCitiesChange,
  onSubmit,
}) {
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    onFieldChange(name, type === "checkbox" ? checked : value);
  };

  return (
    <form className="settings-form" onSubmit={onSubmit} noValidate>
      <div className="settings-form__header">
        <h1>Settings</h1>
        <p>Manage your profile and study planning preferences.</p>
      </div>

      {error && (
        <div className="alert alert--error" role="alert">
          {error}
        </div>
      )}
      {success && (
        <div className="alert alert--success" role="status">
          {success}
        </div>
      )}

      <ProfileSection
        form={form}
        fieldErrors={fieldErrors}
        onChange={handleChange}
      />

      <StudyPreferencesSection
        form={form}
        fieldErrors={fieldErrors}
        onChange={handleChange}
        onCitiesChange={onCitiesChange}
      />

      <NotificationSection form={form} onChange={handleChange} />

      <div className="settings-form__actions">
        <button type="submit" className="btn btn--primary" disabled={saving}>
          {saving ? "Saving…" : "Save settings"}
        </button>
      </div>
    </form>
  );
}
