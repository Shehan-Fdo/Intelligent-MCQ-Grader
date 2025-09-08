import React, { useRef, useState } from 'react';

interface UploadScreenProps {
  onFileSelected: (file: File) => void;
  onTextSubmitted: (text: string) => void;
  isLoading: boolean;
  error: string | null;
}

export const UploadScreen: React.FC<UploadScreenProps> = ({ onFileSelected, onTextSubmitted, isLoading, error }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [pastedJson, setPastedJson] = useState<string>('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      onFileSelected(file);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };
  
  const handleTextChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setPastedJson(event.target.value);
  };
  
  const handleSubmitText = () => {
    onTextSubmitted(pastedJson);
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-2xl shadow-slate-200">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight mb-4">Intelligent MCQ Grader</h1>
        <p className="text-slate-600 mb-8">Upload your JSON answer key or paste the content directly below.</p>
      </div>
      
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-10">
            <svg className="animate-spin h-8 w-8 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="mt-4 text-slate-600 font-semibold">Analyzing with Gemini...</p>
        </div>
      ) : (
        <>
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="application/json"
            />
            
            <button
                onClick={triggerFileSelect}
                className="w-full max-w-sm mx-auto block px-6 py-4 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75 transition-all duration-200"
            >
                Select Answer Key (.json)
            </button>

            {fileName && <p className="mt-4 text-center text-slate-500">Selected file: {fileName}</p>}

            <div className="my-6 flex items-center">
                <div className="flex-grow border-t border-slate-200"></div>
                <span className="flex-shrink mx-4 text-slate-500 font-semibold text-sm">OR</span>
                <div className="flex-grow border-t border-slate-200"></div>
            </div>

            <div className="w-full">
                <textarea
                    value={pastedJson}
                    onChange={handleTextChange}
                    placeholder={'Paste your JSON here...'}
                    className="w-full p-4 border-2 border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-colors duration-200 font-mono text-sm bg-slate-50"
                    rows={8}
                    aria-label="Paste JSON answer key content"
                />
                 <button
                    onClick={handleSubmitText}
                    disabled={!pastedJson.trim()}
                    className="mt-4 w-full max-w-sm mx-auto block px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-opacity-75 transition-all duration-200 disabled:bg-slate-400 disabled:cursor-not-allowed"
                >
                    Analyze Pasted Content
                </button>
            </div>

            {error && <p className="mt-6 text-center text-red-500 font-semibold">{error}</p>}
        </>
      )}
    </div>
  );
};