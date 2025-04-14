import { useTRPC } from "../utils/trpc";
import { useQuery } from "@tanstack/react-query";
import { useTheme } from '../ThemeContext';
import { useNavigate, Link } from 'react-router-dom';

export default function GameHelpPage() {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const trpc = useTRPC();
  const { data, isLoading, isError } = useQuery(trpc.gameHelp.queryOptions());

  // Define theme-based classes similar to the GameSettings page
  const containerClasses = theme === 'light' ? 'bg-gray-100' : 'bg-black';
  const cardClasses = theme === 'light' ? 'bg-white' : 'bg-gray-900/60';

  const borderClasses = theme === 'light' ? 'border-light-txt' : 'border-yellow-300';

  return (
    <div className={`${containerClasses} ${borderClasses} min-h-screen relative transition-colors duration-300`}>
      <button
        onClick={() => navigate('/main_menu')}
        className={`p-2 rounded-full transition-all transform hover:scale-110 bg-gradient-to-br from-yellow-300 to-yellow-500 shadow-lg absolute left-4 top-4 border-2 border-yellow-600`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
      </button>
      
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className={`${cardClasses} rounded-lg shadow-lg p-8 w-full max-w-3xl transition-colors duration-300`}>
          <h1 className="text-center text-5xl text-yellow-300 font-[cursive] mb-8">
            Game Help &amp; Support
          </h1>
          <div className="text-yellow-300 leading-relaxed text-lg">
            {isLoading ? (
              <div className="text-center">Loading help content...</div>
            ) : isError ? (
              <div className="text-center text-red-500">Error loading help content. Please try again later.</div>
            ) : (
              <div>
                {data || "Welcome to the help section! Here you can find guides and tips for playing The Ultimate Last Game."}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
