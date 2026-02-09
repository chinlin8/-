
import React, { useState } from 'react';

interface SearchSectionProps {
  onSearch: (model: string) => void;
  isLoading: boolean;
}

export const SearchSection: React.FC<SearchSectionProps> = ({ onSearch, isLoading }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
    }
  };

  const suggestions = ["Boeing 747", "Airbus A350", "Concorde", "Cessna 172", "F-22 Raptor"];

  return (
    <section className="bg-blue-600 py-16 px-4">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">
          探索您心儀的飛機
        </h2>
        <p className="text-blue-100 mb-8 text-lg">
          輸入飛機型號，了解其獨特之處與辨識技巧。
        </p>
        
        <form onSubmit={handleSubmit} className="relative max-w-2xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="例如: Boeing 787 或 A380..."
            className="w-full px-6 py-4 rounded-full text-lg focus:outline-none focus:ring-4 focus:ring-blue-300 shadow-xl pr-32 text-slate-800"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading}
            className="absolute right-2 top-2 bottom-2 bg-blue-700 hover:bg-blue-800 text-white px-8 rounded-full font-bold transition-all flex items-center disabled:bg-blue-300"
          >
            {isLoading ? (
              <svg className="animate-spin h-5 w-5 mr-2 text-white" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : '探索'}
          </button>
        </form>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => { setInput(s); onSearch(s); }}
              className="px-4 py-1.5 bg-blue-500 bg-opacity-30 hover:bg-opacity-50 text-white rounded-full text-sm border border-blue-400 transition-all"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
