
import React, { useState, useEffect } from 'react';
import { Quiz as QuizType } from '../types';

interface QuizProps {
  quiz: QuizType;
}

export const Quiz: React.FC<QuizProps> = ({ quiz }) => {
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
    setScore(0);
  }, [quiz]);

  const handleAnswerChange = (questionId: number, answer: string) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const checkAnswers = () => {
    let correctAnswers = 0;
    quiz.questions.forEach(q => {
      if (answers[q.id] && answers[q.id].trim().toLowerCase() === q.answer.trim().toLowerCase()) {
        correctAnswers++;
      }
    });
    setScore(correctAnswers);
    setSubmitted(true);
  };
  
  const resetQuiz = () => {
    setAnswers({});
    setSubmitted(false);
    setScore(0);
  };

  const getBorderColor = (questionId: number, correctAnswer: string) => {
    if (!submitted) return 'border-slate-300 dark:border-slate-600';
    const userAnswer = answers[questionId]?.trim().toLowerCase();
    return userAnswer === correctAnswer.trim().toLowerCase() 
      ? 'border-green-500' 
      : 'border-red-500';
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden transition-shadow duration-300 hover:shadow-xl">
        <div className="p-5">
            <h3 className="flex items-center text-xl font-bold text-slate-700 dark:text-slate-200 mb-4">
                <i className="fas fa-pencil-alt mr-3 text-sky-500"></i>
                {quiz.title}
            </h3>
            <div className="space-y-6">
                {quiz.questions.map((q, index) => (
                <div key={q.id} className={`p-4 rounded-lg border-2 transition-colors ${getBorderColor(q.id, q.answer)}`}>
                    <p className="mb-3 text-slate-700 dark:text-slate-300">
                    <span className="font-bold mr-2">{index + 1}.</span>
                    {q.sentence.split('___')[0]}
                    {quiz.type === 'fill-in-the-blank' ? (
                        <input
                        type="text"
                        value={answers[q.id] || ''}
                        onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                        disabled={submitted}
                        className="mx-2 px-2 py-1 w-32 bg-slate-100 dark:bg-slate-700 border-b-2 border-slate-300 dark:border-slate-500 focus:outline-none focus:border-sky-500 rounded-t-md transition"
                        placeholder={q.verb}
                        />
                    ) : (
                        <span className="font-bold">___</span>
                    )}
                    {q.sentence.split('___')[1]}
                    </p>
                    
                    {quiz.type === 'multiple-choice' && (
                    <div className="flex flex-wrap gap-2">
                        {q.options?.map((option, optionIndex) => (
                        <button
                            key={optionIndex}
                            onClick={() => handleAnswerChange(q.id, option)}
                            disabled={submitted}
                            className={`px-4 py-2 text-sm rounded-full transition-all duration-200 border-2
                            ${submitted && option === q.answer ? 'bg-green-500 border-green-500 text-white' : ''}
                            ${submitted && answers[q.id] === option && option !== q.answer ? 'bg-red-500 border-red-500 text-white' : ''}
                            ${!submitted && answers[q.id] === option ? 'bg-sky-500 border-sky-500 text-white' : 'bg-transparent border-slate-300 dark:border-slate-600 hover:border-sky-500 hover:text-sky-500 dark:hover:text-sky-400'}`}
                        >
                            {option}
                        </button>
                        ))}
                    </div>
                    )}

                    {submitted && (
                    <div className="mt-2 text-sm">
                        {answers[q.id]?.trim().toLowerCase() === q.answer.trim().toLowerCase() ? (
                        <p className="text-green-600 dark:text-green-400 font-semibold flex items-center"><i className="fas fa-check-circle mr-2"></i> Correct!</p>
                        ) : (
                        <p className="text-red-600 dark:text-red-400 font-semibold flex items-center">
                            <i className="fas fa-times-circle mr-2"></i> Incorrect. Correct answer: <strong className="ml-2 underline">{q.answer}</strong>
                        </p>
                        )}
                    </div>
                    )}
                </div>
                ))}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
                {submitted ? (
                <div className="text-center sm:text-left">
                    <p className="text-lg font-bold text-slate-700 dark:text-slate-200">
                    Your Score: {score} / {quiz.questions.length}
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">
                    {score === quiz.questions.length ? 'Excellent work!' : 'Keep practicing!'}
                    </p>
                </div>
                ) : <div />}

                <div className="flex gap-4">
                    {!submitted ? (
                    <button
                        onClick={checkAnswers}
                        className="px-6 py-2 bg-sky-600 text-white font-semibold rounded-lg shadow-md hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-opacity-75 transition-transform transform hover:scale-105"
                    >
                        Check Answers
                    </button>
                    ) : (
                    <button
                        onClick={resetQuiz}
                        className="px-6 py-2 bg-slate-500 text-white font-semibold rounded-lg shadow-md hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-opacity-75 transition-transform transform hover:scale-105"
                    >
                        Try Again
                    </button>
                    )}
                </div>
            </div>
        </div>
    </div>
  );
};
