import { useState } from "react";

// One component for text, email, password, date inputs, textarea and select.
// as: "input" (default) | "textarea" | "select"
function FormInput({
  label,
  name,
  type = "text",
  as = "input",
  value,
  onChange,
  error,
  placeholder = "",
  options = [],
  disabled = false,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const invalid = error ? "is-invalid" : "";

  let field;

  if (as === "textarea") {
    field = (
      <textarea
        id={name}
        name={name}
        rows="4"
        className={`form-control ${invalid}`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
      />
    );
  } else if (as === "select") {
    field = (
      <select
        id={name}
        name={name}
        className={`form-select ${invalid}`}
        value={value}
        onChange={onChange}
        disabled={disabled}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    );
  } else if (type === "password") {
    field = (
      <div className="input-group">
        <input
          id={name}
          name={name}
          type={showPassword ? "text" : "password"}
          className={`form-control ${invalid}`}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
        />
        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={() => setShowPassword(!showPassword)}
          aria-label="Show or hide password"
        >
          <i className={`fa-solid ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
        </button>
      </div>
    );
  } else {
    field = (
      <input
        id={name}
        name={name}
        type={type}
        className={`form-control ${invalid}`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
      />
    );
  }

  return (
    <div className="mb-3">
      <label htmlFor={name} className="form-label">
        {label}
      </label>
      {field}
      {error && <div className="text-danger small mt-1">{error}</div>}
    </div>
  );
}

export default FormInput;
