import React from 'react';
import { useTRPC } from "../utils/trpc";
import { useQuery } from "@tanstack/react-query";
import { useTheme } from '../ThemeContext';

export default function GameHelpPage() {
  const { theme } = useTheme();
  const trpc = useTRPC();
  const { data, isLoading, isError } = useQuery(trpc.gameHelp.queryOptions());

  // Define theme-based classes similar to the GameSettings page
  const containerClasses = theme === 'light' ? 'bg-gray-100' : 'bg-gray-900';
  const cardClasses = theme === 'light' ? 'bg-white' : 'bg-gray-800';
  const textClasses = theme === 'light' ? 'text-gray-800' : 'text-gray-200';

  if (isLoading) {
    return (
      <div className={`${containerClasses} min-h-screen flex items-center justify-center transition-colors duration-300`}>
        <p className={`text-xl ${textClasses}`}>Loading help...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className={`${containerClasses} min-h-screen flex items-center justify-center transition-colors duration-300`}>
        <p className="text-xl text-red-500">Error loading help.</p>
      </div>
    );
  }

  return (
    <div className={`${containerClasses} min-h-screen flex items-center justify-center p-4 transition-colors duration-300`}>
      <div className={`${cardClasses} rounded-lg shadow-lg p-8 w-full max-w-3xl transition-colors duration-300`}>
        <h1 className={`text-2xl font-bold mb-6 text-center ${textClasses}`}>Game Help &amp; Support</h1>
        <div className={`${textClasses} leading-relaxed`}>
          {data}
        </div>
      </div>
    </div>
  );
}
