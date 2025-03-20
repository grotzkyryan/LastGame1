import { useTheme } from "../ThemeContext";
import { useTRPC} from "../utils/trpc";
import { useQuery } from "@tanstack/react-query";



export default function CampaignListPage() {
    const { theme } = useTheme();
    const trpc = useTRPC();
    
    // Fetch campaigns using the getCampaigns protected procedure
    const { data: campaigns, isLoading, error } = useQuery(trpc.getCampaigns.queryOptions());
    // Theme-based classes for styling
    const containerClasses = theme === "light" ? "bg-gray-100" : "bg-gray-900";
    const cardClasses = theme === "light" ? "bg-white" : "bg-gray-800";
    const textClasses = theme === "light" ? "text-gray-800" : "text-gray-200";
  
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
  
    console.log(campaigns); // Log campaigns to check if they contain all items

    return (
      <div className={`${containerClasses} min-h-screen p-4 transition-colors duration-300`}>
        <div className="max-w-4xl mx-auto">
          <h1 className={`text-3xl font-bold mb-6 ${textClasses}`}>My Campaigns</h1>
          {campaigns && campaigns.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {campaigns.map((campaign) => (
                <div key={campaign.id} className={`${cardClasses} p-4 rounded-lg shadow`}>
                  <h2 className={`text-2xl font-semibold ${textClasses}`}>
                    {campaign.name || "Untitled Campaign"}
                  </h2>
                  <p className={textClasses}>
                    <strong>Setting:</strong> {campaign.setting}
                  </p>
                  <p className={textClasses}>
                    <strong>Character:</strong> {campaign.character}
                  </p>
                  <p className={`${textClasses} text-sm`}>
                    Created: {new Date(campaign.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className={textClasses}>You have no campaigns yet.</p>
          )}
        </div>
      </div>
    );
  }
