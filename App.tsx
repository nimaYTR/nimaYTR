import React, { useState, useCallback, useRef, useEffect } from 'react';
import Header from './components/Header';
import NewsInput from './components/NewsInput';
import ResultDisplay from './components/ResultDisplay';
import Loader from './components/Loader';
import { analyzeNews } from './services/geminiService';
import type { AnalysisResult } from './types';

// SpeechRecognition type might not be on the window object by default
interface CustomWindow extends Window {
  SpeechRecognition: any;
  webkitSpeechRecognition: any;
}
declare const window: CustomWindow;


const App: React.FC = () => {
  const [newsText, setNewsText] = useState<string>('');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null); // To hold the SpeechRecognition instance

  // Initialize Speech Recognition
  useEffect(() => {
    if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'fa-IR'; // Set language to Persian

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.onerror = (event: any) => {
        setError(`خطای تشخیص گفتار: ${event.error}`);
        setIsListening(false);
      };

      recognition.onresult = (event: any) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          }
        }
        // Append only the final part of the transcript
        setNewsText(prevText => (prevText ? prevText + ' ' : '') + finalTranscript);
      };
      
      recognitionRef.current = recognition;
    } else {
        console.warn("Speech Recognition not supported in this browser.");
    }
  }, []);

  const handleAnalyze = useCallback(async () => {
    if (!newsText.trim()) {
      setError('لطفاً متن خبر را برای تحلیل وارد کنید.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const result = await analyzeNews(newsText);
      setAnalysisResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'یک خطای ناشناخته رخ داد.');
    } finally {
      setIsLoading(false);
    }
  }, [newsText]);
  
  const handleToggleListening = () => {
      if (!recognitionRef.current) return;
      if (isListening) {
          recognitionRef.current.stop();
      } else {
          recognitionRef.current.start();
      }
  };
  
  const hasSpeechRecognition = !!recognitionRef.current;

  return (
    <div className="min-h-screen text-gray-200 font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl mx-auto flex flex-col flex-grow">
        <Header />
        <main className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 flex-grow">
          <div>
            <NewsInput
              value={newsText}
              onChange={(e) => setNewsText(e.target.value)}
              onAnalyze={handleAnalyze}
              isLoading={isLoading}
              isListening={isListening}
              onToggleListening={handleToggleListening}
              hasSpeechRecognition={hasSpeechRecognition}
            />
          </div>
          <div className="relative min-h-[300px] lg:min-h-full bg-gray-800/50 rounded-lg p-6 border border-gray-700 flex items-center justify-center">
            {isLoading ? (
              <Loader />
            ) : error ? (
              <div className="text-center text-red-400">
                <h3 className="text-lg font-semibold">خطا</h3>
                <p>{error}</p>
              </div>
            ) : analysisResult ? (
              <ResultDisplay result={analysisResult} />
            ) : (
              <div className="text-center text-gray-500">
                <h3 className="text-xl font-semibold">آماده برای راستی‌آزمایی</h3>
                <p className="mt-2">متن خبر خود را وارد کرده و دکمه «تحلیل خبر» را بزنید.</p>
              </div>
            )}
          </div>
        </main>
        <footer className="text-center py-6 mt-auto text-gray-500 text-sm">
            <p>حق نشر محفوظ است -گروه علاقه مندان هوش مصنوعی - سردشت</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
