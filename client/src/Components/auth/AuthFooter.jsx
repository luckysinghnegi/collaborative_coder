import React from "react";
import { Link } from "react-router-dom";

function AuthFooter({
  text,
  linkText,
  to,
}) {
  return (
    <p className="text-center text-gray-400">
      {text}{" "}
      <Link
        to={to}
        className="
          text-teal-500
          hover:text-teal-400
        "
      >
        {linkText}
      </Link>
    </p>
  );
}

export default AuthFooter;