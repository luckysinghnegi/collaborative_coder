import React, { useState } from "react";

function PasswordInput({
  label,
  placeholder,
  value,
  onChange,
  error,
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-2">
      <label className="text-sm text-gray-300 block">
        {label}
      </label>

      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="
            w-full
            h-12
            px-4
            pr-12
            rounded-xl
            bg-[#1F2937]
            border
            border-[#374151]
            text-white
            outline-none
            focus:border-teal-500
          "
        />

        <button
          type="button"
          onClick={() =>
            setShowPassword(!showPassword)
          }
          className="
            absolute
            right-4
            top-1/2
            -translate-y-1/2
            text-gray-400
          "
        >
          {showPassword ? "🙈" : "👁"}
        </button>
      </div>

      {error && (
        <p className="text-red-500 text-sm">
          {error}
        </p>
      )}
    </div>
  );
}

export default PasswordInput;