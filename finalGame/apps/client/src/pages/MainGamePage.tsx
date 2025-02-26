import { useTRPC } from "../utils/trpc";
import { useState } from "react";

export default function MainGamePage() {
  const trpc = useTRPC();
  const [inputValue, setInputValue] = useState("");
  const [chatMessages, setChatMessages] = useState<string[]>([]);

  // Use a mutation for the AI response
  const generateResponseMutation = trpc.generateResponse.useMutation();

  const handleSend = async () => {
    if (inputValue.trim() !== "") {
      // Append the user's message to the chat log
      setChatMessages((prev) => [...prev, `User: ${inputValue}`]);

      try {
        // Call the AI endpoint using the mutation
        const result = await generateResponseMutation.mutateAsync({ prompt: inputValue });

        // Append the AI's response to the chat log
        if (result) {
          setChatMessages((prev) => [...prev, `AI: ${result}`]);
        }
      } catch (error) {
        setChatMessages((prev) => [...prev, "AI: Error fetching response."]);
      }

      setInputValue(""); // Clear input field after sending message
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <div style={{ flex: 1, padding: "1rem" }}>
        <h1>AI Chat</h1>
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
        <button
          onClick={handleSend}
          style={{ padding: "0.5rem 1rem" }}
          disabled={generateResponseMutation.isLoading} // Disable button when loading
        >
          {generateResponseMutation.isLoading ? "Thinking..." : "Send"}
        </button>
      </div>
    </div>
  );
}
