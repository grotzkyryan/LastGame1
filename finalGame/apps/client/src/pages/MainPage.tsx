import { Link } from "react-router-dom";
import { useTheme } from "../ThemeContext"; // <-- Added theme import
import myLogo from "../assets/LastGameLogo.png";

export default function MainMenuPage() {
  // Access the current theme
  const { theme } = useTheme();

  // Conditionally set container background based on theme
  const containerClasses = theme === "light" ? "bg-gray-100" : "bg-black";

  const mainMenuData = {
    title: "The Ultimate Last Game",
    items: [
      { label: "New Game", path: "/create_campaign" },
      { label: "Load Game", path: "/campaign_list" },
      { label: "Settings", path: "/settings" },
      { label: "Help", path: "/help" },
      { label: "Quit", path: "/quit" },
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
              <li key={item.path}>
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
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
