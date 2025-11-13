
import React, { useState } from 'react';
import { Genre } from '../types';
import { GENRES } from '../constants';

interface StoryInputFormProps {
  onGenerate: (topic: string, genre: Genre) => void;
  isLoading: boolean;
}

export function StoryInputForm({ onGenerate, isLoading }: StoryInputFormProps) {
  const [topic, setTopic] = useState<string>('');
  const [selectedGenre, setSelectedGenre] = useState<Genre>(Genre.Fantasy);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim()) {
      onGenerate(topic, selectedGenre);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-slate-800 p-6 rounded-lg shadow-lg h-full flex flex-col">
      <div className="flex-grow">
        <label htmlFor="topic" className="block text-sm font-medium text-slate-300 mb-2">
          What is your story about?
        </label>
        <textarea
          id="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g., A lost astronaut finds a mysterious alien artifact..."
          className="w-full h-36 p-3 bg-slate-900 border border-slate-700 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors placeholder-slate-500"
          required
        />
      </div>

      <div className="mt-6">
        <h3 className="text-sm font-medium text-slate-300 mb-3">Choose a genre:</h3>
        <div className="flex flex-wrap gap-2">
          {GENRES.map((genre) => (
            <button
              key={genre}
              type="button"
              onClick={() => setSelectedGenre(genre)}
              className={`px-4 py-2 text-sm font-semibold rounded-full transition-all duration-200 ${
                selectedGenre === genre
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <button
          type="submit"
          disabled={isLoading || !topic.trim()}
          className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 disabled:bg-slate-600 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-purple-500 transition-colors"
        >
          {isLoading ? 'Weaving...' : 'Weave My Story'}
        </button>
      </div>
    </form>
  );
}
