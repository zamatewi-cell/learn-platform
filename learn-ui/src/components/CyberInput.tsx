import React, { useId } from 'react';
import classNames from 'classnames';

interface CyberInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const CyberInput: React.FC<CyberInputProps> = ({ label, className, id, ...props }) => {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className="relative mb-6">
      {label && (
        <label htmlFor={inputId} className="block mb-2 font-mono text-sm text-neon-cyan opacity-80 uppercase tracking-wider">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={classNames(
          'w-full bg-black/50 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all duration-300 font-mono placeholder-gray-600',
          'hover:border-gray-500',
          className
        )}
        {...props}
      />
      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-neon-cyan transition-all duration-300 peer-focus:w-full"></div>
    </div>
  );
};

export default CyberInput;
