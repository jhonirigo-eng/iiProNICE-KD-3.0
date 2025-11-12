import React from 'react';

interface InputFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  // Fix: Replaced JSX.Element with React.ReactNode to resolve "Cannot find namespace 'JSX'" error.
  icon: React.ReactNode;
}

const InputField: React.FC<InputFieldProps> = ({ id, label, value, onChange, icon }) => {
  return (
    <div className="relative">
      <label htmlFor={id} className="block text-sm font-medium text-gray-400 mb-2">
        {label}
      </label>
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none pt-8">
        {icon}
      </div>
      <input
        type="number"
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        min="0"
        className="w-full pl-12 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors placeholder-gray-500 text-white"
        placeholder="0"
        onWheel={(e) => (e.target as HTMLInputElement).blur()}
      />
    </div>
  );
};

export default InputField;