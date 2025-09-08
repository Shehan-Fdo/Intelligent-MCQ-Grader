export type UserAnswers = {
  [questionNumber: number]: number | null;
};

export type CorrectAnswerValue = number | number[];

export type CorrectAnswers = {
  [questionNumber: number]: CorrectAnswerValue | null;
};

export type Result = {
  questionNumber: number;
  userAnswer: number | null;
  correctAnswer: CorrectAnswerValue | null;
  isCorrect: boolean;
};
