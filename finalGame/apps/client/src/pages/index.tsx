import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useTRPC } from "../utils/trpc";
import { useQuery } from "@tanstack/react-query";
import { DiceIcon } from "../components/DiceIcon";

// Make sure you have these assets in your project (adjust paths as needed)
import myLogo from "../assets/LastGameLogo.png";

export default function IndexPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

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

    // Navigate to the main menu after successful login.
    navigate("/main_menu");
  };

  return (
    <div className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden">
      <div className="relative min-h-screen bg-black flex items-center justify-center">
        <div className="full-page-container flex items-center justify-center">


          <DiceIcon />
          <DiceIcon />
          <DiceIcon />
          <DiceIcon />

        </div>
      </div>
      {/* Content container (stack above the frame) */}
      <div className="relative z-10 w-full max-w-md p-8 border-2 border-yellow-300 rounded-md">
        {/* Logo at the top (optional) */}
        <div className="flex justify-center mb-4">
          <img src={myLogo} alt="Logo" className="w-24 h-24" />
        </div>

        {/* Title */}
        <h1 className="text-center text-4xl font-bold text-yellow-300 mb-6 font-[cursive]">
          The Ultimate Last Game
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col items-center">
          {/* Username field */}
          <div className="form-control mb-4 w-5/6">
            <label className="label">
              <span className="label-text text-yellow-200">Username</span>
            </label>
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="input input-bordered bg-black text-yellow-100 placeholder-yellow-500 border-yellow-600 focus:outline-none focus:border-yellow-400"
            />
          </div>

          {/* Password field */}
          <div className="form-control mb-4 w-5/6">
            <label className="label">
              <span className="label-text text-yellow-200">Password</span>
            </label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input input-bordered bg-black text-yellow-100 placeholder-yellow-500 border-yellow-600 focus:outline-none focus:border-yellow-400"
            />
          </div>

          {/* Create account link */}
          <div className="mt-4 text-center">
            <Link
              to="/create_account"
              className="underline text-yellow-300 hover:text-yellow-400"
            >
              Don&apos;t have an account? Create one
            </Link>
          </div>

          {/* Login button */}
          <div className="card-actions justify-center mt-6 w-full">
            <button
              type="submit"
              className="btn w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-2"
            >
              Login
            </button>
          </div>
        </form>
        
      </div>

      <div className="relative min-h-screen bg-black flex items-center justify-center">
        <div className="full-page-container flex items-center justify-center">



          <DiceIcon />
          <DiceIcon />
          <DiceIcon />
          <DiceIcon />

        </div>
      </div>
    </div>
    
  );
}
