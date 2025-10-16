import React from 'react';

interface NewsInputProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onAnalyze: () => void;
  isLoading: boolean;
  isListening: boolean;
  onToggleListening: () => void;
  hasSpeechRecognition: boolean;
}

const MicrophoneIcon: React.FC<{isListening: boolean}> = ({ isListening }) => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      className={`w-6 h-6 transition-colors ${isListening ? 'text-white' : 'text-gray-300'}`}
    >
      <path d="M8.25 4.5a3.75 3.75 0 1 1 7.5 0v8.25a3.75 3.75 0 1 1-7.5 0V4.5Z" />
      <path d="M6 10.5a.75.75 0 0 1 .75.75v1.5a5.25 5.25 0 1 0 10.5 0v-1.5a.75.75 0 0 1 1.5 0v1.5a6.75 6.75 0 1 1-13.5 0v-1.5A.75.75 0 0 1 6 10.5Z" />
    </svg>
);

const NewsInput: React.FC<NewsInputProps> = ({ value, onChange, onAnalyze, isLoading, isListening, onToggleListening, hasSpeechRecognition }) => {
  return (
    <div className="flex flex-col space-y-4">
      <textarea
        value={value}
        onChange={onChange}
        placeholder="متن خبر برای راستی‌آزمایی را اینجا وارد کنید یا از دکمه ضبط صدا استفاده کنید..."
        className="w-full h-80 p-4 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 resize-none"
        dir="auto"
      />
      <div className="flex items-center space-x-3 space-x-reverse">
        <button
          onClick={onAnalyze}
          disabled={isLoading || !value || isListening}
          className="flex-grow px-6 py-3 text-lg font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-blue-500 transition-all duration-300 transform hover:scale-105 disabled:scale-100"
        >
          {isLoading ? 'در حال تحلیل...' : 'تحلیل خبر'}
        </button>
        {hasSpeechRecognition && (
          <button
            onClick={onToggleListening}
            disabled={isLoading}
            className={`p-3 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50 ${
              isListening ? 'bg-red-600 animate-pulse' : 'bg-gray-700 hover:bg-gray-600'
            }`}
            title={isListening ? 'توقف ضبط' : 'شروع ضبط صدا'}
            aria-label={isListening ? 'توقف ضبط' : 'شروع ضبط صدا'}
          >
            <MicrophoneIcon isListening={isListening} />
          </button>
        )}
      </div>
    </div>
  );
};

export default NewsInput;
