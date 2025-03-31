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

  // Theme-based classes
  const containerClasses = theme === "light" ? "bg-gray-100" : "bg-gray-900";
  const cardClasses = theme === "light" ? "bg-white" : "bg-gray-800";
  const textClasses = theme === "light" ? "text-gray-800" : "text-gray-200";

  const handleSubmit = async (event: { preventDefault: () => void }) => {
    event.preventDefault();
    
    try {
      // Make the campaign request
      await campaignMaker.mutateAsync({
        setting: setting,
        character: character,
      });

      // After successful campaign creation, redirect to the campaign list
      navigate("/campaign_list"); // Redirect to the campaign list page
    } catch (error) {
      console.error("Error creating campaign:", error);
    }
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

            <label className="fieldset-label">Describe who you are (the main character).</label>
            <input
              type="text"
              className="input"
              placeholder="My name is ...  and I ...."
              id="character"
              value={character}
              onChange={(e) => setCharacter(e.target.value)}
            />
            {/* Submit button */}
            <button type="submit" className="btn btn-accent mt-4">
              Create Campaign
            </button>
          </fieldset>
        </form>
      </div>
    </div>
  );
}
