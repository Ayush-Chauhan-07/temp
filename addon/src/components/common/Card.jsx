import React from 'react';

export default function Card({
  children,
  hover = false,
  selected = false,
  className = '',
  onClick,
  ...props
}) {
  return (
    <div
      className={`
        bg-white rounded-xl border overflow-hidden
        ${hover ? 'cursor-pointer transition-all duration-200 hover:shadow-md hover:border-adobe-gray-300' : 'shadow-sm'}
        ${selected ? 'border-brand-primary ring-2 ring-brand-primary/20' : 'border-adobe-gray-200'}
        ${className}
      `}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }) {
  return (
    <div className={`px-4 py-3 border-b border-adobe-gray-100 ${className}`}>
      {children}
    </div>
  );
}

export function CardBody({ children, className = '' }) {
  return (
    <div className={`p-4 ${className}`}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className = '' }) {
  return (
    <div className={`px-4 py-3 border-t border-adobe-gray-100 bg-adobe-gray-50 ${className}`}>
      {children}
    </div>
  );
}

