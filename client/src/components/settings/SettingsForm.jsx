import "./settings.css";

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="field-error" role="alert">
      {message}
    </p>
  );
}

function FormField({
  id,
  label,
  type,
  name,
  value,
  onChange,
  error,
  autoComplete,
  inputMode,
}) {
  const errorId = `${id}-error`;

  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      />
      <FieldError id={errorId} message={error} />
    </div>
  );
}

export default function SettingsForm({
  form,
  fieldErrors,
  saving,
  error,
  success,
  onFieldChange,
  onSubmit,
}) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onFieldChange(name, value);
  };

  return (
    <form className="settings-form" onSubmit={onSubmit} noValidate>
      <div className="settings-form__header">
        <h1>Settings</h1>
        <p>Update your account information.</p>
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

      <section className="settings-section" aria-labelledby="account-settings-heading">
        <h2 id="account-settings-heading" className="settings-section__title">
          Account
        </h2>

        <FormField
          id="name"
          label="Full Name"
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          error={fieldErrors.name}
          autoComplete="name"
        />

        <FormField
          id="email"
          label="Email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          error={fieldErrors.email}
          autoComplete="email"
          inputMode="email"
        />

        <FormField
          id="password"
          label="Password"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          error={fieldErrors.password}
          autoComplete="new-password"
        />

        <FormField
          id="confirmPassword"
          label="Confirm Password"
          type="password"
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
          error={fieldErrors.confirmPassword}
          autoComplete="new-password"
        />
      </section>

      <div className="settings-form__actions">
        <button type="submit" className="btn btn--primary" disabled={saving}>
          {saving ? "Saving…" : "Save Settings"}
        </button>
      </div>
    </form>
  );
}
