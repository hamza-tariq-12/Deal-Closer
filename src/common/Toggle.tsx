"use client";

import React from "react";

interface ToggleProps {
  checked: boolean;
  onChange: () => void;
}

const Toggle: React.FC<ToggleProps> = ({ checked, onChange }) => {
  return (
    <button
    type="button" // <-- this prevents form submission!
    onClick={(e) => {
      e.stopPropagation(); // stop event from bubbling
      e.preventDefault();  // prevent form behaviors like submission
      onChange();
    }}
    className={`w-12 h-8 flex items-center rounded-full p-1 transition-colors duration-300 ${
      checked ? "bg-blue-500" : "bg-gray-300"
    }`}
    aria-pressed={checked}
  >
    <div
      className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
        checked ? "translate-x-4" : "translate-x-0"
      }`}
    />
  </button>
  
  );
};

export default Toggle;
