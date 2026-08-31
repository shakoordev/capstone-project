import "./readiness.css";
import {
  DEGREE_LEVELS,
  LANGUAGE_LEVELS,
  YES_NO_OPTIONS,
} from "../../utils/readinessValidation.js";

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="field-error" role="alert">
      {message}
    </p>
  );
}

function TextField({ id, label, name, value, onChange, error, type = "text", inputMode }) {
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
        inputMode={inputMode}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      />
      <FieldError id={errorId} message={error} />
    </div>
  );
}

function SelectField({ id, label, name, value, onChange, error, options, placeholder }) {
  const errorId = `${id}-error`;

  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <FieldError id={errorId} message={error} />
    </div>
  );
}

function RadioGroup({ legend, name, value, onChange, error, options }) {
  const errorId = `${name}-error`;

  return (
        <fieldset className="form-field form-field--radio" aria-describedby={error ? errorId : undefined}>
      <legend id={`${name}-legend`}>{legend}</legend>
      <div className="radio-group">
        {options.map((option) => (
          <label key={option.value} className="radio-option">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={onChange}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
      <FieldError id={errorId} message={error} />
    </fieldset>
  );
}

export default function ReadinessForm({
  form,
  fieldErrors,
  loading,
  error,
  onFieldChange,
  onSubmit,
}) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onFieldChange(name, value);
  };

  return (
    <form className="readiness-form" onSubmit={onSubmit} noValidate>
      <div className="readiness-form__header">
        <h1>Readiness Assessment</h1>
        <p>
          Share your academic profile to receive a structured readiness analysis
          for studying in Germany.
        </p>
      </div>

      {error && (
        <div className="alert alert--error" role="alert">
          {error}
        </div>
      )}

      <section className="readiness-section" aria-labelledby="profile-heading">
        <h2 id="profile-heading" className="readiness-section__title">
          Your Profile
        </h2>

        <TextField
          id="readiness-name"
          label="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          error={fieldErrors.name}
        />

        <SelectField
          id="degreeLevel"
          label="Degree Level"
          name="degreeLevel"
          value={form.degreeLevel}
          onChange={handleChange}
          error={fieldErrors.degreeLevel}
          options={DEGREE_LEVELS}
          placeholder="Select degree level"
        />

        <TextField
          id="fieldOfStudy"
          label="Field of Study"
          name="fieldOfStudy"
          value={form.fieldOfStudy}
          onChange={handleChange}
          error={fieldErrors.fieldOfStudy}
        />

        <TextField
          id="gpa"
          label="GPA (0–10 scale)"
          name="gpa"
          type="text"
          inputMode="decimal"
          value={form.gpa}
          onChange={handleChange}
          error={fieldErrors.gpa}
        />
      </section>

      <section className="readiness-section" aria-labelledby="language-heading">
        <h2 id="language-heading" className="readiness-section__title">
          Language & Documents
        </h2>

        <SelectField
          id="englishLevel"
          label="English Level"
          name="englishLevel"
          value={form.englishLevel}
          onChange={handleChange}
          error={fieldErrors.englishLevel}
          options={LANGUAGE_LEVELS}
          placeholder="Select English level"
        />

        <SelectField
          id="germanLevel"
          label="German Level"
          name="germanLevel"
          value={form.germanLevel}
          onChange={handleChange}
          error={fieldErrors.germanLevel}
          options={LANGUAGE_LEVELS}
          placeholder="Select German level"
        />

        <TextField
          id="targetIntake"
          label="Target Intake"
          name="targetIntake"
          value={form.targetIntake}
          onChange={handleChange}
          error={fieldErrors.targetIntake}
        />

        <RadioGroup
          legend="APS Certificate"
          name="apsCertificate"
          value={form.apsCertificate}
          onChange={handleChange}
          error={fieldErrors.apsCertificate}
          options={YES_NO_OPTIONS}
        />

        <RadioGroup
          legend="IELTS Completed"
          name="ielts"
          value={form.ielts}
          onChange={handleChange}
          error={fieldErrors.ielts}
          options={YES_NO_OPTIONS}
        />
      </section>

      <div className="readiness-form__actions">
        <button type="submit" className="btn btn--primary" disabled={loading}>
          {loading ? "Generating assessment…" : "Get My Assessment"}
        </button>
      </div>
    </form>
  );
}
