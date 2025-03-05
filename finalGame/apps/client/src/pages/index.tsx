import { Link } from "react-router-dom";
import { useState } from "react";
import { useTRPC } from "../utils/trpc";
import { useQuery } from "@tanstack/react-query";
import myLogo from "../assets/LastGameLogo.png"; // Use default import

export default function IndexPage() {
  const trpc = useTRPC();
  const query = useQuery(trpc.sayHi.queryOptions());
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
      <div className="card w-96 bg-base-100 shadow-xl">
        <div className="card-body">

        <img
            src={myLogo}
            alt="Logo"
            className="w-24 h-24 mx-auto mb-4" // Adjust size and margins as needed
          />
          <h1 className="text-3xl font-bold text-center mb-6">
            Welcome to Last Game
          </h1>
          <div className="form-control mb-4">
            <label className="label">
              <span className="label-text">Username</span>
            </label>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="input input-bordered"
            />
          </div>
          <div className="form-control mb-4">
            <label className="label">
              <span className="label-text">Password</span>
            </label>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input input-bordered"
            />
          </div>
          <div className="mt-4 text-center underline ${textClasses}}">
            <Link to="/create_account">
              Don't have an account? Create an account
            </Link>
          </div>
          <div className="card-actions justify-center">
            <Link to="/main_menu" className="btn btn-primary w-full">
              Go to Main Menu
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
