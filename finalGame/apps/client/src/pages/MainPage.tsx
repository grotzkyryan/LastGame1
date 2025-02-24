import { Link } from 'react-router-dom';
import { useTRPC } from '../utils/trpc';
import { useQuery } from '@tanstack/react-query';

export default function MainMenuPage() {
  const trpc = useTRPC();
  const query = useQuery(trpc.mainMenu.queryOptions());

  // Provide default values if query.data is undefined
  const { title, items } = query.data ?? { title: "", items: [] };

  return (
    <div>
      <h1>{title}</h1>
      <ul>
        {items.map((item) => (
          <li key={item.path}>
            <Link to={item.path}>{item.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
