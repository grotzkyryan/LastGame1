import { useTRPC } from "../utils/trpc";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

export default function MainGamePage() {
  const trpc = useTRPC();
  //const query = useQuery(trpc.mainGame.queryOptions());
  const [inputValue, setInputValue] = useState("");
  const [chatMessages, setChatMessages] = useState<string[]>([]);

  const mutation = useMutation(trpc.generateResponse.mutationOptions());

  const handleSend = () => {
    if (inputValue.trim() !== "") {
      setChatMessages((prev) => [...prev, inputValue]);
      // Call the mutate method with the prompt directly
      mutation.mutate({ prompt: inputValue }, {
        onSuccess: (data) => {
          // Handle success, e.g., update chat messages with the response
          setChatMessages((prev) => [...prev, data]);
        },
        onError: (error) => {
          // Handle error
          console.error("Error:", error);
        },
      });
      setInputValue("");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <div style={{ flex: 1, padding: "1rem" }}>
        <h1>WOAH A TEXT BOX</h1>
      </div>
        <div
          style={{
            maxHeight: "200px",
            overflowY: "auto",
            marginBottom: "1rem",
            border: "1px solid #ddd",
            padding: "0.5rem",
          }}
        >
          {chatMessages.map((msg, index) => (
            <div key={index} style={{ margin: "0.5rem 0" }}>
              {msg}
            </div>
          ))}
        </div>
        <div style={{ display: "flex" }}>
          <input
            type="text"
            placeholder="Type your message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            style={{ flex: 1, marginRight: "0.5rem", padding: "0.5rem" }}
          />
          <button onClick={handleSend} style={{ padding: "0.5rem 1rem" }}>
            Send
          </button>
        </div>

    </div>
  );
}
