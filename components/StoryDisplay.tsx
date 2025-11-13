
import React from 'react';
import { Spinner } from './Spinner';

interface StoryDisplayProps {
  story: string;
  isLoading: boolean;
  error: string | null;
}

export function StoryDisplay({ story, isLoading, error }: StoryDisplayProps) {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center text-center">
          <Spinner />
          <p className="mt-4 text-slate-400 animate-pulse">Weaving your tale from cosmic threads...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center text-red-400">
          <h3 className="font-bold">An Error Occurred</h3>
          <p className="mt-2 text-sm">{error}</p>
        </div>
      );
    }

    if (story) {
      return (
        <div 
          className="prose prose-invert max-w-none text-slate-300 whitespace-pre-wrap" 
          style={{ fontFamily: "'Lora', serif" }}
        >
          {story}
        </div>
      );
    }

    return (
      <div className="text-center text-slate-500">
        <p>Your story awaits...</p>
        <p className="text-sm mt-2">Fill out the form and let the magic begin.</p>
      </div>
    );
  };

  return (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg h-full flex items-center justify-center min-h-[300px] overflow-y-auto">
      {renderContent()}
    </div>
  );
}
