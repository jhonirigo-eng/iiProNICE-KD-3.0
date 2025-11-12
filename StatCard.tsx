import React from 'react';

interface StatCardProps {
  title: string;
  value: string;
  description: string;
  // Fix: Replaced JSX.Element with React.ReactNode to resolve "Cannot find namespace 'JSX'" error.
  icon: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, description, icon }) => {
  return (
    <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 flex flex-col items-center text-center transform hover:scale-105 transition-transform duration-300">
      <div className="flex items-center justify-center text-indigo-400 mb-3">
        {icon}
        <h3 className="text-base sm:text-lg font-semibold text-gray-300 ml-2">{title}</h3>
      </div>
      <p className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-500 tracking-tighter mb-1">
        {value}
      </p>
      <p className="text-sm text-gray-400 h-10 flex items-center">{description}</p>
    </div>
  );
};

export default StatCard;