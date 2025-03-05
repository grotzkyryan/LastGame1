import { useTRPC } from "../utils/trpc";
import { useQuery } from "@tanstack/react-query";

export default function Users() {
  const trpc = useTRPC();
  const query = useQuery(trpc.getUsers.queryOptions());

  return (
    <div>
      <h1>Users</h1>
      <ol>
        {query.data?.map((user) => <li key={user.id}>{user.username}</li>)}
      </ol>
    </div>
  );
}
