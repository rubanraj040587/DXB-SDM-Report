import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-300 shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-gray-800">DXB SDM Shift Report</h1>
          <p className="text-sm text-gray-500">A comprehensive summary of shift activities.</p>
      </div>
    </header>
  );
};
