import { useTRPC } from "../utils/trpc";
import { useQuery } from "@tanstack/react-query";

export default function GameSettings() {
  const trpc = useTRPC();
  const query = useQuery(trpc.gameSettings.queryOptions());
  return (
    <div>
      <h1>INSERT SETTINGS</h1>
      {query.data}
    </div>
  );
}
