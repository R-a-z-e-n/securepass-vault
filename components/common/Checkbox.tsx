import React from 'react';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, id, ...props }) => {
  return (
    <div className="flex items-center">
      <input
        id={id}
        type="checkbox"
        className="w-4 h-4 text-primary bg-light-secondary border-light-border rounded focus:ring-primary focus:ring-2 dark:bg-dark-secondary dark:border-gray-500"
        {...props}
      />
      <label htmlFor={id} className="ml-2 text-sm font-medium">
        {label}
      </label>
    </div>
  );
};

export default Checkbox;