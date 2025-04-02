import { useTheme } from "../ThemeContext";
import { useTRPC} from "../utils/trpc";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";


export default function CampaignListPage() {
    const { theme } = useTheme();
    const trpc = useTRPC();
    
    // Fetch campaigns using the getCampaigns protected procedure
    const { data: campaigns, isLoading, error } = useQuery(trpc.getCampaigns.queryOptions());
    // Theme-based classes for styling
    const containerClasses = theme === "light" ? "bg-gray-100" : "bg-gray-900";
    const cardClasses = theme === "light" ? "bg-white" : "bg-gray-800";
    const textClasses = theme === "light" ? "text-gray-800" : "text-gray-200";
    const navigate = useNavigate();
  
    // Handle loading state
    if (isLoading) {
      return (
        <div className={`${containerClasses} min-h-screen p-4 transition-colors duration-300`}>
          <p className={textClasses}>Loading campaigns...</p>
        </div>
      );
    }
  
    // Handle error state
    if (error) {
      return (
        <div className={`${containerClasses} min-h-screen p-4 transition-colors duration-300`}>
          <p className={textClasses}>Error fetching campaigns: {error.message}</p>
        </div>
      );
    }


    const handleCampaignClick = (campaign: any) => {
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
      <div className="min-h-screen bg-black p-4">
        <div className="max-w-4xl mx-auto">


{/* Back button */}
<button 
          className="flex items-center text-yellow-300 hover:text-yellow-500 mb-4"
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


          <h1 className="text-3xl font-bold mb-6 text-yellow-300">My Campaigns</h1>
          {isLoading ? (
            <p className="text-yellow-200">Loading campaigns...</p>
          ) : error ? (
            <p className="text-yellow-200">
              Error fetching campaigns: {error.message}
            </p>
          ) : campaigns && campaigns.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {campaigns.map((campaign) => (
                <div
                  key={campaign.id}
                  className="bg-black p-4 border-2 border-yellow-300 rounded-lg shadow cursor-pointer hover:bg-yellow-900"
                  onClick={() => handleCampaignClick(campaign)}
                >
                  <h2 className="text-2xl font-semibold text-yellow-200">
                    {campaign.name}
                  </h2>
                  <p className="text-yellow-200">
                    <strong>Setting:</strong> {campaign.setting}
                  </p>
                  <p className="text-yellow-200">
  <strong>Character:</strong> {campaign.characterModel ? campaign.characterModel.name : campaign.character}
</p>
                  <p className="text-yellow-200 text-sm">
                    Created: {new Date(campaign.createdAt).toLocaleString()}
                  </p>
                </div>






              ))}
            </div>
          ) : (
            <p className="text-yellow-200">You have no campaigns yet.</p>
          )}
        </div>
      </div>
    );
  }
