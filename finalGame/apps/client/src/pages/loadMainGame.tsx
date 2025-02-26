import { useTRPC } from "../utils/trpc";
import { useQuery } from "@tanstack/react-query";

export default function MainGamePageLoaded() {
  const trpc = useTRPC();
  const query = useQuery(trpc.loadMainGame.queryOptions());
  return (
    <div>
      <h1>INSERT MAIN GAME SCREEN HERE (LOADED ONE)</h1>
      {query.data}
    </div>
  );
}
