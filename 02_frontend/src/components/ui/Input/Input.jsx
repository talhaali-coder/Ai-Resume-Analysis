import "./Input.css";

function Input({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
  error = "",
  disabled = false,
}) {
  return (
    <div className="input-group">
      {label && (
        <label className="input-label">
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}

      <input
        className={`input-field ${error ? "input-error" : ""}`}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
      />

      {error && <small className="error-text">{error}</small>}
    </div>
  );
}

export default Input;