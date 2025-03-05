import { Link } from "react-router-dom";
import { useTheme } from '../ThemeContext';
import { useNavigate } from 'react-router-dom';

export default function CreateCampaignPage() {
  const { theme } = useTheme();
  const navigate = useNavigate();

  // Theme-based classes
  const containerClasses = theme === 'light' ? 'bg-gray-100' : 'bg-gray-900';
  const cardClasses = theme === 'light' ? 'bg-white' : 'bg-gray-800';
  const textClasses = theme === 'light' ? 'text-gray-800' : 'text-gray-200';

  const handleCreateCampaign = () => {
    // Your campaign creation logic goes here.
    console.log('Campaign created!');
  };

  return (
    <div className={`${containerClasses} min-h-screen flex items-center justify-center p-4 transition-colors duration-300`}>
      <div className={`${cardClasses} rounded-lg shadow-lg p-8 w-full max-w-md transition-colors duration-300 text-center`}>
        <h1 className={`text-3xl font-bold mb-6 ${textClasses}`}>
          Create Campaign
        </h1>
        <Link 
          to="/new_game"
          onClick={handleCreateCampaign}
          className="w-full py-2 px-4 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors duration-300">
          Create Campaign
        </Link>
      </div>
    </div>
  );
}
