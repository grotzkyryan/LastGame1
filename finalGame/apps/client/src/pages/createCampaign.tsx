import { useMutation } from "@tanstack/react-query";
import { useTheme } from "../ThemeContext";
import { useTRPC } from "../utils/trpc";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function CreateCampaignPage() {
  const { theme } = useTheme();
  const trpc = useTRPC();
  const campaignMaker = useMutation(trpc.makeCampaign.mutationOptions());
  const navigate = useNavigate();  // To redirect after campaign creation

  const [setting, setSetting] = useState("");
  const [character, setCharacter] = useState("");
  const [name, setName] = useState("");
  const [stats, setStats] = useState({
    Strength: 0,
    Dexterity: 0,
    Constitution: 0,
    Intelligence: 0,
    Wisdom: 0,
    Charisma: 0
  });
  const totalPoints = 20;
  const usedPoints = Object.values(stats).reduce((sum,stat) => sum + stat, 0);
  const remainingPoints = totalPoints - usedPoints;

  // Function to update stats
  const allocatePoints = (stat: keyof typeof stats, change: number) => {
    setStats((prevStats) => {
      const newStatValue = prevStats[stat] + change;

      // prevent negative stats and exceeding total allocation
      if (newStatValue < 0 || usedPoints + change > totalPoints) {
        return prevStats;
      }

      return {
        ...prevStats,
        [stat]: newStatValue
      }
    })
  }

  // Theme-based classes
  const containerClasses = theme === "light" ? "bg-gray-100" : "bg-gray-900";
  const cardClasses = theme === "light" ? "bg-white" : "bg-gray-800";
  const textClasses = theme === "light" ? "text-gray-800" : "text-gray-200";

  const handleStatChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setStats({
      ...stats,
      [e.target.name]: parseInt(e.target.value) || 0
    });
  };

  const handleSubmit = async (event: { preventDefault: () => void }) => {
    event.preventDefault();

    if (remainingPoints !== 0) {
      alert("You must allocate all 20 points");
      return;
    }
    
    try {
      // Make the campaign request including nested character creation
      await campaignMaker.mutateAsync({
        name: name,   
        setting,
        character,  // This could be a summary field
        // Nested creation of the related Character record using the characterModel relation
        characterModel: {
          create: {
            name: character,
            stats: {
              create: { ...stats, hp: 10, xp: 0, level: 1 }, // Default values for HP, XP, Level
            }

            // description: description,
          }
        }
      });


      // After successful campaign creation, redirect to the campaign list
      navigate("/campaign_list"); // Redirect to the campaign list page
    } catch (error) {
      console.error("Error creating campaign:", error);
    }
  };



  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="relative z-10 w-full max-w-md p-8 border-2 border-yellow-300 rounded-md text-center">
        <h1 className="text-3xl font-bold mb-6 text-yellow-300 font-[cursive]">
          Create Campaign
        </h1>
        <form onSubmit={handleSubmit}>
          <fieldset className="bg-black border border-yellow-300 p-4 rounded-md">
            <legend className="text-yellow-200 mb-2">Campaign Details</legend>

            <label htmlFor="name" className="block mb-1 text-yellow-200">
              Campaign Name (optional)
            </label>
            <input
              type="text"
              id="name"
              placeholder="Campaign Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 input input-bordered bg-black text-yellow-100 placeholder-yellow-500 border-yellow-600 focus:outline-none focus:border-yellow-400"
            />

            <label htmlFor="setting" className="block mb-1 mt-4 text-yellow-200">
              Setting / Locale
            </label>
            <input
              type="text"
              id="setting"
              placeholder="Setting / Locale"
              value={setting}
              onChange={(e) => setSetting(e.target.value)}
              className="w-full px-3 py-2 input input-bordered bg-black text-yellow-100 placeholder-yellow-500 border-yellow-600 focus:outline-none focus:border-yellow-400"
            />

            <label htmlFor="character" className="block mb-1 mt-4 text-yellow-200">
              Main Character
            </label>
            <input
              type="text"
              id="character"
              placeholder="Character Name"
              value={character}
              onChange={(e) => setCharacter(e.target.value)}
              className="w-full px-3 py-2 input input-bordered bg-black text-yellow-100 placeholder-yellow-500 border-yellow-600 focus:outline-none focus:border-yellow-400"
            />

            <label htmlFor="stats" className="block mb-1 mt-4 text-yellow-200">
              Character Stats
            </label>
            <p className="text-yellow-200">Remaining Points: {remainingPoints}</p>
            <div className="grid grid-cols-1 gap-4">
            {Object.keys(stats).map((stat) => (
              <div key={stat} className="flex justify-between items-center text-yellow-200 mb-2">
                <span>{stat}:</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="px-2 py-1 bg-red-500 text-white rounded"
                    onClick={() => allocatePoints(stat as keyof typeof stats, -1)}
                    disabled={stats[stat as keyof typeof stats] <= 0}
                  >
                    -
                  </button>
                  <span className="px-3 py-1 border border-yellow-300 rounded">{stats[stat as keyof typeof stats]}</span>
                  <button
                    type="button"
                    className="px-2 py-1 bg-green-500 text-white rounded"
                    onClick={() => allocatePoints(stat as keyof typeof stats, 1)}
                    disabled={remainingPoints <= 0}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
            </div>    
            {/* <label htmlFor="description" className="block mb-1 mt-4 text-yellow-200">
              Character Description
            </label>
            <textarea
              id="description"
              placeholder="Character Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 input input-bordered bg-black text-yellow-100 placeholder-yellow-500 border-yellow-600 focus:outline-none focus:border-yellow-400"
            /> */}

            <button
              type="submit"
              className="btn w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-2 mt-4"
            >
              Create Campaign
            </button>
          </fieldset>
        </form>
      </div>
    </div>
  );
}
