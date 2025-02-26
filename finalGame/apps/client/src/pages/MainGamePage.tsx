import { useTRPC } from "../utils/trpc";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useTheme } from "../ThemeContext"; // adjust path if needed

export default function MainGamePage() {
  const trpc = useTRPC();
  const { theme } = useTheme();

  const [inputValue, setInputValue] = useState("");
  const [chatMessages, setChatMessages] = useState<string[]>([]);

  const mutation = useMutation(trpc.generateResponse.mutationOptions());

  const handleSend = () => {
    if (inputValue.trim() !== "") {
      setChatMessages((prev) => [...prev, inputValue]);
      mutation.mutate(
        { prompt: inputValue },
        {
          onSuccess: (data) => {
            setChatMessages((prev) => [...prev, data]);
          },
          onError: (error) => {
            console.error("Error:", error);
          },
        }
      );
      setInputValue("");
    }
  };

  // Define classes based on theme
  const containerClasses =
    theme === "light" ? "bg-gray-50" : "bg-gray-900";
  const cardBgClasses =
    theme === "light" ? "bg-white" : "bg-gray-800";
  const textColorClasses =
    theme === "light" ? "text-gray-800" : "text-gray-200";

  return (
    <div className={`flex flex-col h-screen ${containerClasses} p-4 transition-colors duration-300`}>
      <div className="flex-1 p-4 overflow-auto">
        <h1 className={`text-2xl font-bold text-center mb-4 ${textColorClasses}`}>
          WOAH A TEXT BOX
        </h1>
        <div className={`max-h-60 overflow-y-auto mb-4 border rounded p-3 ${cardBgClasses} transition-colors duration-300`}>
          {chatMessages.map((msg, index) => (
            <div key={index} className={`my-2 ${textColorClasses}`}>
              {msg}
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
