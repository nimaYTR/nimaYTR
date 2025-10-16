
import React from 'react';
import type { AnalysisResult } from '../types';
import GaugeChart from './GaugeChart';

interface ResultDisplayProps {
  result: AnalysisResult;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  const isFake = result.verdict === 'FAKE';
  const verdictColor = isFake ? 'text-red-400' : 'text-green-400';
  const verdictText = isFake ? 'خبر جعلی' : 'خبر واقعی';

  return (
    <div className="w-full flex flex-col items-center justify-center text-center animate-fade-in">
      <div className="w-48 h-48">
        <GaugeChart value={result.confidence} isFake={isFake} />
      </div>
      <h2 className={`text-4xl font-bold mt-4 ${verdictColor}`}>
        {verdictText}
      </h2>
      <p className="text-gray-400 mt-1">
        با اطمینان {result.confidence}%
      </p>
      <div className="mt-6 text-right w-full max-w-md bg-gray-900 p-4 rounded-lg border border-gray-700" dir="auto">
        <h3 className="text-lg font-semibold mb-2 text-gray-200">توضیحات مدل:</h3>
        <p className="text-gray-300 whitespace-pre-wrap">{result.explanation}</p>
      </div>
    </div>
  );
};

export default ResultDisplay;
