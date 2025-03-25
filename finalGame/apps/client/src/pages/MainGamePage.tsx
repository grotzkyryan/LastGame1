import { useState, useRef, useEffect } from "react";
import { useTRPC } from "../utils/trpc";
import { useMutation } from "@tanstack/react-query";
import { useTheme } from "../ThemeContext"; 
import { useLocation } from "react-router-dom";
import NavDrawer from "../components/NavDrawer";
import parchment from "../assets/parchment.jpg"; 

interface ChatMessage {
  id: number;
  sender: "user" | "ai";
  text: string;
}

interface LocationState {
  campaignId: string;
  character: string;
  setting: string;
}

export default function MainGamePage() {
  const { theme } = useTheme();
  const trpc = useTRPC();
  const location = useLocation();
  const campaignData = location.state as LocationState;

  // Chat state and refs
  const [inputValue, setInputValue] = useState("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const nextId = useRef(0);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // TRPC mutation
  const mutation = useMutation(trpc.generateResponse.mutationOptions());

  // Initial game setup when component mounts
  useEffect(() => {
    if (campaignData) {
      const initialPrompt = `You are a Dungeon Master. The setting is: ${campaignData.setting}. The player character is: ${campaignData.character}. Please start the game by describing the scene and asking what the player would like to do.`;
      
      const placeholderId = nextId.current++;
      const placeholderMessage: ChatMessage = {
        id: placeholderId,
        sender: "ai",
        text: "Dungeon Master is setting up the game...",
      };
      setChatMessages([placeholderMessage]);

      mutation.mutate(
        { prompt: initialPrompt },
        {
          onSuccess: (response) => {
            setChatMessages([
              {
                id: placeholderId,
                sender: "ai",
                text: response
              }
            ]);
          },
          onError: (error) => {
            setChatMessages([
              {
                id: placeholderId,
                sender: "ai",
                text: "Error: Failed to start the game. Please try again."
              }
            ]);
          },
        }
      );
    }
  }, [campaignData]);

  // Scroll to bottom on new messages
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [chatMessages]);

  // Send message logic
  const handleSend = () => {
    if (inputValue.trim() === "") return;

    const userMessage: ChatMessage = {
      id: nextId.current++,
      sender: "user",
      text: inputValue,
    };
    setChatMessages((prev) => [...prev, userMessage]);

    const placeholderId = nextId.current++;
    const placeholderMessage: ChatMessage = {
      id: placeholderId,
      sender: "ai",
      text: "Dungeon Master is typing...",
    };
    setChatMessages((prev) => [...prev, placeholderMessage]);

    const prompt = inputValue;
    mutation.mutate(
      { prompt },
      {
        onSuccess: (data) => {
          setChatMessages((prev) =>
            prev.map((msg) =>
              msg.id === placeholderId ? { ...msg, text: data } : msg
            )
          );
        },
        onError: (error) => {
          console.error("Error:", error);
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
  };

  // Themed text color
  const textColorClasses = theme === "light" ? "text-gray-800" : "text-gray-200";

  // Setting up Stats type with associated variables to pass in spans later
  type Stats = {
    level: number;
    health: number;
    energy: number;
    difficulty: "Easy" | "Medium" | "Hard";
    danger: "Low" | "Moderate" | "High";
  }

  const campaignStats: Stats = {
    level: 26,
    health: 98,
    energy: 42, 
    difficulty: "Medium", 
    danger: "Low"
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-black overflow-hidden">
      {/* Optional NavDrawer */}
      <NavDrawer />

      {/* Top bar (icons, etc.) */}
      <div className="flex items-center justify-end px-4 py-2 text-white space-x-4">
        {/* Replace with your real icons or placeholders */}
        <i className="fas fa-signal" />
        <i className="fas fa-cog" />
        <i className="fas fa-battery-half" />
      </div>

      {/* Main layout: left stats, center parchment, right panel */}
      <div className="flex flex-1 overflow-hidden">

        {/* LEFT COLUMN: Player Stats */}
        <div className="w-1/5 min-w-[180px] px-4 py-6 text-white">
          <div className="mb-4">
            <span className="block font-semibold text-sm uppercase opacity-75">
              Player Level
            </span>
            <span className="text-green-400">Lv. {campaignStats.level}</span>
          </div>
          <div className="mb-4">
            <span className="block font-semibold text-sm uppercase opacity-75">
              Health
            </span>
            <span className="text-green-400">{campaignStats.health}/100</span>
          </div>
          <div className="mb-4">
            <span className="block font-semibold text-sm uppercase opacity-75">
              Energy
            </span>
            <span className="text-red-400">{campaignStats.energy}/100</span>
          </div>
          <div className="mb-4">
            <span className="block font-semibold text-sm uppercase opacity-75">
              Difficulty
            </span>
            <span className="text-yellow-400">{campaignStats.difficulty}</span>
          </div>
          <div className="mb-4">
            <span className="block font-semibold text-sm uppercase opacity-75">
              Danger
            </span>
            <span className="text-yellow-400">{campaignStats.danger}</span>
          </div>
        </div>

        {/* CENTER COLUMN: Large Parchment Area (Chat) */}
        <div className="flex-1 relative flex flex-col items-center justify-center">
          <div
            className="w-full h-full bg-cover bg-center relative"
            style={{ backgroundImage: `url(${parchment})` }}
          >
            {/* 
              Chat content over the parchment
              We can place an absolutely-positioned container if you want text 
              to scroll inside the parchment area. 
            */}
            <div
              ref={chatContainerRef}
              className={`
                absolute inset-0
                overflow-auto
                p-6
                ${textColorClasses}
              `}
            >
              {chatMessages.map((msg) => (
                <div key={msg.id} className="mb-2">
                  {msg.sender === "ai" ? (
                    <div className="italic text-gray-800">
                      {msg.text === "Dungeon Master is typing..." && (
                        <svg
                          className="inline-block animate-spin h-5 w-5 text-blue-500 mr-2"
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
                      {msg.text}
                    </div>
                  ) : (
                    <div className="font-semibold text-blue-900">{msg.text}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Request Guide + Input */}
        <div className="w-1/5 min-w-[180px] px-4 py-6 flex flex-col justify-between">
          {/* Button at the top */}
          <div className="mb-4 flex justify-end">
            <button className="bg-blue-600 hover:bg-blue-700 text-white rounded px-4 py-2">
              Request Guide Assistance
            </button>
          </div>

          {/* Input at the bottom */}
          <div>
            <input
              type="text"
              placeholder="Start typing here"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleSend();
                }
              }}
              className="
                w-full p-2 
                bg-gray-800 text-white 
                rounded 
                focus:outline-none focus:ring-2 focus:ring-blue-500
              "
            />
          </div>
        </div>
      </div>
    </div>
  );
}
