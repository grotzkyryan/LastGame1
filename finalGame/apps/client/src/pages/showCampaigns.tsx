import { useTheme } from "../ThemeContext";
import { useTRPC} from "../utils/trpc";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";
import { DiceIcon } from "../components/DiceIcon";

// Define an interface for the Campaign object
interface CharacterModel {
  name?: string;
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  campaignId?: number;
  stats?: {
    id?: number;
    createdAt?: string;
    updatedAt?: string;
    characterId?: number;
    hp?: number;
    xp?: number;
    level?: number;
    Strength?: number;
    Dexterity?: number;
    Constitution?: number;
    Intelligence?: number;
    Wisdom?: number;
    Charisma?: number;
  } | null;
  description?: string;
}

interface Campaign {
  id?: string | number;
  name?: string | null;
  setting?: string | null;
  character?: string | null;
  userId?: number;
  characterModel?: CharacterModel | null;
  createdAt?: string | number | Date | null;
  updatedAt?: string | null;
}


export default function CampaignListPage() {
    const { theme } = useTheme();
    const trpc = useTRPC();
    
    // Fetch campaigns using the getCampaigns protected procedure
    const { data: campaigns = [], isLoading, error } = useQuery(trpc.getCampaigns.queryOptions());
    // Theme-based classes for styling
    const containerClasses = theme === "light" ? "bg-gray-100" : "bg-black";
    const cardClasses = theme === "light" ? "bg-white" : "bg-gray-900/60";
    const textClasses = theme === "light" ? "text-gray-800" : "text-white";
    const headerClasses = "text-yellow-300 font-[cursive]";
    const accentClasses = theme === "light" ? "text-yellow-600" : "text-yellow-300";
    const borderClasses = theme === "light" ? "border-gray-300" : "border-yellow-300";
    const hoverClasses = theme === "light" ? "hover:bg-yellow-50" : "hover:bg-gray-800";

    const navigate = useNavigate();

    const handleCampaignClick = (campaign: Campaign) => {
      navigate('/new_game', {
        state: {
          campaignId: campaign.id,
          name: campaign.name, // new optional field from the database
          character: campaign.character,
          setting: campaign.setting,
          characterModel: campaign.characterModel,
        }
      });
    };

    const handleBackClick = () => {
      navigate("/main_menu");
    }
    
  
    console.log(campaigns); // Log campaigns to check if they contain all items

    return (
      <div className={`min-h-screen ${containerClasses} ${textClasses} flex flex-col p-4 transition-colors duration-300`}>
        <div className="max-w-4xl mx-auto">
          {/* Back button */}
          <button
            onClick={handleBackClick}
            className={`p-2 rounded-full transition-all transform hover:scale-110 bg-gradient-to-br from-yellow-300 to-yellow-500 shadow-lg absolute left-4 top-4 border-2 border-yellow-600`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>

          <h1 className={`text-4xl ${headerClasses} text-center my-8`}>My Campaigns</h1>
          {isLoading ? (
            <div className="flex justify-center items-center my-12">
              <div role="status" className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-300"></div>
              <span className="ml-3 font-[cursive]">Loading campaigns...</span>
            </div>
          ) : error ? (
            <div className="p-8 text-center transition-colors duration-300">
              <h2 className={`text-2xl ${headerClasses} mb-4`}>Error occurred while fetching campaigns</h2>
              <button className={`px-6 py-3 mt-4 font-bold ${theme === "light" ? "bg-yellow-300 text-gray-800": "bg-yellow-600 text-white"} ${theme === "light" ? "hover:bg-yellow-400": "hover:bg-yellow-700"} rounded-lg transition-colors shadow-md`}>
                <Link to="/main_menu">Return to Menu</Link>
              </button>
            </div>
          ) : campaigns && Array.isArray(campaigns) && campaigns.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {campaigns.map((campaign: Campaign) => (
                <div
                  key={campaign.id}
                  className={`${cardClasses} p-6 border-2 ${borderClasses} rounded-lg shadow-lg cursor-pointer ${hoverClasses} transition-colors duration-200 relative overflow-hidden`}
                  onClick={() => handleCampaignClick(campaign)}
                  style={{backdropFilter: 'blur(8px)'}}
                >
                  <h2 className={`text-2xl font-[cursive] ${accentClasses} mb-3`}>
                    {campaign.name}
                  </h2>
                  <div className="space-y-2">
                    <p className="flex items-center">
                      <span className="font-[cursive] mr-2">Setting:</span> 
                      <span className="font-medium">{campaign.setting}</span>
                    </p>
                    <p className="flex items-center">
                      <span className="font-[cursive] mr-2">Character:</span> 
                      <span className="font-medium">{campaign.characterModel ? campaign.characterModel.name : campaign.character}</span>
                    </p>
                    <p className="text-sm mt-4 opacity-70">
                      Created: {campaign.createdAt ? new Date(campaign.createdAt).toLocaleString() : 'Unknown'}
                    </p>
                  </div>
                  <div className="absolute -bottom-8 -right-8 opacity-10 transform rotate-12">
                    <DiceIcon color={accentClasses} size="w-32 h-32" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center p-8 max-w-2xl mx-auto">
              <div className="mx-auto w-24 h-24 opacity-30 mb-4">
                <DiceIcon color={accentClasses} size="w-24 h-24" />
              </div>
              <p className="text-xl font-[cursive] mb-2">You have no campaigns yet.</p>
              <p className="opacity-70 mb-6">Create a new campaign to get started on your adventure!</p>
              <Link to="/create_campaign" className={`inline-block px-6 py-3 font-bold ${theme === "light" ? "bg-yellow-300 text-gray-800": "bg-yellow-600 text-white"} ${theme === "light" ? "hover:bg-yellow-400": "hover:bg-yellow-700"} rounded-lg transition-colors shadow-md`}>
                Create Campaign
              </Link>
            </div>
          )}
        </div>
      </div>
    );
  }
