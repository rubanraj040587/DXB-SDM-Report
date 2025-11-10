import React from 'react';
import { Header } from './components/Header';
import { Report } from './components/Report';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto p-4">
        <Report />
      </main>
    </div>
  );
};

export default App;
