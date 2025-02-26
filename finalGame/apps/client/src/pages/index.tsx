import { Link } from "react-router-dom";
import { useState } from "react";
import { useTRPC } from "../utils/trpc";
import { useQuery } from "@tanstack/react-query";

export default function IndexPage() {
  const trpc = useTRPC();
  const query = useQuery(trpc.sayHi.queryOptions());
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
      <div className="card w-96 bg-base-100 shadow-xl">
        <div className="card-body">
          <h1 className="text-3xl font-bold text-center mb-6">
            Welcome to Our App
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
          <div className="card-actions justify-center">
            <Link to="/main_menu" className="btn btn-primary w-full">
              Go to Main Menu
            </Link>
          </div>
          {query.data && (
            <div className="text-center mt-4 text-sm text-gray-600">
              {query.data}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
