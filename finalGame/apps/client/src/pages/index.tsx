import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { DiceIcon } from "../components/DiceIcon";
import { useTheme } from "../ThemeContext";

// Make sure you have these assets in your project (adjust paths as needed)
import myLogo from "../assets/LastGameLogo.png";

export default function IndexPage() {
  const { theme } = useTheme();
  const containerClasses = theme === "light" ? "bg-gray-100" : "bg-black";
  const textClasses = theme === "light" ? "text-light-txt" : "text-yellow-300";
  const borderClasses = theme === "light" ? "border-gray-300" : "border-yellow-300";
  const diceColor = theme === "light" ? "light-txt" : "text-yellow-500";
  const errorBgClass = theme === "light" ? "bg-red-100" : "bg-red-900/60";
  const errorTextClass = theme === "light" ? "text-red-700" : "text-red-300";
  const errorBorderClass = theme === "light" ? "border-red-300" : "border-red-700";

  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isShaking, setIsShaking] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(""); // Clear any previous errors
    
    try {
      const loginRes = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      if (!loginRes.ok) {
        const data = await loginRes.json();
        console.error("Login failed:", data);
        
        // Set error message and trigger shake animation
        setErrorMessage(data.message || "Invalid username or password. Please try again.");
        setIsShaking(true);
        
        // Reset shake animation after it completes
        setTimeout(() => setIsShaking(false), 820);
        return;
      }

      // Store login status in localStorage
      localStorage.setItem('isLoggedIn', 'true');
      
      // You might also want to store the username or user ID
      // localStorage.setItem('username', username);
      
      // Navigate to the main menu after successful login.
      navigate("/main_menu");
    } catch (error) {
      console.error("Login error:", error);
      setErrorMessage("Invalid username or password. Please try again.");
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 820);
    }
  };

  return (
    <div className={`relative min-h-screen ${containerClasses} ${textClasses} ${borderClasses} flex items-center justify-center overflow-hidden`}>
      <div className="relative min-h-screen flex items-center justify-center">
        <div className="full-page-container flex items-center justify-center">
        <DiceIcon color={diceColor}/>
        <DiceIcon color={diceColor}/>
        <DiceIcon color={diceColor}/>
        <DiceIcon color={diceColor}/>
        </div>
      </div>
      {/* Content container (stack above the frame) */}
      <main className="relative z-10 w-full max-w-md p-8 border-2 rounded-md">
        {/* Logo at the top (optional) */}
        <div className="flex justify-center mb-4">
          <img src={myLogo} alt="Logo; Wizard head with hat" className="w-24 h-24" />
        </div>

        {/* Title */}
        <h1 className="text-center text-4xl font-bold mb-6 font-[cursive]">
          The Ultimate Last Game
        </h1>

        {/* Error message display */}
        {errorMessage && (
          <div 
            className={`${errorBgClass} ${errorTextClass} ${errorBorderClass} border-2 rounded-md p-4 mb-6 w-full
            ${isShaking ? 'animate-shake' : ''} shadow-md flex items-center`}
          >
            <svg className="w-6 h-6 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <span className="font-[cursive] text-lg">{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className={`flex flex-col items-center ${textClasses}`}>
          {/* Username field */}
          <div className="form-control mb-4 w-5/6">
            <label className="label" htmlFor="username-input">
              <span className="label-text">Username</span>
            </label>
            <input
              id="username-input"
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className={`input input-bordered bg-inherit focus:outline-none ${borderClasses} focus:border-yellow-400`}
            />
          </div>

          {/* Password field */}
          <div className="form-control mb-4 w-5/6">
            <label className="label" htmlFor="password-input">
              <span className="label-text">Password</span>
            </label>
            <input
              id="password-input"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`input input-bordered bg-inherit focus:outline-none ${borderClasses} focus:border-yellow-400`}
            />
          </div>

          {/* Create account link */}
          <div className="mt-4 text-center">
            <Link
              to="/create_account"
              className="underline hover:text-yellow-400"
            >
              Don&apos;t have an account? Create one
            </Link>
          </div>

          {/* Login button */}
          <div className="card-actions justify-center mt-6 w-full">
            <button
              type="submit"
              className={`btn w-full ${borderClasses} hover:bg-yellow-600 font-semibold py-2`}
            >
              Login
            </button>
          </div>
        </form>
      </main>

      <div className="relative min-h-screen flex items-center justify-center">
        <div className="full-page-container flex items-center justify-center">
          <DiceIcon color={diceColor}/>
          <DiceIcon color={diceColor}/>
          <DiceIcon color={diceColor}/>
          <DiceIcon color={diceColor}/>
        </div>
      </div>
    </div>
    
  );
}
