import React from 'react';
import Loader from './Loader';

const variants = {
  primary: 'bg-brand-primary text-white hover:opacity-90 focus:ring-brand-primary',
  secondary: 'bg-adobe-gray-200 text-adobe-gray-800 hover:bg-adobe-gray-300 focus:ring-adobe-gray-400',
  outline: 'border-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white focus:ring-brand-primary',
  ghost: 'text-adobe-gray-600 hover:bg-adobe-gray-100 hover:text-adobe-gray-900',
  danger: 'bg-red-500 text-white hover:bg-red-600 focus:ring-red-500',
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2',
  lg: 'px-6 py-3 text-lg',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  ...props
}) {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2 rounded-lg font-medium
        transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Loader size="sm" />}
      {children}
    </button>
  );
}

