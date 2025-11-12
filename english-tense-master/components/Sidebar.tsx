
import React from 'react';
import { grammarData } from '../data';
import { BookOpenIcon } from './icons/BookOpenIcon';

interface SidebarProps {
  selectedTenseId: string;
  setSelectedTenseId: (id: string) => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ selectedTenseId, setSelectedTenseId, isSidebarOpen, setIsSidebarOpen }) => {
  const handleSelectTense = (id: string) => {
    setSelectedTenseId(id);
    if(window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
        <div className="p-4 border-b border-slate-700 flex items-center space-x-3">
            <BookOpenIcon className="h-8 w-8 text-sky-400" />
            <h1 className="text-xl font-bold text-white">English Tense Master</h1>
        </div>
        <nav className="flex-1 px-2 py-4 space-y-2 overflow-y-auto">
            {grammarData.map((category) => (
            <div key={category.category}>
                <h2 className="px-4 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                {category.category}
                </h2>
                <ul>
                {category.tenses.map((tense) => (
                    <li key={tense.id}>
                    <button
                        onClick={() => handleSelectTense(tense.id)}
                        className={`w-full text-left flex items-center px-4 py-2 text-sm rounded-md transition-colors duration-200 ${
                        selectedTenseId === tense.id
                            ? 'bg-sky-500 text-white font-semibold shadow-lg'
                            : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                        }`}
                    >
                        <i className={`fa-regular fa-clock mr-3 w-4 text-center ${selectedTenseId === tense.id ? 'text-white' : 'text-sky-300'}`}></i>
                        <span>{tense.englishName}</span>
                    </button>
                    </li>
                ))}
                </ul>
            </div>
            ))}
        </nav>
    </div>
  );


  return (
    <>
        {/* Mobile Sidebar */}
        <div className={`fixed inset-0 z-30 transition-opacity duration-300 ease-in-out lg:hidden ${isSidebarOpen ? 'bg-black bg-opacity-50' : 'pointer-events-none opacity-0'}`} onClick={() => setIsSidebarOpen(false)}></div>
        <div className={`fixed inset-y-0 left-0 z-40 w-64 bg-slate-800 transform transition-transform duration-300 ease-in-out lg:hidden ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            {sidebarContent}
        </div>

        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:w-64 lg:flex-shrink-0 bg-slate-800 shadow-2xl">
            {sidebarContent}
        </aside>
    </>
  );
};
