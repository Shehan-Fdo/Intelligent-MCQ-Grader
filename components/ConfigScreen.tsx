import React, { useState } from 'react';

interface ConfigScreenProps {
    onStartTest: (durationInSeconds: number) => void;
}

export const ConfigScreen: React.FC<ConfigScreenProps> = ({ onStartTest }) => {
    const [minutes, setMinutes] = useState<string>('120');
    const [error, setError] = useState<string>('');

    const handleStart = () => {
        const durationInMinutes = parseInt(minutes, 10);
        if (!isNaN(durationInMinutes) && durationInMinutes > 0) {
            onStartTest(durationInMinutes * 60);
            setError('');
        } else {
            setError("Please enter a valid, positive number of minutes.");
        }
    };
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setMinutes(e.target.value);
        if (error) {
            setError('');
        }
    }

    return (
        <div className="bg-white p-8 rounded-2xl shadow-2xl shadow-slate-200 text-center">
            <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight mb-4">Test Configuration</h1>
            <p className="text-slate-600 mb-8">Set the countdown timer for your test.</p>

            <div className="max-w-xs mx-auto">
                <label htmlFor="duration-minutes" className="block text-lg font-semibold text-slate-700 mb-2">
                    Duration (in minutes)
                </label>
                <input
                    id="duration-minutes"
                    type="number"
                    value={minutes}
                    onChange={handleInputChange}
                    className="w-full text-center p-3 text-xl border-2 border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-colors duration-200"
                    placeholder="e.g., 120"
                    min="1"
                />
                 {error && <p className="mt-2 text-red-500 text-sm">{error}</p>}
            </div>

            <div className="mt-8">
                <button
                    onClick={handleStart}
                    className="w-full max-w-xs px-6 py-4 bg-green-500 text-white font-bold text-lg rounded-lg shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-75 transition-colors"
                >
                    Start Test
                </button>
            </div>
        </div>
    );
};
