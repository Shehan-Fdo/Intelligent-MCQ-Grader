import React, { useState, useCallback } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import { UploadScreen } from './components/UploadScreen';
import { ConfigScreen } from './components/ConfigScreen';
import { TestScreen } from './components/TestScreen';
import { ResultsScreen } from './components/ResultsScreen';
import type { UserAnswers, CorrectAnswers, Result } from './types';

const TOTAL_QUESTIONS: number = 50;

const initializeAnswers = (): UserAnswers => {
  const initialAnswers: UserAnswers = {};
  for (let i = 1; i <= TOTAL_QUESTIONS; i++) {
    initialAnswers[i] = null;
  }
  return initialAnswers;
};

const App: React.FC = () => {
    const [appState, setAppState] = useState<'upload' | 'config' | 'test' | 'results'>('upload');
    const [userAnswers, setUserAnswers] = useState<UserAnswers>(initializeAnswers);
    const [correctAnswers, setCorrectAnswers] = useState<CorrectAnswers | null>(null);
    const [results, setResults] = useState<Result[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [timerDuration, setTimerDuration] = useState<number>(7200); // Default 2 hours in seconds

    const handleSelectAnswer = useCallback((questionNumber: number, answerNumber: number) => {
        setUserAnswers(prevAnswers => ({
            ...prevAnswers,
            [questionNumber]: prevAnswers[questionNumber] === answerNumber ? null : answerNumber,
        }));
    }, []);

    const processJsonContent = useCallback(async (jsonContent: string) => {
        setIsLoading(true);
        setError(null);

        if (!jsonContent.trim()) {
            setError("The provided content is empty. Please upload a file or paste JSON content.");
            setIsLoading(false);
            return;
        }

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            
            const response = await ai.models.generateContent({
                model: "gemini-2.5-flash",
                contents: `Analyze the following JSON content which contains exam answers. Your task is to extract the question-answer pairs. The structure of the JSON may vary. The output must be a JSON array of objects. Each object should have a "question" key (with the question number as an integer) and an "answer" key (with the correct answer as an integer or an array of integers). Here is the content: ${jsonContent}`,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            question: {
                              type: Type.INTEGER,
                              description: 'The question number.'
                            },
                            answer: {
                              oneOf: [
                                { type: Type.INTEGER },
                                { type: Type.ARRAY, items: { type: Type.INTEGER } }
                              ],
                              description: 'The correct answer, can be one or more numbers.'
                            }
                          },
                          required: ['question', 'answer']
                        }
                    },
                },
            });

            const parsedJson = JSON.parse(response.text);
            const formattedAnswers: CorrectAnswers = {};

            if (Array.isArray(parsedJson)) {
                for (const item of parsedJson) {
                    if (item && typeof item.question === 'number' && item.answer !== undefined) {
                        formattedAnswers[item.question] = item.answer;
                    }
                }
            }

            const finalCorrectAnswers: CorrectAnswers = {};
            for (let i = 1; i <= TOTAL_QUESTIONS; i++) {
                finalCorrectAnswers[i] = formattedAnswers[i] || null;
            }

            setCorrectAnswers(finalCorrectAnswers);
            setAppState('config');
        } catch (e) {
            console.error("Error processing answer sheet:", e);
            setError("Failed to parse the answer sheet. Please ensure it's a valid JSON and try again.");
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handleFileSelected = useCallback(async (file: File) => {
        const fileContent = await file.text();
        await processJsonContent(fileContent);
    }, [processJsonContent]);

    const handleTextSubmitted = useCallback(async (text: string) => {
        await processJsonContent(text);
    }, [processJsonContent]);

    const handleStartTest = useCallback((durationInSeconds: number) => {
        setTimerDuration(durationInSeconds);
        setAppState('test');
    }, []);

    const handleSubmit = useCallback(() => {
        if (!correctAnswers) return;

        const newResults: Result[] = [];
        for (let i = 1; i <= TOTAL_QUESTIONS; i++) {
            const userAns = userAnswers[i];
            const correctAns = correctAnswers[i];
            let isCorrect = false;

            if (userAns !== null && correctAns !== null) {
                if (Array.isArray(correctAns)) {
                    isCorrect = correctAns.includes(userAns);
                } else {
                    isCorrect = userAns === correctAns;
                }
            }

            newResults.push({
                questionNumber: i,
                userAnswer: userAns,
                correctAnswer: correctAns,
                isCorrect: isCorrect,
            });
        }
        setResults(newResults);
        setAppState('results');
    }, [userAnswers, correctAnswers]);

    const handleReset = useCallback(() => {
        setAppState('upload');
        setUserAnswers(initializeAnswers());
        setCorrectAnswers(null);
        setResults([]);
        setError(null);
        setIsLoading(false);
    }, []);

    const renderContent = () => {
        switch (appState) {
            case 'upload':
                return <UploadScreen onFileSelected={handleFileSelected} onTextSubmitted={handleTextSubmitted} isLoading={isLoading} error={error} />;
            case 'config':
                return <ConfigScreen onStartTest={handleStartTest} />;
            case 'test':
                return <TestScreen duration={timerDuration} answers={userAnswers} onSelectAnswer={handleSelectAnswer} onSubmit={handleSubmit} onReset={handleReset} />;
            case 'results':
                return <ResultsScreen results={results} totalQuestions={TOTAL_QUESTIONS} onReset={handleReset} />;
            default:
                return null;
        }
    };

    return (
        <main className="bg-slate-100 min-h-screen font-sans p-4 sm:p-6 md:p-8 flex items-center justify-center">
            <div className="max-w-2xl w-full mx-auto">
                {renderContent()}
                <footer className="text-center mt-8 text-sm text-slate-500">
                    <p>Built with React, Tailwind CSS, and Gemini</p>
                </footer>
            </div>
        </main>
    );
};

export default App;