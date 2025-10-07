import React from 'react';

interface SliderProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  value: number | string;
}

const Slider: React.FC<SliderProps> = ({ label, value, ...props }) => {
  return (
    <div>
      <label className="flex justify-between items-center mb-1 text-sm font-medium">
        <span>{label}</span>
        <span className="px-2 py-1 text-xs font-bold rounded-full bg-primary text-white">{value}</span>
      </label>
      <input
        type="range"
        value={value}
        className="w-full h-2 bg-light-border dark:bg-dark-secondary rounded-lg appearance-none cursor-pointer range-lg accent-primary"
        {...props}
      />
    </div>
  );
};

export default Slider;