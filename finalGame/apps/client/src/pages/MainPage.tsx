import { useTRPC } from "../utils/trpc";
import { useQuery } from "@tanstack/react-query";

export default function MainMenuPage() {
  const trpc = useTRPC();
  const query = useQuery(trpc.mainMenu.queryOptions());

  // Destructure the data for easier access.
  const { title, items } = query.data || { title: '', items: [] };

  return (
    <div>
      <h1>{title}</h1>
      <ul>
        {items.map((item) => (
          <li key={item.path}>
            <a href={item.path}>{item.label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
