import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function InputField({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  size = "md",
  type = "text",
  clearable = false,
}) {
  const [inputType, setInputType] = useState(type);

  const sizeClass =
    size === "sm" ? "form-control-sm" : size === "lg" ? "form-control-lg" : "";

  return (
    <div className="mb-3">
      {label && <label className="form-label ">{label}</label>}

      <div className="input-group">
        <input
          type={inputType}
          className={`form-control ${sizeClass} ${invalid ? "is-invalid" : ""}`}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
        />

        {/* Clear button */}
        {clearable && value && !disabled && (
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => onChange({ target: { value: "" } })}
          >
            ✕
          </button>
        )}

        {/* Password toggle */}
        {type === "password" && (
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() =>
              setInputType(inputType === "password" ? "text" : "password")
            }
          >
            {inputType === "password" ? "Show" : "Hide"}
          </button>
        )}
      </div>

      {/* Helper and Error text */}
      {!invalid && helperText && <div className="form-text">{helperText}</div>}
      {invalid && errorMessage && (
        <div className="invalid-feedback d-block">{errorMessage}</div> // d-block to ensure visibility, d is display and block is block-level
      )}
    </div>
  );
}

export default InputField;
