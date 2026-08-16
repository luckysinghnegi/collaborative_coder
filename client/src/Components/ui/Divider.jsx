import React from "react";

function Divider({ text = "OR" }) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex-1 h-px bg-gray-700" />

      <span className="text-gray-500 text-sm">
        {text}
      </span>

      <div className="flex-1 h-px bg-gray-700" />
    </div>
  );
}

export default Divider;