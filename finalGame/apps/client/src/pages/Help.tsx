import { useTRPC } from "../utils/trpc";
import { useQuery } from "@tanstack/react-query";

export default function GameHelpPage() {
  const trpc = useTRPC();
  const query = useQuery(trpc.gameHelp.queryOptions());
  return (
    <div>
      <h1>INSERT HELP</h1>
      {query.data}
    </div>
  );
}
