import React from 'react';

interface PasswordStrengthMeterProps {
  score: number; // A score from 0-4
}

// Configuration for each strength level
const strengthConfig = {
  0: { label: 'Weak', color: 'bg-red-600', bars: 1 },
  1: { label: 'Fair', color: 'bg-orange-500', bars: 2 },
  2: { label: 'Good', color: 'bg-yellow-400', bars: 3 },
  3: { label: 'Strong', color: 'bg-lime-500', bars: 4 },
  4: { label: 'Very Strong', color: 'bg-green-500', bars: 5 },
};

const PasswordStrengthMeter: React.FC<PasswordStrengthMeterProps> = ({ score }) => {
  // Default to the weakest level if the score is out of bounds
  const { label, color, bars } = strengthConfig[score] || strengthConfig[0];

  return (
    <div className="mt-2 mb-4">
      <div className="flex gap-1.5 h-2 rounded-full">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className={`flex-1 rounded-full transition-colors duration-300 ${index < bars ? color : 'bg-light-border dark:bg-gray-600'}`}
          />
        ))}
      </div>
      <p className="text-xs mt-1.5 font-semibold text-right">
        Strength: <span className="font-bold">{label}</span>
      </p>
    </div>
  );
};

export default PasswordStrengthMeter;