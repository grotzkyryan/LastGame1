import React, { useState, useEffect } from 'react';
import { useTRPC } from "../utils/trpc";
import { useQuery } from "@tanstack/react-query";
import { useTheme } from '../ThemeContext'; // adjust path as needed

export default function GameSettings() {
  const { theme, setTheme } = useTheme();
  const trpc = useTRPC();
  const { data, isLoading, isError } = useQuery(trpc.gameSettings.queryOptions());

  // Define theme-based classes
  const containerClasses = theme === 'light' ? 'bg-gray-100' : 'bg-gray-900';
  const cardClasses = theme === 'light' ? 'bg-white' : 'bg-gray-800';
  const textClasses = theme === 'light' ? 'text-gray-800' : 'text-gray-200';
  const labelClasses = theme === 'light' ? 'text-gray-700' : 'text-gray-300';

  // Local state for settings
  const [difficulty, setDifficulty] = useState('Easy');
  const [volume, setVolume] = useState(50);

  // On mount (or when query data loads), check localStorage first
  useEffect(() => {
    const storedDifficulty = localStorage.getItem('gameSettings-difficulty');
    const storedVolume = localStorage.getItem('gameSettings-volume');

    if (storedDifficulty) {
      setDifficulty(storedDifficulty);
    }

    if (storedVolume) {
      setVolume(Number(storedVolume));
    } 
  }, [data]);

  // Save changes to localStorage when the button is clicked
  const handleSave = () => {
    localStorage.setItem('gameSettings-difficulty', difficulty);
    localStorage.setItem('gameSettings-volume', volume.toString());
    // Optionally, store the theme as well if needed:
    localStorage.setItem('gameSettings-theme', theme);
  };

  if (isLoading) {
    return (
      <div className={`${containerClasses} min-h-screen flex items-center justify-center transition-colors duration-300`}>
        <p className={`text-xl ${textClasses}`}>Loading settings...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className={`${containerClasses} min-h-screen flex items-center justify-center transition-colors duration-300`}>
        <p className="text-xl text-red-500">Error loading settings.</p>
      </div>
    );
  }

  return (
    <div className={`${containerClasses} min-h-screen flex items-center justify-center p-4 transition-colors duration-300`}>
      <div className={`${cardClasses} rounded-lg shadow-lg p-8 w-full max-w-md transition-colors duration-300`}>
        <h1 className={`text-2xl font-bold mb-6 text-center ${textClasses}`}>Game Settings</h1>
        <div className="space-y-6">
          {/* Difficulty Selector */}
          <div>
            <label htmlFor="difficulty" className={`${labelClasses} block mb-2`}>
              Difficulty
            </label>
            <select
              id="difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
          {/* Volume Slider */}
          <div>
            <label htmlFor="volume" className={`${labelClasses} block mb-2`}>
              Volume
            </label>
            <input
              id="volume"
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-full"
            />
            <p className={`${textClasses}`}>Volume: {volume}</p>
          </div>
          {/* Theme Selection */}
          <div>
            <label className={`${labelClasses} block mb-2`}>Theme</label>
            <div className="flex space-x-3">
              <button 
                onClick={() => setTheme('light')}
                className={`flex-1 py-2 rounded transition-colors ${
                  theme === 'light'
                    ? 'bg-blue-500 hover:bg-blue-600'
                    : 'bg-gray-500 hover:bg-gray-600'
                } text-white`}
              >
                Light
              </button>
              <button 
                onClick={() => setTheme('dark')}
                className={`flex-1 py-2 rounded transition-colors ${
                  theme === 'dark'
                    ? 'bg-blue-500 hover:bg-blue-600'
                    : 'bg-gray-500 hover:bg-gray-600'
                } text-white`}
              >
                Dark
              </button>
            </div>
          </div>
          {/* Save Button */}
          <div>
            <button 
              onClick={handleSave}
              className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition-colors"
            >
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
