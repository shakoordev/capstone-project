export const LANGUAGE_LEVELS = [
  { value: "none", label: "None / Not started" },
  { value: "a1", label: "A1" },
  { value: "a2", label: "A2" },
  { value: "b1", label: "B1" },
  { value: "b2", label: "B2" },
  { value: "c1", label: "C1" },
  { value: "c2", label: "C2" },
  { value: "native", label: "Native / Fluent" },
];

export const DEGREE_LEVELS = [
  { value: "Bachelor", label: "Bachelor" },
  { value: "Master", label: "Master" },
];

export const YES_NO_OPTIONS = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

export function validateReadinessForm(form) {
  const errors = {};

  if (!form.name?.trim()) {
    errors.name = "Name is required.";
  } else if (form.name.trim().length > 80) {
    errors.name = "Name must be at most 80 characters.";
  }

  if (!form.degreeLevel) {
    errors.degreeLevel = "Degree level is required.";
  }

  if (!form.fieldOfStudy?.trim()) {
    errors.fieldOfStudy = "Field of study is required.";
  }

  const gpa = Number.parseFloat(form.gpa);
  if (!form.gpa?.toString().trim()) {
    errors.gpa = "GPA is required.";
  } else if (!Number.isFinite(gpa) || gpa < 0 || gpa > 10) {
    errors.gpa = "GPA must be a number between 0 and 10.";
  }

  if (!form.englishLevel) {
    errors.englishLevel = "English level is required.";
  }

  if (!form.germanLevel) {
    errors.germanLevel = "German level is required.";
  }

  if (!form.targetIntake?.trim()) {
    errors.targetIntake = "Target intake is required.";
  }

  if (!form.apsCertificate) {
    errors.apsCertificate = "APS certificate status is required.";
  }

  if (!form.ielts) {
    errors.ielts = "IELTS status is required.";
  }

  return errors;
}
