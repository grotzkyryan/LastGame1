import { useTRPC } from "../utils/trpc";

export default function StatsMenu() {
  // If you have a query that fetches actual stats from the server, you could do:
  // const { data: statsData } = useTRPC().stats.getAll.useQuery();
  // For now, let's use placeholder values that match your screenshot:

  const statsData = {
    health: 80,
    maxHealth: 100,
    energy: 60,
    maxEnergy: 100,
    dexterity: 5,
    strength: 8,
    wisdom: 6,
    charisma: 4,
    intelligence: 9,
  };

  return (
    <div className="max-w-sm mx-auto p-6 bg-[#fdf5e6] text-black rounded-md font-[cursive]">
      {/* Title */}
      <h2 className="text-center text-4xl mb-4">Stats</h2>

      {/* Health Bar */}
      <div className="mb-4">
        <div className="text-xl">Health</div>
        <div className="relative w-full h-2 bg-blue-200 rounded">
          <div
            className="absolute top-0 left-0 h-2 bg-blue-600 rounded"
            style={{
              width: `${(statsData.health / statsData.maxHealth) * 100}%`,
            }}
          ></div>
        </div>
      </div>

      {/* Energy Bar */}
      <div className="mb-4">
        <div className="text-xl">Energy</div>
        <div className="relative w-full h-2 bg-blue-200 rounded">
          <div
            className="absolute top-0 left-0 h-2 bg-blue-600 rounded"
            style={{
              width: `${(statsData.energy / statsData.maxEnergy) * 100}%`,
            }}
          ></div>
        </div>
      </div>

      {/* Stats List */}
      <div className="mt-4 space-y-2 text-2xl">
        <div className="flex justify-between">
          <span>Dexterity</span>
          <span>{statsData.dexterity}</span>
        </div>
        <div className="flex justify-between">
          <span>Strength</span>
          <span>{statsData.strength}</span>
        </div>
        <div className="flex justify-between">
          <span>Wisdom</span>
          <span>{statsData.wisdom}</span>
        </div>
        <div className="flex justify-between">
          <span>Charisma</span>
          <span>{statsData.charisma}</span>
        </div>
        <div className="flex justify-between">
          <span>Intelligence</span>
          <span>{statsData.intelligence}</span>
        </div>
      </div>
    </div>
  );
}
