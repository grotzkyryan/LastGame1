import { useMutation } from "@tanstack/react-query";
import { useTheme } from "../ThemeContext";
import { useTRPC } from "../utils/trpc";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DiceIcon } from "../components/DiceIcon";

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
  const containerClasses = theme === "light" ? "bg-gray-100" : "bg-black";
  const cardClasses = theme === "light" ? "bg-white" : "bg-gray-900/60";
  const textClasses = theme === "light" ? "text-gray-800" : "text-white";
  const borderClasses = theme === "light" ? "border-gray-300" : "border-yellow-300";
  const headerClasses = "text-yellow-300 font-[cursive]";
  const labelClasses = `${theme === "light" ? "text-gray-700" : "text-gray-200"} font-[cursive]`;
  const inputClasses = "w-full px-3 py-2 input input-bordered focus:outline-none focus:border-yellow-400 rounded-md " + 
    (theme === "light" ? "text-gray-800 bg-white placeholder-gray-500" : "text-white bg-gray-800 placeholder-gray-300");
  const statButtonClasses = `flex items-center justify-center w-8 h-8 rounded-full transition-colors ${theme === "light" ? "bg-yellow-200 hover:bg-yellow-300 text-gray-800" : "bg-yellow-800 hover:bg-yellow-700 text-white"} shadow-md`;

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
    <div className={`min-h-screen ${containerClasses} ${textClasses} flex items-center justify-center p-4 transition-colors duration-300`}>
      <button
        onClick={() => navigate('/main_menu')}
        className={`p-2 rounded-full transition-all transform hover:scale-110 bg-gradient-to-br from-yellow-300 to-yellow-500 shadow-lg absolute left-4 top-4 border-2 border-yellow-600`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
      </button>
      <div className={`relative z-10 w-full max-w-md p-8 ${cardClasses} border-2 ${borderClasses} rounded-lg shadow-lg text-center`} style={{backdropFilter: 'blur(8px)'}}>
        <div className="absolute -top-3 -left-3 h-16 w-16 bg-yellow-300 rounded-full flex items-center justify-center shadow-lg transform -rotate-12 z-0">
          <span className="font-[cursive] text-gray-800 text-2xl font-bold">RPG</span>
        </div>
        <div className="absolute -top-6 -right-6 h-20 w-20 flex items-center justify-center z-0 opacity-70 transform rotate-12">
          <DiceIcon color={theme === 'light' ? 'text-yellow-600' : 'text-yellow-500'} />
        </div>
        <h1 className={`text-3xl font-bold mb-6 ${headerClasses}`}>
          Create Campaign & Character
        </h1>
        <form onSubmit={handleSubmit}>
          <fieldset className={`border-2 ${borderClasses} p-4 rounded-md mb-4`}>
            <legend className={`px-2 ${headerClasses}`}>Campaign Details</legend>
            <label htmlFor="campaignName" className={`block mb-1 ${labelClasses}`}>
              Campaign Name 
            </label>
            <input
              type="text"
              id="campaignName"
              placeholder="Campaign Name"
              value={campaignName}
              onChange={(e) => setCampaignName(e.target.value)}
              className={inputClasses}
            />
            <label htmlFor="setting" className={`block mb-1 mt-4 ${labelClasses}`}>
              Setting / Locale
            </label>
            <input
              type="text"
              id="setting"
              placeholder="Setting / Locale"
              value={setting}
              onChange={(e) => setSetting(e.target.value)}
              className={inputClasses}
            />

          </fieldset>

          <fieldset className={`border-2 ${borderClasses} p-4 rounded-md mb-4`}>
            <legend className={`px-2 ${headerClasses}`}>Character Details</legend>
            
            <div className={`mb-6 p-4 rounded-lg ${theme === 'light' ? 'bg-yellow-100' : 'bg-yellow-900/30'} flex items-center justify-between shadow-inner relative overflow-hidden`}>
              <div className="absolute -right-4 -bottom-4 opacity-10">
                <DiceIcon color="text-current" />
              </div>
              <span className={`${labelClasses} font-medium text-lg`}>Points Available:</span>
              <div className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl ${STATPOINTS > 5 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'}`}>
                  {STATPOINTS}
                </div>
                <div className="ml-2 font-[cursive]">
                  <span className={`text-xs ${STATPOINTS > 10 ? 'text-green-500' : STATPOINTS > 5 ? 'text-yellow-500' : STATPOINTS > 0 ? 'text-orange-500' : 'text-red-500'}`}>
                    {STATPOINTS > 10 ? 'Plenty!' : STATPOINTS > 5 ? 'Choose wisely' : STATPOINTS > 0 ? 'Almost used up!' : 'All points used up!'}
                  </span>
                </div>
              </div>
            </div>
            <label htmlFor="characterName" className={`block mb-1 ${labelClasses}`}>
              Name
            </label>
            <input
              type="text"
              id="characterName"
              placeholder="Character Name"
              value={characterName}
              onChange={(e) => setCharacterName(e.target.value)}
              className={inputClasses}
            />
            <label htmlFor="description" className={`block mb-1 mt-4 ${labelClasses}`}>
              Description
            </label>
            <input
              type="text"
              id="description"
              placeholder="Character Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={inputClasses}
            />

            {/* Stat Allocation Inputs */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-1">
                <label className={`${labelClasses} text-lg`}>Strength</label>
                <div className="text-xs font-[cursive] text-gray-500">d20</div>
              </div>
              <div className="flex items-center">
                <button 
                  type="button"
                  className={statButtonClasses}
                  onClick={() => {
                    if (stats.strength > 8) {
                      const newValue = stats.strength - 1;
                      setStats({ ...stats, strength: newValue });
                      setSTATPOINTS(STATPOINTS + 1);
                    }
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                </button>
                <div className={`flex-1 mx-2 py-3 rounded-lg ${theme === 'light' ? 'bg-yellow-50' : 'bg-gray-800'} font-[cursive] text-xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-yellow-300'} relative`}>
                  <span className="absolute left-2 top-1/2 transform -translate-y-1/2 opacity-80">
                    <DiceIcon color="text-red-500" size="w-10 h-10" />
                  </span>
                  <div className="text-center">{stats.strength}</div>
                </div>
                <button 
                  type="button"
                  className={statButtonClasses}
                  onClick={() => {
                    if (STATPOINTS > 0) {
                      const newValue = stats.strength + 1;
                      setStats({ ...stats, strength: newValue });
                      setSTATPOINTS(STATPOINTS - 1);
                    }
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-1">
                <label className={`${labelClasses} text-lg`}>Dexterity</label>
                <div className="text-xs font-[cursive] text-gray-500">d20</div>
              </div>
              <div className="flex items-center">
                <button 
                  type="button"
                  className={statButtonClasses}
                  onClick={() => {
                    if (stats.dexterity > 8) {
                      const newValue = stats.dexterity - 1;
                      setStats({ ...stats, dexterity: newValue });
                      setSTATPOINTS(STATPOINTS + 1);
                    }
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                </button>
                <div className={`flex-1 mx-2 py-3 rounded-lg ${theme === 'light' ? 'bg-yellow-50' : 'bg-gray-800'} font-[cursive] text-xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-yellow-300'} relative`}>
                  <span className="absolute left-2 top-1/2 transform -translate-y-1/2 opacity-80">
                    <DiceIcon color="text-green-500" size="w-10 h-10" />
                  </span>
                  <div className="text-center">{stats.dexterity}</div>
                </div>
                <button 
                  type="button"
                  className={statButtonClasses}
                  onClick={() => {
                    if (STATPOINTS > 0) {
                      const newValue = stats.dexterity + 1;
                      setStats({ ...stats, dexterity: newValue });
                      setSTATPOINTS(STATPOINTS - 1);
                    }
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-1">
                <label className={`${labelClasses} text-lg`}>Constitution</label>
                <div className="text-xs font-[cursive] text-gray-500">d20</div>
              </div>
              <div className="flex items-center">
                <button 
                  type="button"
                  className={statButtonClasses}
                  onClick={() => {
                    if (stats.constitution > 8) {
                      const newValue = stats.constitution - 1;
                      setStats({ ...stats, constitution: newValue });
                      setSTATPOINTS(STATPOINTS + 1);
                    }
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                </button>
                <div className={`flex-1 mx-2 py-3 rounded-lg ${theme === 'light' ? 'bg-yellow-50' : 'bg-gray-800'} font-[cursive] text-xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-yellow-300'} relative`}>
                  <span className="absolute left-2 top-1/2 transform -translate-y-1/2 opacity-80">
                    <DiceIcon color="text-yellow-500" size="w-10 h-10" />
                  </span>
                  <div className="text-center">{stats.constitution}</div>
                </div>
                <button 
                  type="button"
                  className={statButtonClasses}
                  onClick={() => {
                    if (STATPOINTS > 0) {
                      const newValue = stats.constitution + 1;
                      setStats({ ...stats, constitution: newValue });
                      setSTATPOINTS(STATPOINTS - 1);
                    }
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-1">
                <label className={`${labelClasses} text-lg`}>Intelligence</label>
                <div className="text-xs font-[cursive] text-gray-500">d20</div>
              </div>
              <div className="flex items-center">
                <button 
                  type="button"
                  className={statButtonClasses}
                  onClick={() => {
                    if (stats.intelligence > 8) {
                      const newValue = stats.intelligence - 1;
                      setStats({ ...stats, intelligence: newValue });
                      setSTATPOINTS(STATPOINTS + 1);
                    }
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                </button>
                <div className={`flex-1 mx-2 py-3 rounded-lg ${theme === 'light' ? 'bg-yellow-50' : 'bg-gray-800'} font-[cursive] text-xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-yellow-300'} relative`}>
                  <span className="absolute left-2 top-1/2 transform -translate-y-1/2 opacity-80">
                    <DiceIcon color="text-blue-500" size="w-10 h-10" />
                  </span>
                  <div className="text-center">{stats.intelligence}</div>
                </div>
                <button 
                  type="button"
                  className={statButtonClasses}
                  onClick={() => {
                    if (STATPOINTS > 0) {
                      const newValue = stats.intelligence + 1;
                      setStats({ ...stats, intelligence: newValue });
                      setSTATPOINTS(STATPOINTS - 1);
                    }
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-1">
                <label className={`${labelClasses} text-lg`}>Wisdom</label>
                <div className="text-xs font-[cursive] text-gray-500">d20</div>
              </div>
              <div className="flex items-center">
                <button 
                  type="button"
                  className={statButtonClasses}
                  onClick={() => {
                    if (stats.wisdom > 8) {
                      const newValue = stats.wisdom - 1;
                      setStats({ ...stats, wisdom: newValue });
                      setSTATPOINTS(STATPOINTS + 1);
                    }
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                </button>
                <div className={`flex-1 mx-2 py-3 rounded-lg ${theme === 'light' ? 'bg-yellow-50' : 'bg-gray-800'} font-[cursive] text-xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-yellow-300'} relative`}>
                  <span className="absolute left-2 top-1/2 transform -translate-y-1/2 opacity-80">
                    <DiceIcon color="text-purple-500" size="w-10 h-10" />
                  </span>
                  <div className="text-center">{stats.wisdom}</div>
                </div>
                <button 
                  type="button"
                  className={statButtonClasses}
                  onClick={() => {
                    if (STATPOINTS > 0) {
                      const newValue = stats.wisdom + 1;
                      setStats({ ...stats, wisdom: newValue });
                      setSTATPOINTS(STATPOINTS - 1);
                    }
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-1">
                <label className={`${labelClasses} text-lg`}>Charisma</label>
                <div className="text-xs font-[cursive] text-gray-500">d20</div>
              </div>
              <div className="flex items-center">
                <button 
                  type="button"
                  className={statButtonClasses}
                  onClick={() => {
                    if (stats.charisma > 8) {
                      const newValue = stats.charisma - 1;
                      setStats({ ...stats, charisma: newValue });
                      setSTATPOINTS(STATPOINTS + 1);
                    }
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                </button>
                <div className={`flex-1 mx-2 py-3 rounded-lg ${theme === 'light' ? 'bg-yellow-50' : 'bg-gray-800'} font-[cursive] text-xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-yellow-300'} relative`}>
                  <span className="absolute left-2 top-1/2 transform -translate-y-1/2 opacity-80">
                    <DiceIcon color="text-pink-500" size="w-10 h-10" />
                  </span>
                  <div className="text-center">{stats.charisma}</div>
                </div>
                <button 
                  type="button"
                  className={statButtonClasses}
                  onClick={() => {
                    if (STATPOINTS > 0) {
                      const newValue = stats.charisma + 1;
                      setStats({ ...stats, charisma: newValue });
                      setSTATPOINTS(STATPOINTS - 1);
                    }
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </fieldset>

          <button
            type="submit"
            className={`w-full font-bold ${theme === "light" ? "bg-yellow-300 text-gray-800": "bg-yellow-600 text-white"} ${theme === "light" ? "hover:bg-yellow-400": "hover:bg-yellow-700"} py-3 mt-6 rounded-lg transition-colors shadow-md flex items-center justify-center gap-2`}
            disabled={campaignMaker.status === 'pending'}
            >
            {campaignMaker.status === 'pending' ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Creating...
              </>
            ) : (
              <>Create Campaign & Character</>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
