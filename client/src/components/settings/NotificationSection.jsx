import "./settings.css";

export default function NotificationSection({ form, onChange }) {
  return (
    <section className="settings-section">
      <h2 className="settings-section__title">Notifications</h2>
      <p className="settings-section__description">
        Choose how you want to stay informed about deadlines and updates.
      </p>

      <label className="toggle-field">
        <input
          type="checkbox"
          name="emailNotifications"
          checked={form.emailNotifications}
          onChange={onChange}
        />
        <span className="toggle-field__content">
          <span className="toggle-field__label">Email notifications</span>
          <span className="toggle-field__hint">
            Receive general updates about your study plan.
          </span>
        </span>
      </label>

      <label className="toggle-field">
        <input
          type="checkbox"
          name="deadlineReminders"
          checked={form.deadlineReminders}
          onChange={onChange}
        />
        <span className="toggle-field__content">
          <span className="toggle-field__label">Deadline reminders</span>
          <span className="toggle-field__hint">
            Get reminded before application and document deadlines.
          </span>
        </span>
      </label>
    </section>
  );
}
