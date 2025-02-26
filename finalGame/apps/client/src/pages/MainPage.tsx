import { Link } from 'react-router-dom';

export default function MainMenuPage() {
  // Define the static menu data directly in the component
  const mainMenuData = {
    title: "Main Menu",
    items: [
      { label: "New Game", path: "/new_game" },
      { label: "Load Game", path: "/load_game" },
      { label: "Settings", path: "/settings" },
      { label: "Help", path: "/help" },
      { label: "Quit", path: "/quit" },
    ],
  };

  return (
    <div>
      <h1>{mainMenuData.title}</h1>
      <ul>
        {mainMenuData.items.map((item) => (
          <li key={item.path}>
            <Link to={item.path}>{item.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
