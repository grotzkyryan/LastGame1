import { useTRPC } from "../utils/trpc"
import { useQuery } from "@tanstack/react-query"

export default function IndexPage() {
  const trpc = useTRPC();
  const query = useQuery(trpc.sayHi.queryOptions());

  return (
    <div>
      <h1 className="font-bold text-3xl bg-green-400">INDEX PAGE</h1>
      {query.data}
    </div>
  )
}
