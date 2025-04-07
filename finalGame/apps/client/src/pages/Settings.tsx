import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTRPC } from "../utils/trpc";
import { useQuery } from "@tanstack/react-query";
import { useTheme } from '../ThemeContext'; // adjust path as needed

export default function GameSettings() {
  const { theme, setTheme } = useTheme();
  const trpc = useTRPC();
  const { data, isLoading, isError } = useQuery(trpc.gameSettings.queryOptions());
  const navigate = useNavigate();

  // Define theme-based classes
  const containerClasses = theme === "light" ? "bg-gray-100" : "bg-gray-900";
  const cardClasses = theme === "light" ? "bg-white" : "bg-gray-800";
  const textClasses = theme === "light" ? "text-light-txt" : "text-yellow-300";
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

    navigate(-1); // Go back to the previous page
  };



return (
    <main className={`min-h-screen ${containerClasses} ${textClasses} flex items-center justify-center p-4 transition-colors duration-300`}>
      <div className="rounded-lg shadow-lg p-8 w-full max-w-md border-2 border-yellow-300">
        <h1 className="text-center text-2xl font-bold mb-6 font-[cursive]">
          Game Settings
        </h1>
        <div className="space-y-6">
          {/* Difficulty Selector */}
          <div>
            <h2 className="block mb-2">
              <label htmlFor="difficulty">Difficulty</label>
            </h2>
            <select
              id="difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className={`${containerClasses} w-full px-3 py-2 input input-bordered focus:outline-none focus:border-yellow-400`}>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
          {/* Volume Slider */}
          <div>
            <h2 className="block mb-2">
              Volume Level: {volume}
            </h2>
            <label className="invisible" htmlFor="volume">Volume Level: {volume}</label>
            <input
              id="volume"
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-full"
            />
          </div>
          {/* Theme Selection */}
          <div>
            <h2 className="block mb-2">Theme</h2>
            <div className="flex space-x-3">
              <button 
                onClick={() => setTheme('light')}
                className={"flex-1 py-2 rounded transition-colors"}
              >
                Light
              </button>
              <button 
                onClick={() => setTheme('dark')}
                className={"flex-1 py-2 rounded transition-colors"}
              >
                Dark
              </button>
            </div>
          </div>
          {/* Save Button */}
          <div>
            <button 
              onClick={handleSave}
              className={`w-full ${theme === "light" ? "bg-yellow-200": "bg-yellow-800"} ${theme === "light" ? "hover:bg-yellow-300": "hover:bg-yellow-700"} py-2 rounded transition-colors`}
            >
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
