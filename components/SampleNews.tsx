
import React from 'react';
import type { Sample } from '../constants';

interface SampleNewsProps {
  samples: Sample[];
  onSelectSample: (sample: Sample) => void;
}

const SampleNews: React.FC<SampleNewsProps> = ({ samples, onSelectSample }) => {
  return (
    <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
      <h3 className="text-lg font-semibold mb-3 text-center text-gray-300">نمونه‌ها برای دمو</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {samples.map((sample, index) => (
          <button
            key={index}
            onClick={() => onSelectSample(sample)}
            className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
              sample.type === 'Fake'
                ? 'bg-red-800/50 hover:bg-red-700/70 text-red-200 border border-red-700'
                : 'bg-green-800/50 hover:bg-green-700/70 text-green-200 border border-green-700'
            }`}
          >
            {sample.title}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SampleNews;
