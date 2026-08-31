const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email) {
  if (!email || typeof email !== "string") return false;
  return EMAIL_REGEX.test(email.trim());
}

export function validateSettingsForm(form) {
  const errors = {};

  if (!form.name?.trim()) {
    errors.name = "Name is required";
  } else if (form.name.trim().length > 80) {
    errors.name = "Name must be at most 80 characters";
  }

  if (!form.email?.trim()) {
    errors.email = "Email is required";
  } else if (!isValidEmail(form.email)) {
    errors.email = "Enter a valid email address (e.g. user@example.com)";
  }

  if (form.fieldOfStudy && form.fieldOfStudy.length > 120) {
    errors.fieldOfStudy = "Field of study must be at most 120 characters";
  }

  if (form.preferredCities?.length > 10) {
    errors.preferredCities = "You can select at most 10 cities";
  }

  if (form.intakeSemester && form.intakeSemester.length > 40) {
    errors.intakeSemester = "Intake semester must be at most 40 characters";
  }

  return errors;
}
