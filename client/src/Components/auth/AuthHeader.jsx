import React from "react";

function AuthHeader({
  title,
  subtitle,
}) {
  return (
    <div className="text-center space-y-3">
      <div className="text-4xl font-bold text-teal-500">
        {"</>"}
      </div>

      <h1 className="text-3xl font-bold text-white">
        CodeSphere
      </h1>

      <h2 className="text-xl text-white">
        {title}
      </h2>

      <p className="text-gray-400">
        {subtitle}
      </p>
    </div>
  );
}

export default AuthHeader;