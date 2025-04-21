import React, { useState } from "react";
import { useTheme } from "../ThemeContext";
import { useNavigate } from "react-router-dom";

export default function CreateAccountPage() {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const containerClasses = theme === "light" ? "bg-gray-100" : "bg-black";
  const textClasses = theme === "light" ? "text-light-txt" : "text-yellow-300";
  const borderClasses = theme === "light" ? "border-gray-300" : "border-yellow-300";

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const registerRes = await fetch("/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        email,
        password,
        confirmPassword,
      }),
    });

    if (!registerRes.ok) {
      const data = await registerRes.json();
      console.error(data);
      alert(data.message);

      return;
    }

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
      console.error(data);
      alert(data.message);

      return;
    }

    // Set authentication state in localStorage for ProtectedRoute
    localStorage.setItem('isLoggedIn', 'true');
    
    // Navigate to the main menu after successful login
    navigate("/main_menu");
  };

  return (
    <div className={`min-h-screen ${containerClasses} ${textClasses} relative`}>
      <button
        onClick={() => navigate('/main_menu')}
        className={`p-2 rounded transition-colors ${theme === 'light' ? 'hover:bg-gray-200' : 'hover:bg-gray-700'} absolute left-4 top-4`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
      </button>
      
      <div className={`min-h-screen flex items-center justify-center p-4`}>
        <div className={`relative ${borderClasses} z-10 w-full max-w-md p-8 border-2 rounded-md`}>
          <h1 className="text-center text-4xl font-bold mb-6 font-[cursive]">
            Create Account
          </h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="username" className="block mb-1">
                Username
              </label>
              <input
                type="text"
                id="username"
                className={`w-full ${borderClasses} bg-inherit px-3 py-2 input input-bordered placeholder-yellow-500 focus:outline-none focus:border-yellow-400`}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block mb-1">
                Email
              </label>
              <input
                type="email"
                id="email"
                className={`w-full ${borderClasses} bg-inherit px-3 py-2 input input-bordered placeholder-yellow-500 focus:outline-none focus:border-yellow-400`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="password" className="block mb-1">
                Password
              </label>
              <input
                type="password"
                id="password"
                className={`w-full ${borderClasses} bg-inherit px-3 py-2 input input-bordered placeholder-yellow-500 focus:outline-none focus:border-yellow-400`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="confirmPassword" className="block mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                className={`w-full ${borderClasses} bg-inherit px-3 py-2 input input-bordered placeholder-yellow-500 focus:outline-none focus:border-yellow-400`}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <div className="mt-4 text-center">
              <button
                type="submit"
                className={`w-full ${theme === "light" ? "bg-yellow-200": "bg-yellow-800"} ${theme === "light" ? "hover:bg-yellow-300": "hover:bg-yellow-700"} py-2 rounded transition-colors`}
              >
                Create Account
              </button>
            </div>
        </form>
      </div>
    </div>
    </div>
  );
}
