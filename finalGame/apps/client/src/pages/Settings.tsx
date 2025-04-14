import { useTheme } from '../ThemeContext';
import { useNavigate } from 'react-router-dom';

export default function GameSettings() {
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();

  // Define theme-based classes
  const containerClasses = theme === "light" ? "bg-gray-100" : "bg-black";
  const cardClasses = theme === "light" ? "bg-white" : "bg-gray-800";
  const textClasses = theme === "light" ? "text-gray-800" : "text-white";

  return (
    <main className={`min-h-screen ${containerClasses} ${textClasses} flex items-center justify-center p-4 transition-colors duration-300`}>
      <div className="rounded-lg shadow-lg p-8 w-full max-w-md border-2 border-yellow-300">
        <div className="mb-8">
          <button
            onClick={() => navigate('/main_menu')}
            className={`p-2 rounded transition-colors ${theme === 'light' ? 'hover:bg-gray-200' : 'hover:bg-gray-700'} absolute left-4 top-4`}
          >
            {/* Back Button Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <h1 className="text-2xl font-bold mb-6 font-[cursive] text-yellow-300 text-center">
            Settings
          </h1>
        </div>
        <div className="space-y-6">
          {/* Theme Selection */}
          <div>
            <h2 className={`block mb-2 ${textClasses} text-center font-[cursive]`}>Theme</h2>
            <div className="flex space-x-3">
              <button 
                onClick={() => setTheme('light')}
                className={`flex-1 py-2 rounded transition-colors font-[cursive] ${theme === 'light' ? 'bg-yellow-300 text-gray-800' : 'bg-gray-200 text-gray-800'}`}
              >
                Light
              </button>
              <button 
                onClick={() => setTheme('dark')}
                className={`flex-1 py-2 rounded transition-colors font-[cursive] ${theme === 'dark' ? 'bg-yellow-300 text-white' : 'bg-gray-200 text-gray-800'}`}
              >
                Dark
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
