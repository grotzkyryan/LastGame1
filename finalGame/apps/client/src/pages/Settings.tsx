import BackButton from '../components/BackButton';
import { useTheme } from '../ThemeContext';

export default function GameSettings() {
  const { theme, setTheme } = useTheme();

  // Define theme-based classes
  const containerClasses = theme === "light" ? "bg-gray-100" : "bg-black";
  const textClasses = theme === "light" ? "text-gray-800" : "text-white";
  const borderClasses = theme === "light" ? "border-gray-300" : "border-yellow-300";
  const headerClasses = theme === 'light' ? 'text-light-txt' : 'text-yellow-400'
  const unselectedBgClasses = theme === 'light' ? 'bg-yellow-50' : 'bg-gray-600/40 text-yellow-300';
  const selectedBgClasses = theme === 'light' ? 'bg-yellow-200 text-yellow-900 border-2 border-gray-300' : 'bg-yellow-900/70 text-yellow-300 border-2 border-yellow-300';

  return (
    <main className={`min-h-screen ${containerClasses} ${textClasses} flex items-center justify-center p-4 transition-colors duration-300`}>
      <div className={`rounded-lg shadow-lg p-8 w-full max-w-md border-2 ${borderClasses}`}>
        <div className="mb-8">
          <BackButton />
          <h1 className={`text-2xl font-bold mb-6 font-[cursive] text-center ${headerClasses}`}>
            Settings
          </h1>
        </div>
        <div className={`space-y-6 ${textClasses}`}>
          {/* Theme Selection */}
          <div>
            <h2 className={`block font-bold mb-2 text-center font-[cursive]`}>Theme</h2>
            <div className={`flex space-x-3`}>
              <button 
                onClick={() => setTheme('light')}
                className={`flex-1 py-2 rounded transition-colors font-[cursive] ${theme === 'light' ? selectedBgClasses : unselectedBgClasses}`}
              >
                Light
              </button>
              <button 
                onClick={() => setTheme('dark')}
                className={`flex-1 py-2 rounded transition-colors font-[cursive] ${theme === 'dark' ? selectedBgClasses : unselectedBgClasses}`}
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
