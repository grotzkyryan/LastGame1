import { useTheme } from "../ThemeContext";
import { useTRPC} from "../utils/trpc";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";

// Define an interface for the Campaign object
interface CharacterModel {
  name: string;
  [key: string]: any; // For any other properties
}

interface Campaign {
  id: string;
  name: string;
  setting: string;
  character: string;
  characterModel?: CharacterModel;
  createdAt: string | number | Date;
}


export default function CampaignListPage() {
    const { theme } = useTheme();
    const trpc = useTRPC();
    
    // Fetch campaigns using the getCampaigns protected procedure
    const { data: campaigns = [], isLoading, error } = useQuery(trpc.getCampaigns.queryOptions());
    // Theme-based classes for styling
    const containerClasses = theme === "light" ? "bg-gray-100" : "bg-gray-900";
    const cardClasses = theme === "light" ? "bg-white" : "bg-gray-800";
    const textClasses = theme === "light" ? "text-light-txt" : "text-yellow-300";
    const borderClasses = theme === "light" ? "border-light-txt" : "border-yellow-300";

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
      <div className={`min-h-screen ${containerClasses} ${textClasses} ${borderClasses} p-4`}>
        <div className="max-w-4xl mx-auto">
          {/* Back button */}
          <button 
            className="flex items-center hover:text-yellow-500 mb-4"
            onClick={handleBackClick}
          >
          <svg 
            className="w-6 h-6 mr-2" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"></path>
          </svg>
          Back to Main Menu
        </button>

          <h1 className="text-3xl font-bold mb-6">My Campaigns</h1>
          {isLoading ? (
            <p className="">Loading campaigns...</p>
          ) : error ? (
            <div className="min-h-screen p-4 text-center transition-colors duration-300">
              <h1>Error occurred while fetching campaigns.</h1>
              <button className={`btn m-8 ${textClasses}`}>
                <Link to="/main_menu">Return to Menu</Link>
              </button>
            </div>
          ) : campaigns && Array.isArray(campaigns) && campaigns.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {campaigns.map((campaign: Campaign) => (
                <div
                  key={campaign.id}
                  className={`${containerClasses} p-4 border-2 rounded-lg shadow cursor-pointer hover:bg-yellow-900`}
                  onClick={() => handleCampaignClick(campaign)}
                >
                  <h2>
                    {campaign.name}
                  </h2>
                  <p>
                    <strong>Setting:</strong> {campaign.setting}
                  </p>
                  <p>
                    <strong>Character:</strong> {campaign.characterModel ? campaign.characterModel.name : campaign.character}
                  </p>
                  <p className="text-sm">
                    Created: {new Date(campaign.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p>You have no campaigns yet.</p>
          )}
        </div>
      </div>
    );
  }
