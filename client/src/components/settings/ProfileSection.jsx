import "./settings.css";

function FieldError({ message }) {
  if (!message) return null;
  return (
    <p className="field-error" role="alert">
      {message}
    </p>
  );
}

export default function ProfileSection({ form, fieldErrors, onChange }) {
  return (
    <section className="settings-section">
      <h2 className="settings-section__title">Profile</h2>
      <p className="settings-section__description">
        Your basic account information.
      </p>

      <div className="form-field">
        <label htmlFor="name">Full name</label>
        <input
          id="name"
          name="name"
          type="text"
          value={form.name}
          onChange={onChange}
          required
          autoComplete="name"
          aria-invalid={Boolean(fieldErrors.name)}
          aria-describedby={fieldErrors.name ? "name-error" : undefined}
        />
        <FieldError message={fieldErrors.name} id="name-error" />
      </div>

      <div className="form-field">
        <label htmlFor="email">Email address</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={onChange}
          required
          autoComplete="email"
          inputMode="email"
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={fieldErrors.email ? "email-error" : undefined}
        />
        <FieldError message={fieldErrors.email} id="email-error" />
      </div>
    </section>
  );
}
