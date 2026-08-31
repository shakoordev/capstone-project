import { useState } from "react";
import "./settings.css";

const GERMAN_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

const SUGGESTED_CITIES = [
  "Berlin",
  "Munich",
  "Hamburg",
  "Frankfurt",
  "Cologne",
  "Stuttgart",
  "Heidelberg",
  "Dresden",
];

function FieldError({ message }) {
  if (!message) return null;
  return (
    <p className="field-error" role="alert">
      {message}
    </p>
  );
}

export default function StudyPreferencesSection({
  form,
  fieldErrors,
  onChange,
  onCitiesChange,
}) {
  const [cityInput, setCityInput] = useState("");

  const addCity = (city) => {
    const trimmed = city.trim();
    if (!trimmed) return;
    if (form.preferredCities.includes(trimmed)) return;
    if (form.preferredCities.length >= 10) return;
    onCitiesChange([...form.preferredCities, trimmed]);
    setCityInput("");
  };

  const removeCity = (city) => {
    onCitiesChange(form.preferredCities.filter((c) => c !== city));
  };

  const handleCityKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addCity(cityInput);
    }
  };

  return (
    <section className="settings-section">
      <h2 className="settings-section__title">Study preferences</h2>
      <p className="settings-section__description">
        Tell us about your study plans in Germany.
      </p>

      <div className="form-field">
        <label htmlFor="fieldOfStudy">Field of study</label>
        <input
          id="fieldOfStudy"
          name="fieldOfStudy"
          type="text"
          placeholder="e.g. Computer Science"
          value={form.fieldOfStudy}
          onChange={onChange}
          aria-invalid={Boolean(fieldErrors.fieldOfStudy)}
        />
        <FieldError message={fieldErrors.fieldOfStudy} />
      </div>

      <div className="form-field">
        <label htmlFor="germanLevel">German language level</label>
        <select
          id="germanLevel"
          name="germanLevel"
          value={form.germanLevel}
          onChange={onChange}
        >
          {GERMAN_LEVELS.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="intakeSemester">Target intake semester</label>
        <input
          id="intakeSemester"
          name="intakeSemester"
          type="text"
          placeholder="e.g. Winter 2026"
          value={form.intakeSemester}
          onChange={onChange}
          aria-invalid={Boolean(fieldErrors.intakeSemester)}
        />
        <FieldError message={fieldErrors.intakeSemester} />
      </div>

      <div className="form-field">
        <label htmlFor="preferredCities">Preferred cities</label>
        <div className="city-input-row">
          <input
            id="preferredCities"
            type="text"
            placeholder="Type a city and press Enter"
            value={cityInput}
            onChange={(e) => setCityInput(e.target.value)}
            onKeyDown={handleCityKeyDown}
            aria-describedby="cities-hint"
          />
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => addCity(cityInput)}
          >
            Add
          </button>
        </div>
        <p id="cities-hint" className="field-hint">
          Add up to 10 cities. Suggestions:
        </p>
        <div className="city-suggestions">
          {SUGGESTED_CITIES.filter((c) => !form.preferredCities.includes(c)).map(
            (city) => (
              <button
                key={city}
                type="button"
                className="city-chip city-chip--suggestion"
                onClick={() => addCity(city)}
              >
                + {city}
              </button>
            )
          )}
        </div>
        {form.preferredCities.length > 0 && (
          <div className="city-tags" role="list">
            {form.preferredCities.map((city) => (
              <span key={city} className="city-chip" role="listitem">
                {city}
                <button
                  type="button"
                  className="city-chip__remove"
                  onClick={() => removeCity(city)}
                  aria-label={`Remove ${city}`}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
        <FieldError message={fieldErrors.preferredCities} />
      </div>
    </section>
  );
}
