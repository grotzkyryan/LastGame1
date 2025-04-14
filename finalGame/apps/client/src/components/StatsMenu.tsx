import { useEffect } from "react";
import { useTRPC } from "../utils/trpc";
import { useQuery } from "@tanstack/react-query";

// Define the type for the stats data returned from the server
interface StatsData {
  Strength: number;
  Dexterity: number;
  Constitution: number;
  Intelligence: number;
  Wisdom: number;
  Charisma: number;
  xp?: number;
  level?: number;
}

type StatsMenuProps = {
  characterId: number;
  refreshTrigger?: number; // Optional counter to trigger refetching
};

export default function StatsMenu({ characterId, refreshTrigger = 0 }: StatsMenuProps) {
  console.log("StatsMenu receiving characterId:", characterId, "refresh trigger:", refreshTrigger);
  
  // Get stats data from the server
  const { data, isLoading, error, refetch } = useQuery(
    useTRPC().getStats.queryOptions({ characterId }, { enabled: Boolean(characterId) })
  );
  
  // Cast statsData to the correct type using proper typeguard approach
  const statsData = data && typeof data === 'object' ? data as unknown as StatsData : undefined;
  
  // Force refetch when refreshTrigger changes
  useEffect(() => {
    if (refreshTrigger > 0) {
      console.log("Stats refresh triggered!");
      refetch();
    }
  }, [refreshTrigger, refetch]);
  
  console.log("StatsMenu fetched statsData:", statsData);
  
  if (isLoading) return <div>Loading stats...</div>;
  if (error || !statsData) {
    return (
      <div>
        Error loading stats: {(error as any)?.message || "No stats record found."}
      </div>
    );
  }

  return (
    <div className="max-w-sm mx-auto p-6 bg-[#fdf5e6] text-black rounded-md font-[cursive]">
      <h2 className="text-center text-4xl mb-4">Stats</h2>
      <div className="space-y-2 text-2xl">
        <div className="flex justify-between">
          <span>Strength</span>
          <span>{statsData.Strength}</span>
        </div>
        <div className="flex justify-between">
          <span>Dexterity</span>
          <span>{statsData.Dexterity}</span>
        </div>
        <div className="flex justify-between">
          <span>Constitution</span>
          <span>{statsData.Constitution}</span>
        </div>
        <div className="flex justify-between">
          <span>Intelligence</span>
          <span>{statsData.Intelligence}</span>
        </div>
        <div className="flex justify-between">
          <span>Wisdom</span>
          <span>{statsData.Wisdom}</span>
        </div>
        <div className="flex justify-between">
          <span>Charisma</span>
          <span>{statsData.Charisma}</span>
        </div>
      </div>
    </div>
  );
}
