import React, { useState } from "react";
import { useTheme } from "../ThemeContext";
import { useNavigate } from "react-router-dom";

export default function CreateAccountPage() {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const containerClasses = theme === "light" ? "bg-gray-100" : "bg-gray-900";
  const cardClasses = theme === "light" ? "bg-white" : "bg-gray-800";
  const textClasses = theme === "light" ? "text-gray-800" : "text-gray-200";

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

    // Navigate to the main menu after account creation.
    navigate("/main_menu");
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="relative z-10 w-full max-w-md p-8 border-2 border-yellow-300 rounded-md">
        <h1 className="text-center text-4xl font-bold text-yellow-300 mb-6 font-[cursive]">
          Create Account
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="username" className="block mb-1 text-yellow-200">
              Username
            </label>
            <input
              type="text"
              id="username"
              className="w-full px-3 py-2 input input-bordered bg-black text-yellow-100 placeholder-yellow-500 border-yellow-600 focus:outline-none focus:border-yellow-400"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="email" className="block mb-1 text-yellow-200">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-3 py-2 input input-bordered bg-black text-yellow-100 placeholder-yellow-500 border-yellow-600 focus:outline-none focus:border-yellow-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block mb-1 text-yellow-200">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="w-full px-3 py-2 input input-bordered bg-black text-yellow-100 placeholder-yellow-500 border-yellow-600 focus:outline-none focus:border-yellow-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="confirmPassword" className="block mb-1 text-yellow-200">
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              className="w-full px-3 py-2 input input-bordered bg-black text-yellow-100 placeholder-yellow-500 border-yellow-600 focus:outline-none focus:border-yellow-400"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <div className="mt-4 text-center">
            <button
              type="submit"
              className="btn w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-2"
            >
              Create Account
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
