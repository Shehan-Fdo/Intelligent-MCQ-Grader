import React, { useState, useEffect, useCallback } from 'react';
import { QuestionRow } from './QuestionRow';
import type { UserAnswers } from '../types';

interface TestScreenProps {
  duration: number; // in seconds
  answers: UserAnswers;
  onSelectAnswer: (questionNumber: number, answerNumber: number) => void;
  onSubmit: () => void;
  onReset: () => void;
}

const TOTAL_QUESTIONS: number = 50;

export const TestScreen: React.FC<TestScreenProps> = ({ duration, answers, onSelectAnswer, onSubmit, onReset }) => {
  const [timeLeft, setTimeLeft] = useState(duration);

  const stableOnSubmit = useCallback(onSubmit, []);

  useEffect(() => {
    if (timeLeft <= 0) {
      stableOnSubmit();
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft(prevTime => prevTime - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft, stableOnSubmit]);
  
  const formatTime = (seconds: number): string => {
    const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
    const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  const getProgress = (): number => {
    const answeredCount = Object.values(answers).filter(answer => answer !== null).length;
    if (TOTAL_QUESTIONS === 0) return 0;
    return Math.round((answeredCount / TOTAL_QUESTIONS) * 100);
  };
  const progress = getProgress();

  return (
    <>
      <header className="text-center mb-8">
        <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight">MCQ Answer Sheet</h1>
        <p className="mt-2 text-lg text-slate-600">Select one answer for each question.</p>
      </header>

      <div className="bg-white rounded-2xl shadow-2xl shadow-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200">
            <div className="flex flex-wrap justify-between items-center gap-4">
                <div className="flex-grow">
                    <h2 className="text-xl font-bold text-slate-700">{TOTAL_QUESTIONS} Questions</h2>
                    <div className="mt-2 w-full bg-slate-200 rounded-full h-2.5">
                    <div className="bg-blue-600 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
                    </div>
                    <p className="text-sm text-slate-500 mt-1">{progress}% Complete</p>
                </div>
                <div className="text-center">
                    <div className="text-sm font-semibold text-slate-500">Time Remaining</div>
                    <div className="text-2xl font-bold text-slate-800 tracking-wider">{formatTime(timeLeft)}</div>
                </div>
            </div>
            <div className="mt-4 text-center">
                 <button
                    onClick={onReset}
                    className="px-5 py-2.5 bg-red-500 text-white font-semibold rounded-lg shadow-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-75 transition-colors"
                >
                    Reset All &amp; Change Settings
                </button>
            </div>
        </div>

        <div className="p-4 sm:p-6 max-h-[55vh] overflow-y-auto">
          {Object.keys(answers).map(qNumberStr => {
            const qNumber = parseInt(qNumberStr, 10);
            return (
              <QuestionRow
                key={qNumber}
                questionNumber={qNumber}
                selectedAnswer={answers[qNumber]}
                onSelectAnswer={onSelectAnswer}
              />
            );
          })}
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-200 text-center">
            <button
                onClick={onSubmit}
                className="w-full max-w-xs px-6 py-3 bg-green-500 text-white font-bold text-lg rounded-lg shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-75 transition-colors"
                aria-label="Submit your answers for grading"
            >
                Submit & Grade
            </button>
        </div>
      </div>
    </>
  );
};