import { useTRPC } from "../utils/trpc";
import { useQuery } from "@tanstack/react-query";

export default function IndexPage() {
  const trpc = useTRPC();
  const query = useQuery(trpc.sayHi.queryOptions());

  return (
    <div>
      <h1 className="font-bold text-3xl bg-green-400">
        INDEX PAGE styled with tailwind... no (dev-created) css!
      </h1>
      <div className="btn">I am a daisyui button</div>
      <div>{query.data}</div>
    </div>
  );
}
