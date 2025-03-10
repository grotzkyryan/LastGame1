import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import myLogo from "../assets/LastGameLogo.png"; // Use default import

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
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
      <div className="card w-96 bg-base-100 shadow-xl">
        <form onSubmit={handleSubmit} className="card-body">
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
            <button type="submit" className="btn btn-primary w-full">
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
