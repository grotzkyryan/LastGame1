import { useState } from "react";
import { useTRPC } from "../utils/trpc";
import { useMutation } from "@tanstack/react-query";

export default function MakeUser() {
  const trpc = useTRPC();
  const userMaker = useMutation(trpc.makeUser.mutationOptions());

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (event: { preventDefault: () => void; }) => {
    event.preventDefault();
    userMaker.mutate({
      username: username,
      email: email,
      password: password,
    });
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username</label>
          <input
            type="text"
            id="username"
            name="username"
            placeholder="Enter Username Here"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div>
          <label>Email</label>
          <input
            type="text"
            id="email"
            name="email"
            placeholder="Enter Email Here"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label>Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter Password Here"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div>
          <button type="submit">Create User</button>
        </div>
      </form>
    </div>
  );
}
