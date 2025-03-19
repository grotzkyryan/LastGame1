import { useMutation } from "@tanstack/react-query";
import { useTheme } from "../ThemeContext";
import { useTRPC } from "../utils/trpc";
import { useState } from "react";

export default function CreateCampaignPage() {
  const { theme } = useTheme();
  const trpc = useTRPC();
  const campaignMaker = useMutation(trpc.makeCampaign.mutationOptions());

  const [setting, setSetting] = useState("");
  const [character, setCharacter] = useState("");

  // Theme-based classes
  const containerClasses = theme === "light" ? "bg-gray-100" : "bg-gray-900";
  const cardClasses = theme === "light" ? "bg-white" : "bg-gray-800";
  const textClasses = theme === "light" ? "text-gray-800" : "text-gray-200";

  const handleSubmit = async (event: { preventDefault: () => void }) => {
    event.preventDefault();
    campaignMaker.mutate({
      setting: setting,
      character: character,
    });
  };

  return (
    <div
      className={`${containerClasses} min-h-screen flex items-center justify-center p-4 transition-colors duration-300`}
    >
      <div
        className={`${cardClasses} rounded-lg shadow p-8 w-full max-w-md transition-colors duration-300 text-center`}
      >
        <h1 className={`text-3xl font-bold mb-6 ${textClasses}`}>
          Create Campaign
        </h1>
        <form onSubmit={handleSubmit}>
          <fieldset className="fieldset w-xs bg-base-200 border border-base-300 p-4 rounded-box">
            <legend className="fieldset-legend">Campaign Details</legend>

            <label className="fieldset-label">Setting / Locale</label>
            <input
              type="text"
              className="input"
              placeholder="Setting / Locale"
              id="setting"
              value={setting}
              onChange={(e) => setSetting(e.target.value)}
            />

            <label className="fieldset-label">Who are you?</label>
            <input
              type="text"
              className="input"
              placeholder="Main Character"
              id="character"
              value={character}
              onChange={(e) => setCharacter(e.target.value)}
            />
            <button type="submit" className="btn btn-accent mt-4">
              Create Campaign
            </button>
          </fieldset>
        </form>
      </div>
    </div>
  );
}
