import React from 'react';

export default function Input({
  label,
  error,
  className = '',
  ...props
}) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-adobe-gray-700 mb-1">
          {label}
        </label>
      )}
      <input
        className={`
          w-full px-4 py-3 rounded-lg border bg-white text-adobe-gray-900
          placeholder-adobe-gray-400 transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent
          ${error ? 'border-red-500' : 'border-adobe-gray-300'}
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}

