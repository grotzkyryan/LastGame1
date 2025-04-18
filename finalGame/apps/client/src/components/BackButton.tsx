import { useNavigate } from "react-router-dom"
import { useTheme } from "../ThemeContext";

export default function BackButton(){
    const navigate = useNavigate();
    const { theme } = useTheme();
    const borderClasses = theme === "light" ? "border-gray-300" : "border-yellow-300";

    return (
        <button
        id="back-btn"
        onClick={() => navigate('/main_menu')}
        className={`p-2 rounded-full transition-all transform hover:scale-110 bg-gradient-to-br from-yellow-300 to-yellow-500 shadow-md absolute left-4 top-4 border-2 ${borderClasses}`}
      >
        <p className='sr-only'>Navigate Back</p>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
      </button>
    )
}