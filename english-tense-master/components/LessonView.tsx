
import React from 'react';
import { Tense } from '../types';
import { Quiz } from './Quiz';

interface LessonViewProps {
  tense: Tense;
}

const InfoCard: React.FC<{title: string; children: React.ReactNode; icon: string}> = ({ title, children, icon }) => (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden mb-6 transition-shadow duration-300 hover:shadow-xl">
        <div className="p-5">
            <h3 className="flex items-center text-xl font-bold text-slate-700 dark:text-slate-200 mb-4">
                <i className={`fas ${icon} mr-3 text-sky-500`}></i>
                {title}
            </h3>
            <div className="text-slate-600 dark:text-slate-400 space-y-2">
                {children}
            </div>
        </div>
    </div>
);


export const LessonView: React.FC<LessonViewProps> = ({ tense }) => {
  return (
    <div className="space-y-8 animate-fade-in">
      <header className="pb-4">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-white">{tense.englishName}</h1>
        <p className="text-lg text-slate-500 dark:text-slate-400 mt-1">{tense.name}</p>
      </header>

      <InfoCard title="Description" icon="fa-info-circle">
        <p>{tense.description}</p>
      </InfoCard>

      <InfoCard title="Usage" icon="fa-lightbulb">
        <ul className="list-disc list-inside space-y-2">
          {tense.usage.map((use, index) => (
            <li key={index}>{use}</li>
          ))}
        </ul>
      </InfoCard>

      {tense.structure && (
         <InfoCard title="Structure" icon="fa-sitemap">
             <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-100 dark:bg-slate-700 text-xs text-slate-700 dark:text-slate-300 uppercase">
                        <tr>
                            <th scope="col" className="px-4 py-3 rounded-l-lg">Thể</th>
                            <th scope="col" className="px-4 py-3">Động từ thường</th>
                            {tense.structure.some(s => s.toBe) && <th scope="col" className="px-4 py-3 rounded-r-lg">Động từ "to be"</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {tense.structure.map((s, index) => (
                            <tr key={index} className="border-b border-slate-200 dark:border-slate-700">
                                <td className="px-4 py-3 font-medium">{s.type}</td>
                                <td className="px-4 py-3 font-mono bg-slate-50 dark:bg-slate-900/50">{s.regular}</td>
                                {tense.structure.some(s => s.toBe) && <td className="px-4 py-3 font-mono bg-slate-50 dark:bg-slate-900/50">{s.toBe || '-'}</td>}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </InfoCard>
      )}

      {tense.structureSimple && (
         <InfoCard title="Structure" icon="fa-sitemap">
            <div className="space-y-3">
                <p><strong className="font-semibold text-green-500">(+) Khẳng định:</strong> <code className="ml-2 font-mono bg-slate-100 dark:bg-slate-700 p-1 rounded text-sm">{tense.structureSimple.positive}</code></p>
                <p><strong className="font-semibold text-red-500">(-) Phủ định:</strong> <code className="ml-2 font-mono bg-slate-100 dark:bg-slate-700 p-1 rounded text-sm">{tense.structureSimple.negative}</code></p>
                <p><strong className="font-semibold text-blue-500">(?) Nghi vấn:</strong> <code className="ml-2 font-mono bg-slate-100 dark:bg-slate-700 p-1 rounded text-sm">{tense.structureSimple.question}</code></p>
            </div>
         </InfoCard>
      )}

       <InfoCard title="Examples" icon="fa-quote-left">
         <ul className="space-y-4">
            {tense.examples.map((ex, index) => (
                <li key={index} className="border-l-4 border-sky-500 pl-4">
                    <p className="font-semibold">{ex.sentence}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 italic">{ex.translation}</p>
                </li>
            ))}
         </ul>
       </InfoCard>

      <Quiz key={tense.id} quiz={tense.quiz} />
    </div>
  );
};
