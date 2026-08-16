import React from "react";

function Button({
  children,
  type = "button",
  loading = false,
  fullWidth = true,
  onClick,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading}
      className={`
        ${fullWidth ? "w-full" : ""}
        h-12
        rounded-xl
        bg-teal-500
        hover:bg-teal-600
        transition-all
        duration-200
        text-white
        font-medium
        disabled:opacity-50
        disabled:cursor-not-allowed
      `}
    >
      {loading ? "Please wait..." : children}
    </button>
  );
}

export default Button;