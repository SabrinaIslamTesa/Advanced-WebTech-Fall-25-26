"use client";
import { useState } from "react";
import FormField from "./components/FormField";
import StrengthMeter from "./components/StrengthMeter";
import PassCard from "./components/PassCard";
import { validate, emptyValues, type FormValues } from "./validate";

const ROUTES = ["Uttara", "Mirpur", "Dhanmondi", "Banasree", "Mohammadpur"];
const SLOTS = ["7:00 AM", "8:30 AM", "10:00 AM"];

// Button styles by state
const buttonStyles = {
  enabled:
    "w-full rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700",
  disabled:
    "w-full cursor-not-allowed rounded-md bg-gray-400 px-4 py-2 text-white",
};

export default function TransportPage() {
  // Form data, touched fields, success flag
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  // Errors from current values
  const errors = validate(values);
  const errorCount = Object.keys(errors).length;
  const anyTouched = Object.keys(touched).length > 0;

  // Update one field
  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
  }

  // Update terms checkbox
  function handleTerms(e: React.ChangeEvent<HTMLInputElement>) {
    setValues({ ...values, terms: e.target.checked });
  }

  // Mark field as touched
  function handleBlur(
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setTouched({ ...touched, [e.target.name]: true });
  }

  // Submit the form
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Touch every field
    const all: Record<string, boolean> = {};
    Object.keys(values).forEach((key) => {
      all[key] = true;
    });
    setTouched(all);

    // Validate again
    if (Object.keys(validate(values)).length === 0) {
      setSubmitted(true);
    }
  }

  // Reset everything
  function handleReset() {
    setValues(emptyValues);
    setTouched({});
    setSubmitted(false);
  }

  // Success: show the pass card
  if (submitted) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
        <PassCard
          name={values.fullName}
          studentId={values.studentId}
          route={values.route}
          slot={values.slot}
          months={Number(values.months)}
          onReset={handleReset}
        />
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-3xl rounded-xl bg-white p-6 shadow-md"
      >
        <h1 className="mb-6 text-2xl font-bold text-gray-800">
          AIUB Transport Pass
        </h1>

        {/* 2 columns on laptop */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField
            label="Full Name"
            name="fullName"
            value={values.fullName}
            placeholder="Your full name"
            error={errors.fullName}
            touched={touched.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          <FormField
            label="Student ID"
            name="studentId"
            value={values.studentId}
            placeholder="XX-XXXXX-X"
            error={errors.studentId}
            touched={touched.studentId}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          <FormField
            label="AIUB Email"
            name="email"
            type="email"
            value={values.email}
            placeholder="yourname@student.aiub.edu"
            error={errors.email}
            touched={touched.email}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          <FormField
            label="Mobile"
            name="mobile"
            type="tel"
            value={values.mobile}
            placeholder="01XXXXXXXXX"
            error={errors.mobile}
            touched={touched.mobile}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          <FormField
            label="Route"
            name="route"
            value={values.route}
            options={ROUTES}
            error={errors.route}
            touched={touched.route}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          <FormField
            label="Months"
            name="months"
            type="number"
            value={values.months}
            placeholder="1 to 6"
            error={errors.months}
            touched={touched.months}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          {/* Pickup slot radios */}
          <div className="md:col-span-2">
            <p className="mb-1 text-sm font-medium text-gray-700">Pickup Slot</p>
            <div className="flex flex-wrap gap-4">
              {SLOTS.map((s) => (
                <label key={s} className="flex items-center gap-2 text-gray-700">
                  <input
                    type="radio"
                    name="slot"
                    value={s}
                    checked={values.slot === s}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {s}
                </label>
              ))}
            </div>
            {touched.slot && errors.slot && (
              <p className="mt-1 text-sm text-red-600">{errors.slot}</p>
            )}
          </div>

          {/* Password with strength meter */}
          <FormField
            label="Password"
            name="password"
            type="password"
            value={values.password}
            error={errors.password}
            touched={touched.password}
            onChange={handleChange}
            onBlur={handleBlur}
          >
            <StrengthMeter password={values.password} />
          </FormField>

          <FormField
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            value={values.confirmPassword}
            error={errors.confirmPassword}
            touched={touched.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          {/* Terms checkbox */}
          <div className="md:col-span-2">
            <label className="flex items-center gap-2 text-gray-700">
              <input
                type="checkbox"
                name="terms"
                checked={values.terms}
                onChange={handleTerms}
                onBlur={handleBlur}
              />
              I accept the transport rules
            </label>
            {touched.terms && errors.terms && (
              <p className="mt-1 text-sm text-red-600">{errors.terms}</p>
            )}
          </div>
        </div>

        {/* Error count line */}
        {anyTouched && errorCount > 0 && (
          <p className="mt-4 text-sm text-orange-600">
            {errorCount} fields need attention
          </p>
        )}

        <button
          type="submit"
          disabled={errorCount > 0}
          className={errorCount > 0 ? buttonStyles.disabled : buttonStyles.enabled}
        >
          Apply
        </button>
      </form>
    </main>
  );
}