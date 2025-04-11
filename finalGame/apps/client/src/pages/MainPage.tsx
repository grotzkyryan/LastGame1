import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../ThemeContext"; 
import myLogo from "../assets/LastGameLogo.png";

export default function MainMenuPage() {
  const navigate = useNavigate();
  // Access the current theme
  const { theme } = useTheme();

  // Conditionally set container background based on theme
  const containerClasses = theme === "light" ? "bg-gray-100" : "bg-black";

  const handleLogout = async () => {
    try {
      const response = await fetch('/api/logout', {
        method: 'GET',
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error('Logout failed');
      }

      // Show success message
      alert('Successfully logged out!');
      
      // Navigate to login page after successful logout
      navigate('/', { replace: true });
    } catch (error) {
      console.error('Logout error:', error);
      alert('Failed to logout. Please try again.');
    }
  };

  const mainMenuData = {
    title: "The Ultimate Last Game",
    items: [
      { label: "New Game", path: "/create_campaign" },
      { label: "Load Game", path: "/campaign_list" },
      { label: "Settings", path: "/settings" },
      { label: "Help", path: "/help" },
      { label: "Quit", onClick: handleLogout },
    ],
  };

  return (
    <div className={`min-h-screen ${containerClasses} flex items-center justify-center`}>
      <div className="flex flex-col items-center">
        {/* Optional logo at the top */}
        <img
          src={myLogo}
          alt="Logo"
          className="w-24 h-24 mb-6"
        />

        {/* Main content container (no border) */}
        <div className="w-full max-w-md p-8">
          {/* Title in a fancy cursive font */}
          <h1 className="text-center text-5xl text-yellow-300 font-[cursive] mb-8">
            {mainMenuData.title}
          </h1>

          {/* Menu items */}
          <ul className="space-y-4">
            {mainMenuData.items.map((item) => (
              <li key={item.path || item.label}>
                {item.onClick ? (
                  <button
                    onClick={item.onClick}
                    className="
                      block
                      w-full
                      text-center
                      bg-yellow-500
                      text-3xl
                      text-red-700
                      font-[cursive]
                      py-3
                      rounded
                      shadow-md
                      hover:bg-yellow-400
                      transition-colors
                    "
                  >
                    {item.label}
                  </button>
                ) : (
                  <Link
                    to={item.path}
                    className="
                      block
                      w-full
                      text-center
                      bg-yellow-500
                      text-3xl
                      text-red-700
                      font-[cursive]
                      py-3
                      rounded
                      shadow-md
                      hover:bg-yellow-400
                      transition-colors
                    "
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
