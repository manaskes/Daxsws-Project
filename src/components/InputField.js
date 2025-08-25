// src/components/InputField.js
import React from "react";

const InputField = ({
  label,
  type = "text",
  name,
  value,
  onChange,
  onBlur,
  error,
  placeholder,
}) => {
  return (
    <div className="mb-6">
      <label className="block text-xs font-semibold text-gray-500 mb-1">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        className={`w-full border-b-2 bg-transparent py-2 px-1 text-gray-700 focus:outline-none transition 
          ${error ? "border-red-500" : "border-gray-300 focus:border-teal-600"}`}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

export default InputField;
