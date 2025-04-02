import { useState, useRef, useEffect } from "react";
import { useTRPC } from "../utils/trpc";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useTheme } from "../ThemeContext";
import { useLocation, useNavigate } from "react-router-dom";
import NavDrawer from "../components/NavDrawer";
import parchment from "../assets/parchment.jpg"; 
import StatsMenu from "../components/StatsMenu";


import WifiIcon from "@mui/icons-material/Wifi";
import SettingsIcon from "@mui/icons-material/Settings";
import BatteryFullIcon from "@mui/icons-material/BatteryFull";

interface ChatMessage {
  id: number;
  sender: "user" | "ai";
  text: string;
}

interface GameOption {
  id: string;
  text: string;
}

interface LocationState {
  campaignId: string;
  character: string;
  setting: string;
  characterModel?: {
    name: string;
    description: string;
    id: number;
    stats?: {
      xp: number;
      Strength: number;
      Dexterity: number;
      Constitution: number;
      Intelligence: number;
      Wisdom: number;
      Charisma: number;
    };
  };
}


export default function MainGamePage() {
  const { theme } = useTheme();
  const trpc = useTRPC();
  const location = useLocation();
  const navigate = useNavigate();
  const campaignData = location.state as LocationState;

  // Chat state and refs
  const [inputValue, setInputValue] = useState("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  // New state variables for narrative context and dynamic options
  const [gameContext, setGameContext] = useState("");
  const [gameOptions, setGameOptions] = useState<GameOption[]>([]);
  const nextId = useRef(0);
  const chatRef = useRef<HTMLDivElement>(null);
  const [isAtBottom, setIsAtBottom] = useState(true);

  // TRPC mutation
  const mutation = useMutation(trpc.generateResponse.mutationOptions());

  // Utility function to extract JSON from a markdown code block
  function extractJsonFromResponse(response: string): string {
    const regex = /```json\s*([\s\S]*?)\s*```/;
    const match = regex.exec(response);
    if (match) {
      return match[1];
    }
    return response;
  }

  // Helper to parse the response and update state
  const handleResponse = (response: string, placeholderId: number) => {
    // Remove any markdown formatting
    const cleanResponse = extractJsonFromResponse(response);
    console.log("Cleaned JSON response:", cleanResponse);
    try {
      const parsed = JSON.parse(cleanResponse);
      if (parsed.context && parsed.options) {
        setGameContext(parsed.context);
        setGameOptions(parsed.options);
        setChatMessages((prev) =>
          prev.map((msg) =>
            msg.id === placeholderId ? { ...msg, text: parsed.context } : msg
          )
        );
      } else {
        setChatMessages((prev) =>
          prev.map((msg) =>
            msg.id === placeholderId ? { ...msg, text: cleanResponse } : msg
          )
        );
      }
    } catch (e) {
      console.error("Error parsing response JSON:", e);
      setChatMessages((prev) =>
        prev.map((msg) =>
          msg.id === placeholderId ? { ...msg, text: cleanResponse } : msg
        )
      );
    }
  };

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
            handleResponse(response, placeholderId);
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
  // Load campaign data
  const { data } = useQuery(
    trpc.loadMainGame.queryOptions({
      campaignId: Number(campaignData.campaignId),
    })
  );

  // Save campaign data
  const saveMutation = useMutation(
    trpc.saveGame.mutationOptions({
      onSuccess: () => {
        navigate("/campaign_list");
      },
      onError: (error) => {
        console.error("Error saving game:", error);
      },
    })
  );

  // Scroll to bottom on new messages
  useEffect(() => {
    if (isAtBottom && chatRef.current) {
      chatRef.current.scrollTo({
        top: chatRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [chatMessages, isAtBottom]);

  // Send text input from the player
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

    mutation.mutate(
      { prompt: inputValue },
      {
        onSuccess: (data) => {
          handleResponse(data, placeholderId);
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

  // Ability modifier calculation
  function calculateAbilityModifier(score: number): number {
    return Math.floor(score / 2) - 5;
  }
 
  // dice roll
  function rollDice(numDice: number, sides: number): number {
      return Math.floor(Math.random() * sides) + 1;
  }

  const statsQuery = useQuery(trpc.getStats.queryOptions({
    characterId: Number(campaignData.characterModel?.id)
  }));

  const updateXP = useMutation(trpc.updateXP.mutationOptions());
  // Handle when a game option is selected
  const handleOptionSelect = (option: GameOption) => {
    const stats = campaignData?.characterModel?.stats;
    let modifier = null;
    let diceRoll = null;
    let totalRoll = null;
    let xp = null;
    if (stats && (option.text.includes("Charisma") || option.text.includes("Persuasion") || option.text.includes("Intimidation") || option.text.includes("Deception") || option.text.includes("Performance"))) {
      modifier = calculateAbilityModifier(stats.Charisma);
      diceRoll = rollDice(1, 20);
      totalRoll = diceRoll + modifier;
    }
    else if (stats && (option.text.includes("Dexterity") || option.text.includes("Stealth") || option.text.includes("Acrobatics") || option.text.includes("Sleight of Hand"))) {
      modifier = calculateAbilityModifier(stats.Dexterity)
      diceRoll = rollDice(1, 20);
      totalRoll = diceRoll + modifier;
    }
    else if (stats && (option.text.includes("Strength") || option.text.includes("Athletics") || option.text.includes("Swim") || option.text.includes("Climb") || option.text.includes("Jump") || option.text.includes("Grapple"))) {
      modifier = calculateAbilityModifier(stats.Strength)
      diceRoll = rollDice(1, 20);
      totalRoll = diceRoll + modifier;
    }
    else if (stats && (option.text.includes("History") || option.text.includes("Geography") || option.text.includes("Arcana") || option.text.includes("Investigation") || option.text.includes("Nature") || option.text.includes("Religion") || option.text.includes("Intelligence"))) {
      modifier = calculateAbilityModifier(stats.Intelligence)
      diceRoll = rollDice(1, 20);
      totalRoll = diceRoll + modifier;
    }
    else if (stats && (option.text.includes("Wisdom") || option.text.includes("Animal Handling") || option.text.includes("Perception") || option.text.includes("Survival") || option.text.includes("Insight") || option.text.includes("Medicine"))) {
      modifier = calculateAbilityModifier(stats.Wisdom);
      diceRoll = rollDice(1, 20);
      totalRoll = diceRoll + modifier;
    }
    else if (stats && option.text.includes("Constitution")) {
      modifier = calculateAbilityModifier(stats.Constitution)
      diceRoll = rollDice(1, 20);
      totalRoll = diceRoll + modifier;
    }

    // Determine how much xp the player gets based on if the roll was a success or failure
    if (option.text.includes("XP")) {
      const match = option.text.match(/(\d+)\s*XP/);
      xp = match ? Number(match[1]) : 0;
      console.log("The xp is " + xp);
      const difficultyMatch = option.text.match(/DC\s*(\d+)/);
      const difficulty = difficultyMatch ? Number(difficultyMatch[1]) : 0;
      console.log("The difficulty is " + difficulty);

      if (totalRoll != null && totalRoll >= difficulty) {
        console.log("Success");
        xp = xp;
        console.log("You earned " + xp + "XP");
        updateXP.mutateAsync({
          characterId: Number(campaignData.characterModel?.id),
          xp: xp
        });
      } else {
        console.log("Failure");
        xp = xp / 2;
        console.log("You earned " + xp + "XP");
        updateXP.mutateAsync({
          characterId: Number(campaignData.characterModel?.id),
          xp: xp,
        });
      }
      statsQuery.refetch();
    }
    const newPrompt = `Context: ${gameContext}\nSelected Option: ${option.text}\nDice Roll: ${totalRoll}\nWhat happens next?`;


    // Add the player's decision to the chat
    const userDecisionMessage: ChatMessage = {
      id: nextId.current++,
      sender: "user",
      text: `I choose: ${option.text}\n(Dice Roll: ${diceRoll})\n${modifier ? `Modifier: ${modifier}` : ''}\nfinal roll point: ${totalRoll}\nEarned ${xp}XP`
    };
    setChatMessages((prev) => [...prev, userDecisionMessage]);


    // Clear the current options
    setGameOptions([]);


    const placeholderId = nextId.current++;
    const placeholderMessage: ChatMessage = {
      id: placeholderId,
      sender: "ai",
      text: "Dungeon Master is typing...",
    };
    setChatMessages((prev) => [...prev, placeholderMessage]);


    mutation.mutate(
      { prompt: newPrompt },
      {
        onSuccess: (data) => {
          handleResponse(data, placeholderId);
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
  };

  // Themed text color
  const textColorClasses =
    theme === "light" ? "text-gray-800" : "text-gray-200";

  // Setting up Stats type with associated variables to pass in spans later
  type Stats = {
    level: number;
    health: number;
    energy: number;
    difficulty: "Easy" | "Medium" | "Hard";
    danger: "Low" | "Moderate" | "High";
  };

  const campaignStats: Stats = {
    level: 26,
    health: 98,
    energy: 42,
    difficulty: "Medium",
    danger: "Low",
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-black overflow-hidden">
      {/* Optional NavDrawer */}
      <NavDrawer statsId={campaignData.characterModel?.id} />
      {/* Top bar (icons, etc.) */}
      <div className="flex items-center justify-end px-4 py-2 text-white space-x-4">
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
          <div className="mb-4">
            <span className="block font-semibold text-sm uppercase opacity-75">
              XP
            </span>
            <span className="text-green-400">{statsQuery.data?.xp}</span>
          </div>
          <div className="mt-4">
            <button
              className="btn"
              onClick={() =>
                saveMutation.mutate({
                  campaignId: Number(campaignData.campaignId),
                  messages: chatMessages,
                })
              }
            >
              Save and Exit
            </button>
          </div>
        </div>

        {/* CENTER COLUMN: Large Parchment Area (Chat) */}
        <div className="flex-1 relative flex flex-col items-center justify-center">
          <div
            className="w-full h-full bg-cover bg-center relative flex flex-col"
            style={{ backgroundImage: `url(${parchment})` }}
          >
            {/* 
              Chat content over the parchment
              We can place an absolutely-positioned container if you want text 
              to scroll inside the parchment area. 
            */}
            <div
              ref={chatRef}
              className="flex flex-col flex-grow overflow-y-auto"
              onScroll={(e) => {
                const element = e.target as HTMLDivElement;
                setIsAtBottom(element.scrollTop + element.offsetHeight >= element.scrollHeight);
              }}
            >
              {data?.events.map((event) => (
                <div className="italic text-gray-800 mb-2" key={event.id}>
                  {event.description}
                </div>
              ))}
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
                    <div className="font-semibold text-right text-blue-900">
                      {msg.text}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Game options in a fixed position with distinct background */}
            {gameOptions.length > 0 && (
              <div className="mt-4">
                <div className="bg-[#f4e4bc] border-t-2 border-[#d4b48c] p-4 shadow-inner">
                  <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
                    {gameOptions.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => handleOptionSelect(option)}
                        className="block w-auto text-center bg-yellow-500 text-xl text-red-700 font-[cursive] py-2 rounded shadow-md hover:bg-yellow-400 transition-colors"
                      >
                        {option.text}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Request Guide + Input */}
        <div className="w-1/5 min-w-[180px] px-4 py-6 flex flex-col justify-between">
          <div className="mb-4 flex justify-end">
            <button className="bg-blue-600 hover:bg-blue-700 text-white rounded px-4 py-2">
              Request Guide Assistance
            </button>
          </div>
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
              className="w-full p-2 bg-gray-800 text-white rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
