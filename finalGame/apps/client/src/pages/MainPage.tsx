import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../ThemeContext"; 
import myLogo from "../assets/LastGameLogo.png";
import { useState, useEffect } from "react";

export default function MainMenuPage() {
  const navigate = useNavigate();
  // Access the current theme
  const { theme } = useTheme();
  // State for notification
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");

  // Conditionally set container background based on theme
  const containerClasses = theme === "light" ? "bg-gray-100" : "bg-black";
  const textClasses = theme === "light" ? "text-light-txt" : "text-yellow-300";
  
  // Hide notification after timeout
  useEffect(() => {
    if (showNotification) {
      const timer = setTimeout(() => {
        setShowNotification(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showNotification]);

  const handleLogout = async () => {
    try {
      const response = await fetch('/api/logout', {
        method: 'GET',
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error('Logout failed');
      }

      // Clear authentication state from localStorage
      localStorage.removeItem('isLoggedIn');
      // If you stored username or other user data, clear those too
      // localStorage.removeItem('username');

      // Show custom notification
      setNotificationMessage("Successfully logged out!");
      setShowNotification(true);
      
      // Navigate to login page after a short delay
      setTimeout(() => {
        navigate('/', { replace: true });
      }, 1500);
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
    <div className={`min-h-screen ${containerClasses} ${textClasses} flex items-center justify-center relative`}>
      {/* Custom Notification */}
      {showNotification && (
        <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 animate-bounce">
          <div className={`
            py-3 px-6 rounded-lg shadow-lg 
            ${theme === "light" ? "bg-yellow-100 text-yellow-800 border-yellow-300" : "bg-yellow-800 text-yellow-100 border-yellow-600"} 
            border-2 font-[cursive] text-xl flex items-center transition-all duration-300
          `}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {notificationMessage}
          </div>
        </div>
      )}
      
      <div className="flex flex-col items-center">
        {/* Logo at the top */}
        <img
          src={myLogo}
          alt="Logo"
          className="w-24 h-24 mb-6"
        />

        {/* Main content container (no border) */}
        <main className="w-full max-w-md p-8">
          {/* Title in a fancy cursive font */}
          <h1 className="text-center text-5xl font-[cursive] mb-8">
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
        </main>
      </div>
    </div>
  );
}
