// Shape of the form data
export type FormValues = {
  fullName: string;
  studentId: string;
  email: string;
  mobile: string;
  route: string;
  slot: string;
  months: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
};

// One error message per field
export type FormErrors = Partial<Record<keyof FormValues, string>>;

// Empty form values
export const emptyValues: FormValues = {
  fullName: "",
  studentId: "",
  email: "",
  mobile: "",
  route: "",
  slot: "",
  months: "",
  password: "",
  confirmPassword: "",
  terms: false,
};

const EMAIL_DOMAIN = "@student.aiub.edu";

// Check all fields
export function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  // Full name: letters and spaces
  const name = values.fullName.trim();
  if (name.length < 3 || !/^[A-Za-z ]+$/.test(name)) {
    errors.fullName = "Enter your full name (letters only)";
  }

  // Student ID: XX-XXXXX-X
  if (!/^\d{2}-\d{5}-\d$/.test(values.studentId)) {
    errors.studentId = "ID must look like 23-51234-1";
  }

  // Email: AIUB domain
  if (
    !values.email.endsWith(EMAIL_DOMAIN) ||
    values.email.length === EMAIL_DOMAIN.length
  ) {
    errors.email = "Use your AIUB student email";
  }

  // Mobile: 013 to 019
  if (!/^01[3-9]\d{8}$/.test(values.mobile)) {
    errors.mobile = "Enter a valid BD mobile number";
  }

  // Route: must choose
  if (values.route === "") {
    errors.route = "Select a route";
  }

  // Slot: must choose
  if (values.slot === "") {
    errors.slot = "Choose a pickup slot";
  }

  // Months: whole number 1 to 6
  const months = Number(values.months);
  if (values.months === "" || !Number.isInteger(months) || months < 1 || months > 6) {
    errors.months = "Months must be 1 to 6";
  }

  // Password: 8+, uppercase, digit
  if (
    values.password.length < 8 ||
    !/[A-Z]/.test(values.password) ||
    !/\d/.test(values.password)
  ) {
    errors.password = "Weak password";
  }

  // Confirm must match
  if (values.confirmPassword === "" || values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match";
  }

  // Terms must be ticked
  if (!values.terms) {
    errors.terms = "You must accept the transport rules";
  }

  return errors;
}

// Password strength level
export function getStrength(password: string): "weak" | "medium" | "strong" {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;

  if (score === 3) return "strong";
  if (score === 2) return "medium";
  return "weak";
}