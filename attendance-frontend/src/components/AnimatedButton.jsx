
import React from 'react';

export default function AnimatedButton({ children, onClick, color = 'primary-green', disabled = false }) {
  const baseClasses = `
    p-3 w-full rounded font-semibold text-white transition duration-300 ease-in-out
    transform hover:scale-[1.01] active:scale-[0.98] focus:outline-none focus:ring-4
  `;

  const colorClasses = disabled
    ? `bg-gray-400 cursor-not-allowed`
    : `bg-${color}-500 hover:bg-${color}-700 focus:ring-${color}-300 shadow-md hover:shadow-lg`;

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${colorClasses}`}
      disabled={disabled}
      type="submit" 
    >
      {children}
    </button>
  );
}