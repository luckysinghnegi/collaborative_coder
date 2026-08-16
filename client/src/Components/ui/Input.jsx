import React from "react";

function Input({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
}) {
  return (
    <div className="space-y-2">
      <label className="text-sm text-gray-300 block">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="
          w-full
          h-12
          px-4
          rounded-xl
          bg-[#1F2937]
          border
          border-[#374151]
          text-white
          outline-none
          focus:border-teal-500
          transition
        "
      />

      {error && (
        <p className="text-red-500 text-sm">
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;