
import React from 'react';

interface ToastProps {
  message: string;
  show: boolean;
  type?: 'success' | 'error';
}

const Toast: React.FC<ToastProps> = ({ message, show, type = 'success' }) => {
  const bgColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';

  if (!show) return null;

  return (
    <div className={`fixed bottom-5 right-5 px-4 py-2 rounded-lg shadow-lg text-white ${bgColor} animate-fade-in-out`}>
      {message}
    </div>
  );
};

export default Toast;
