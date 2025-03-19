import { Link } from 'react-router-dom';
import { useTheme } from '../ThemeContext'; // Adjust the path if necessary
import myLogo from '../assets/LastGameLogo.png'
export default function MainMenuPage() {
  const { theme } = useTheme();

  // Define classes based on the current theme
  const containerClasses = theme === 'light' ? 'bg-gray-100' : 'bg-gray-900';
  const cardClasses = theme === 'light' ? 'bg-white' : 'bg-gray-800';
  const textClasses = theme === 'light' ? 'text-gray-800' : 'text-gray-200';

  const mainMenuData = {
    title: "Last Game",
    items: [
      { label: "New Game", path: "/create_campaign" },
      { label: "Load Game", path: "/load_game" },
      { label: "Settings", path: "/settings" },
      { label: "Help", path: "/help" },
      { label: "Quit", path: "/quit" },
    ],
  };

  return (
    <div className={`min-h-screen ${containerClasses} flex items-center justify-center border-9 border-yellow-500 transition-colors duration-300`}>
      {/* Wrap image and card in a vertical flex container */}
      <div className="flex flex-col items-center">
        <img
          src={myLogo}
          alt="Logo"
          className="w-24 h-24 mx-auto mb-4" // Adjust size and margins as needed
        />
        <div className={`${cardClasses} rounded-lg shadow-xl p-8 w-full max-w-md transition-colors duration-300`}>
          <h1 className={`text-3xl font-bold text-center mb-6 ${textClasses}`}>
            {mainMenuData.title}
          </h1>
          <ul>
            {mainMenuData.items.map((item) => (
              <li key={item.path} className="mb-4">
                <Link
                  to={item.path}
                  className="block text-center bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
