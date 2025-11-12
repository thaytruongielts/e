
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { LessonView } from './components/LessonView';
import { grammarData } from './data';
// FIX: The `Tense` type is exported from `types.ts`, not `data.ts`.
import { Tense } from './types';

const App: React.FC = () => {
  const [selectedTenseId, setSelectedTenseId] = useState<string>(grammarData[0].tenses[0].id);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  const selectedTense = grammarData
    .flatMap(category => category.tenses)
    .find(tense => tense.id === selectedTenseId) as Tense;

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200">
      <Sidebar 
        selectedTenseId={selectedTenseId} 
        setSelectedTenseId={setSelectedTenseId}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />
      <main className="flex-1 flex flex-col overflow-hidden">
        <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 shadow-md lg:hidden">
          <h1 className="text-xl font-bold text-slate-700 dark:text-slate-200">English Tense Master</h1>
          <button onClick={() => setIsSidebarOpen(true)} className="text-slate-600 dark:text-slate-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
            {selectedTense && <LessonView tense={selectedTense} />}
        </div>
      </main>
    </div>
  );
};

export default App;