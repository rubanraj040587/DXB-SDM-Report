import React from 'react';
import { XMarkIcon } from './IconComponents';

interface ReportSectionProps {
  title: string;
  children: React.ReactNode;
}

export const ReportSection: React.FC<ReportSectionProps> = ({ title, children }) => {
  return (
    <div className="border border-gray-400 mb-6 shadow-md">
      <header className="bg-[#003366] text-white p-2 flex justify-between items-center border-b-2 border-gray-400">
        <h2 className="font-bold text-lg">{title}</h2>
        <button className="bg-red-500 hover:bg-red-600 text-white font-bold p-1">
          <XMarkIcon className="w-5 h-5" />
        </button>
      </header>
      <div className="p-1 md:p-4 bg-gray-200">
        {children}
      </div>
    </div>
  );
};
