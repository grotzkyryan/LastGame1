import { useTRPC } from "../utils/trpc";
import { useQuery } from "@tanstack/react-query";

interface User {
  id?: string | number;
  username?: string;
  email?: string;
  password?: string;
  createdAt?: string;
  updatedAt?: string;
}

export default function Users() {
  const trpc = useTRPC();
  const { data, isLoading, error } = useQuery(trpc.getUsers.queryOptions());

  return (
    <div>
      <h1>Users</h1>
      {isLoading && <p>Loading users...</p>}
      {error && <p>Error loading users: {error.message}</p>}
      <ol>
        {data && Array.isArray(data) && data.map((user: User) => <li key={user.id}>{user.username}</li>)}
      </ol>
    </div>
  );
}
