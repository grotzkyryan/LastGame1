import { useMutation } from "@tanstack/react-query";
import { useTheme } from "../ThemeContext";
import { useTRPC } from "../utils/trpc";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateCampaignAndCharacterPage() {
  const { theme } = useTheme();
  const trpc = useTRPC();
  const navigate = useNavigate();

  // Campaign fields
  const [campaignName, setCampaignName] = useState("");
  const [setting, setSetting] = useState("");
  const [campaignCharacterSummary, setCampaignCharacterSummary] = useState("");

  // Character fields
  const [characterName, setCharacterName] = useState("");
  const [description, setDescription] = useState("");

  // Character stats state using lower-case keys for user input
  const [stats, setStats] = useState({
    hp: 100,
    xp: 0,
    level: 1,
    strength: 8,
    dexterity: 8,
    constitution: 8,
    intelligence: 8,
    wisdom: 8,
    charisma: 8,
  });
  // Points available for allocation (for example)
  const [STATPOINTS, setSTATPOINTS] = useState(27);

  // Mutation to create campaign with nested character creation
  const campaignMaker = useMutation(trpc.makeCampaign.mutationOptions());

  // Theme-based classes
  const containerClasses = theme === "light" ? "bg-gray-100" : "bg-gray-900";
  const cardClasses = theme === "light" ? "bg-white" : "bg-gray-800";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Map lower-case stat values to uppercase keys as expected by the backend
      const mappedStats = {
        hp: stats.hp,
        xp: stats.xp,
        level: stats.level,
        Strength: stats.strength,
        Dexterity: stats.dexterity,
        Constitution: stats.constitution,
        Intelligence: stats.intelligence,
        Wisdom: stats.wisdom,
        Charisma: stats.charisma,
      };

      const newCampaign = await campaignMaker.mutateAsync({
        name: campaignName,
        setting,
        character: campaignCharacterSummary,
        characterDetails: {
          name: characterName,
          description,
          stats: mappedStats,
        },
      });
      navigate("/campaign_list");
    } catch (error) {
      console.error("Error creating campaign and character:", error);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="relative z-10 w-full max-w-md p-8 border-2 border-yellow-300 rounded-md text-center">
        <h1 className="text-3xl font-bold mb-6 text-yellow-300 font-[cursive]">

          Create Campaign & Character
        </h1>
        <form onSubmit={handleSubmit}>
          <fieldset className="bg-black border border-yellow-300 p-4 rounded-md mb-4">
            <legend className="text-yellow-200 mb-2">Campaign Details</legend>
            <label htmlFor="campaignName" className="block mb-1 text-yellow-200">
              Campaign Name (optional)
            </label>
            <input
              type="text"
              id="campaignName"
              placeholder="Campaign Name"
              value={campaignName}
              onChange={(e) => setCampaignName(e.target.value)}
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

          </fieldset>

          <fieldset className="bg-black border border-yellow-300 p-4 rounded-md mb-4">
            <legend className="text-yellow-200 mb-2">Character Details</legend>
            <label htmlFor="characterName" className="block mb-1 text-yellow-200">
              Name
            </label>
            <input
              type="text"
              id="characterName"
              placeholder="Character Name"
              value={characterName}
              onChange={(e) => setCharacterName(e.target.value)}
              className="w-full px-3 py-2 input input-bordered bg-black text-yellow-100 placeholder-yellow-500 border-yellow-600 focus:outline-none focus:border-yellow-400"
            />
            <label htmlFor="description" className="block mb-1 mt-4 text-yellow-200">
              Description
            </label>
            <input
              type="text"
              id="description"
              placeholder="Character Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 input input-bordered bg-black text-yellow-100 placeholder-yellow-500 border-yellow-600 focus:outline-none focus:border-yellow-400"
            />

            {/* Stat Allocation Inputs */}
            <label className="block mb-1 mt-4 text-yellow-200">Strength</label>
            <input
              type="number"
              className="w-full px-3 py-2 input input-bordered bg-black text-yellow-100 placeholder-yellow-500 border-yellow-600 focus:outline-none focus:border-yellow-400"
              placeholder="Character Strength"
              value={stats.strength}
              onChange={(e) => {
                const newStrength = Math.max(8, parseInt(e.target.value) || 8);
                const pointDifference = newStrength - stats.strength;
                if (STATPOINTS - pointDifference >= 0) {
                  setStats({ ...stats, strength: newStrength });
                  setSTATPOINTS(STATPOINTS - pointDifference);
                }
              }}
            />

            <label className="block mb-1 mt-4 text-yellow-200">Dexterity</label>
            <input
              type="number"
              className="w-full px-3 py-2 input input-bordered bg-black text-yellow-100 placeholder-yellow-500 border-yellow-600 focus:outline-none focus:border-yellow-400"
              placeholder="Character Dexterity"
              value={stats.dexterity}
              onChange={(e) => {
                const newDexterity = Math.max(8, parseInt(e.target.value) || 8);
                const pointDifference = newDexterity - stats.dexterity;
                if (STATPOINTS - pointDifference >= 0) {
                  setStats({ ...stats, dexterity: newDexterity });
                  setSTATPOINTS(STATPOINTS - pointDifference);
                }
              }}
            />

            <label className="block mb-1 mt-4 text-yellow-200">Constitution</label>
            <input
              type="number"
              className="w-full px-3 py-2 input input-bordered bg-black text-yellow-100 placeholder-yellow-500 border-yellow-600 focus:outline-none focus:border-yellow-400"
              placeholder="Character Constitution"
              value={stats.constitution}
              onChange={(e) => {
                const newConstitution = Math.max(8, parseInt(e.target.value) || 8);
                const pointDifference = newConstitution - stats.constitution;
                if (STATPOINTS - pointDifference >= 0) {
                  setStats({ ...stats, constitution: newConstitution });
                  setSTATPOINTS(STATPOINTS - pointDifference);
                }
              }}
            />

            <label className="block mb-1 mt-4 text-yellow-200">Intelligence</label>
            <input
              type="number"
              className="w-full px-3 py-2 input input-bordered bg-black text-yellow-100 placeholder-yellow-500 border-yellow-600 focus:outline-none focus:border-yellow-400"
              placeholder="Character Intelligence"
              value={stats.intelligence}
              onChange={(e) => {
                const newIntelligence = Math.max(8, parseInt(e.target.value) || 8);
                const pointDifference = newIntelligence - stats.intelligence;
                if (STATPOINTS - pointDifference >= 0) {
                  setStats({ ...stats, intelligence: newIntelligence });
                  setSTATPOINTS(STATPOINTS - pointDifference);
                }
              }}
            />

            <label className="block mb-1 mt-4 text-yellow-200">Wisdom</label>
            <input
              type="number"
              className="w-full px-3 py-2 input input-bordered bg-black text-yellow-100 placeholder-yellow-500 border-yellow-600 focus:outline-none focus:border-yellow-400"
              placeholder="Character Wisdom"
              value={stats.wisdom}
              onChange={(e) => {
                const newWisdom = Math.max(8, parseInt(e.target.value) || 8);
                const pointDifference = newWisdom - stats.wisdom;
                if (STATPOINTS - pointDifference >= 0) {
                  setStats({ ...stats, wisdom: newWisdom });
                  setSTATPOINTS(STATPOINTS - pointDifference);
                }
              }}
            />

            <label className="block mb-1 mt-4 text-yellow-200">Charisma</label>
            <input
              type="number"
              className="w-full px-3 py-2 input input-bordered bg-black text-yellow-100 placeholder-yellow-500 border-yellow-600 focus:outline-none focus:border-yellow-400"
              placeholder="Character Charisma"
              value={stats.charisma}
              onChange={(e) => {
                const newCharisma = Math.max(8, parseInt(e.target.value) || 8);
                const pointDifference = newCharisma - stats.charisma;
                if (STATPOINTS - pointDifference >= 0) {
                  setStats({ ...stats, charisma: newCharisma });
                  setSTATPOINTS(STATPOINTS - pointDifference);
                }
              }}
            />
          </fieldset>

          <button
            type="submit"
            className="btn w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-2 mt-4"
          >
            Create Campaign & Character
          </button>
        </form>
      </div>
    </div>
  );
}
