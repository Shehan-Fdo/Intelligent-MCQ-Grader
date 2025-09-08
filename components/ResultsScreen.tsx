import React from 'react';
import type { Result, CorrectAnswerValue } from '../types';

interface ResultsScreenProps {
  results: Result[];
  totalQuestions: number;
  onReset: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({ results, totalQuestions, onReset }) => {
  const correctCount = results.filter(r => r.isCorrect).length;
  const incorrectResults = results.filter(r => !r.isCorrect);

  const formatAnswer = (answer: CorrectAnswerValue | null): string => {
    if (answer === null) return "Not Answered";
    if (Array.isArray(answer)) return answer.join(' or ');
    return answer.toString();
  };

  return (
    <>
      <header className="text-center mb-8">
        <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight">Test Results</h1>
      </header>
      <div className="bg-white rounded-2xl shadow-2xl shadow-slate-200 overflow-hidden">
        <div className="p-8 border-b border-slate-200 text-center">
          <p className="text-lg text-slate-600">You scored</p>
          <p className="text-6xl font-bold text-blue-600 my-2">{correctCount} / {totalQuestions}</p>
          <div className="mt-6">
            <button
              onClick={onReset}
              className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75 transition-colors"
            >
              Take Another Test
            </button>
          </div>
        </div>

        {incorrectResults.length > 0 && (
          <div className="p-4 sm:p-6">
            <h2 className="text-2xl font-bold text-slate-800 mb-4 text-center sm:text-left">Review Your Answers</h2>
            <div className="space-y-4 max-h-[50vh] overflow-y-auto p-2">
              {incorrectResults.map(result => (
                <div key={result.questionNumber} className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="font-bold text-lg text-slate-700">Question {result.questionNumber}</p>
                  <div className="mt-2 text-md sm:flex sm:justify-between sm:items-center">
                    <p className="text-red-700">Your Answer: <span className="font-semibold">{formatAnswer(result.userAnswer)}</span></p>
                    <p className="text-green-700 mt-1 sm:mt-0">Correct Answer: <span className="font-semibold">{formatAnswer(result.correctAnswer)}</span></p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
};
