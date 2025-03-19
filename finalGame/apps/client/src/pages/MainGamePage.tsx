import { useTRPC } from "../utils/trpc";
import { useMutation } from "@tanstack/react-query";
import { useState, useRef, useEffect } from "react";
import { useTheme } from "../ThemeContext"; // adjust path if needed
import NavDrawer from "../components/NavDrawer";

// Define a type for chat messages
interface ChatMessage {
  id: number;
  sender: "user" | "ai";
  text: string;
}

export default function MainGamePage() {
  const trpc = useTRPC();
  const { theme } = useTheme();

  const [inputValue, setInputValue] = useState("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const nextId = useRef(0); // simple counter for unique ids

  // Create a ref for the chat container so we can scroll it
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom whenever chatMessages changes
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [chatMessages]);

  // Create the mutation
  const mutation = useMutation(trpc.generateResponse.mutationOptions());

  const handleSend = () => {
    if (inputValue.trim() !== "") {
      // Create and append the user's message
      const userMessage: ChatMessage = {
        id: nextId.current++,
        sender: "user",
        text: inputValue,
      };
      setChatMessages((prev) => [...prev, userMessage]);

      // Create and append a placeholder for the Dungeon Master's response
      const placeholderId = nextId.current++;
      const placeholderMessage: ChatMessage = {
        id: placeholderId,
        sender: "ai",
        text: "Dungeon Master is typing...",
      };
      setChatMessages((prev) => [...prev, placeholderMessage]);

      const prompt = inputValue; // capture the current input

      // Call the mutation and update the placeholder when done
      mutation.mutate(
        { prompt },
        {
          onSuccess: (data) => {
            // Replace the placeholder message with the actual response
            setChatMessages((prev) =>
              prev.map((msg) =>
                msg.id === placeholderId ? { ...msg, text: data } : msg
              )
            );
          },
          onError: (error) => {
            console.error("Error:", error);
            // Replace placeholder with an error message
            setChatMessages((prev) =>
              prev.map((msg) =>
                msg.id === placeholderId
                  ? { ...msg, text: "Error retrieving response" }
                  : msg
              )
            );
          },
        }
      );

      setInputValue("");
    }
  };

  // Define classes based on the theme
  const containerClasses = theme === "light" ? "bg-gray-50" : "bg-gray-900";
  const cardBgClasses = theme === "light" ? "bg-white" : "bg-gray-800";
  const textColorClasses = theme === "light" ? "text-gray-800" : "text-gray-200";

  return (
    <div className={`flex flex-col h-screen ${containerClasses} p-4 transition-colors duration-300`}>
      <NavDrawer />
      <div className="flex-1 p-4 overflow-auto">
        {/* Chat container with auto-scroll */}
        <div
          ref={chatContainerRef}
          className={`max-h-96 overflow-y-auto mb-4 border rounded p-3 ${cardBgClasses} transition-colors duration-300 scrollbar-thin scrollbar-thumb-gray-500 scrollbar-track-gray-300`}
        >
          {chatMessages.map((msg) => (
            <div key={msg.id} className={`my-2 ${textColorClasses} flex items-center`}>
              {/* For an AI message with placeholder text, include the spinner */}
              {msg.sender === "ai" && msg.text === "Dungeon Master is typing..." && (
                <svg
                  className="animate-spin h-5 w-5 text-blue-500 mr-2"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8z"
                  ></path>
                </svg>
              )}
              <span>{msg.text}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex">
        <input
          type="text"
          placeholder="Type your message..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleSend();
            }
          }}
          className="flex-1 mr-2 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleSend}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          Send
        </button>
      </div>
    </div>
  );
}
