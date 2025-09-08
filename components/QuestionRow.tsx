
import React from 'react';

interface AnswerBubbleProps {
  answerNumber: number;
  isSelected: boolean;
  onClick: () => void;
}

const AnswerBubble: React.FC<AnswerBubbleProps> = ({ answerNumber, isSelected, onClick }) => {
  const baseClasses = "w-10 h-10 rounded-full flex items-center justify-center font-semibold cursor-pointer transition-all duration-200 ease-in-out transform hover:scale-110";
  const selectedClasses = "bg-slate-800 text-white shadow-md";
  const unselectedClasses = "bg-white text-slate-600 border-2 border-slate-300 hover:bg-slate-100 hover:border-slate-400";

  return (
    <div
      onClick={onClick}
      className={`${baseClasses} ${isSelected ? selectedClasses : unselectedClasses}`}
      role="button"
      aria-pressed={isSelected}
    >
      {answerNumber}
    </div>
  );
};


interface QuestionRowProps {
  questionNumber: number;
  selectedAnswer: number | null;
  onSelectAnswer: (questionNumber: number, answerNumber: number) => void;
}

export const QuestionRow: React.FC<QuestionRowProps> = ({ questionNumber, selectedAnswer, onSelectAnswer }) => {
  const answerOptions = [1, 2, 3, 4, 5];

  return (
    <div className="flex items-center justify-between py-3 border-b border-slate-200 last:border-b-0">
      <div className="w-12 text-center">
        <span className="font-bold text-slate-700">{questionNumber}.</span>
      </div>
      <div className="flex items-center space-x-4 sm:space-x-6">
        {answerOptions.map((option) => (
          <AnswerBubble
            key={option}
            answerNumber={option}
            isSelected={selectedAnswer === option}
            onClick={() => onSelectAnswer(questionNumber, option)}
          />
        ))}
      </div>
    </div>
  );
};
