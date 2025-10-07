import React, { forwardRef } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(({ label, id, className = '', ...props }, ref) => {
  return (
    <div>
      {label && <label htmlFor={id} className="block mb-2 text-sm font-medium">{label}</label>}
      <input
        id={id}
        ref={ref}
        className={`w-full px-3 py-2 bg-light-secondary border border-light-border rounded-md text-light-text placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary dark:bg-dark-secondary dark:border-dark-border dark:text-dark-text ${className}`}
        {...props}
      />
    </div>
  );
});

Input.displayName = 'Input';

export default Input;