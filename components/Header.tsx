
import React from 'react';

export function Header() {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
        AI Story Weaver
      </h1>
      <p className="mt-2 text-lg text-slate-400">
        Bring your imagination to life with the power of AI.
      </p>
    </header>
  );
}
