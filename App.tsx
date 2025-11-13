
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { StoryInputForm } from './components/StoryInputForm';
import { StoryDisplay } from './components/StoryDisplay';
import { generateStory } from './services/geminiService';
import { Genre } from './types';

function App() {
  const [story, setStory] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateStory = useCallback(async (topic: string, genre: Genre) => {
    setIsLoading(true);
    setError(null);
    setStory('');

    try {
      const generatedStory = await generateStory(topic, genre);
      setStory(generatedStory);
    } catch (err) {
      if (err instanceof Error) {
        setError(`Failed to weave your story. Please try again. Error: ${err.message}`);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <Header />
        <main className="mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="flex flex-col">
              <h2 className="text-2xl font-bold text-purple-400 mb-4">Craft Your Tale</h2>
              <StoryInputForm onGenerate={handleGenerateStory} isLoading={isLoading} />
            </div>
            <div className="flex flex-col">
               <h2 className="text-2xl font-bold text-purple-400 mb-4">Your Woven Story</h2>
              <StoryDisplay story={story} isLoading={isLoading} error={error} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
