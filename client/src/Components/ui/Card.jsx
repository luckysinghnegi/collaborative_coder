import React from "react";

function Card({ children, className = "" }) {
  return (
    <div
      className={`
      bg-[#111827]
      border
      border-[#374151]
      rounded-2xl
      p-8
      shadow-lg
      ${className}
    `}
    >
      {children}
    </div>
  );
}

export default Card;