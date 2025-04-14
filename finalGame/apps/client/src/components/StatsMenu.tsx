import {useTRPC } from "../utils/trpc"; // make sure this is the correct export

import { useQuery } from "@tanstack/react-query";
type StatsData = {
  Strength: number;
  Dexterity: number;
  Constitution: number;
  Intelligence: number;
  Wisdom: number;
  Charisma: number;
};

type StatsMenuProps = {
  characterId: number;
};

export default function StatsMenu({ characterId }: StatsMenuProps) {
  console.log("StatsMenu receiving characterId:", characterId);
  const { data: statsData, isLoading, error } = useQuery(useTRPC().getStats.queryOptions({ characterId }, { enabled: Boolean(characterId) }));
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
