// Border styles for each state
const inputStyles = {
  normal:
    "w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500",
  error:
    "w-full rounded-md border border-red-500 px-3 py-2 outline-none focus:ring-2 focus:ring-red-500",
  valid:
    "w-full rounded-md border border-green-500 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500",
};

type FormFieldProps = {
  label: string;
  name: string;
  type?: string;
  value: string;
  placeholder?: string;
  options?: string[];
  error?: string;
  touched?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => void;
  children?: React.ReactNode;
};

export default function FormField({
  label,
  name,
  type = "text",
  value,
  placeholder,
  options,
  error,
  touched,
  onChange,
  onBlur,
  children,
}: FormFieldProps) {
  // Pick style by state
  let style = inputStyles.normal;
  if (touched && error) {
    style = inputStyles.error;
  } else if (touched) {
    style = inputStyles.valid;
  }

  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium text-gray-700">
        {label}
      </label>

      {/* Select if options exist */}
      {options ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={style}
        >
          <option value="">Select {label}</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          onBlur={onBlur}
          className={style}
        />
      )}

      {/* Error under the input */}
      {touched && error && <p className="mt-1 text-sm text-red-600">{error}</p>}

      {/* Extra content, like meter */}
      {children}
    </div>
  );
}