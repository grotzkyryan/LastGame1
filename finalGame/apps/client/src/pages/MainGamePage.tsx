"use client";

import { useState, useRef, useEffect } from "react";
import { useTRPC } from "../utils/trpc";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useTheme } from "../ThemeContext";
import { useLocation, useNavigate } from "react-router-dom";
import parchment from "../assets/parchment.jpg";
import {
  DiceRollDisplay,
  getRollContext,
  isDiceRollNeeded,
  type DiceRollResult,
} from "../utils/DiceRoller";
import StatsMenu from "../components/StatsMenu";
import { DiceIcon } from "../components/DiceIcon";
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
      // level is computed from xp (each 100 xp is a new level)
      Strength: number;
      Dexterity: number;
      Constitution: number;
      Intelligence: number;
      Wisdom: number;
      Charisma: number;
    };
  };
}

// Define a type for the stats data returned from the server
type CharacterStats = {
  xp: number;
  Strength: number;
  Dexterity: number;
  Constitution: number;
  Intelligence: number;
  Wisdom: number;
  Charisma: number;
  [key: string]: number; // Index signature for dynamic stat access
}

export default function MainGamePage() {
  const { theme } = useTheme();
  const trpc = useTRPC();
  const location = useLocation();
  const navigate = useNavigate();
  const campaignData = location.state as LocationState;

  // Chat and game state
  const [inputValue, setInputValue] = useState("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [gameContext, setGameContext] = useState("");
  const [gameOptions, setGameOptions] = useState<GameOption[]>([]);
  const [diceRollResult, setDiceRollResult] = useState<
    DiceRollResult | undefined
  >(undefined);
  const [showDiceRoller, setShowDiceRoller] = useState(false);
  const nextId = useRef(0);
  const chatRef = useRef<HTMLDivElement>(null);
  const [isAtBottom, setIsAtBottom] = useState(true);
  const [currentOption, setCurrentOption] = useState<GameOption | null>(null);
  const [currentModifier, setCurrentModifier] = useState(0);
  const [showStatsUpgradePopup, setShowStatsUpgradePopup] = useState(false);

  // Local XP state for optimistic updates—this will be our single source for XP.
  const [localXp, setLocalXp] = useState(0);
  // Track the last level at which we showed the upgrade popup
  const [lastPopupLevel, setLastPopupLevel] = useState(1);
  // Counter to trigger stats refresh
  const [statsRefreshCounter, setStatsRefreshCounter] = useState(0);
  
  // TRPC mutations and queries
  const mutation = useMutation(trpc.generateResponse.mutationOptions());
  const statsQuery = useQuery(
    trpc.getStats.queryOptions({
      characterId: Number(campaignData.characterModel?.id),
    })
  );
  const updateXP = useMutation(trpc.updateXP.mutationOptions());
  const updateStats = useMutation(trpc.updateStats.mutationOptions());

  // (Optional) Log backend stats for debugging.
  useEffect(() => {
    if (statsQuery.data) {
      console.log("Backend stats:", statsQuery.data);
      // Uncomment the following line to sync local XP on first load.
      // const stats = statsQuery.data as unknown as CharacterStats;
      // setLocalXp(stats.xp);
    }
  }, [statsQuery.data]);

  function extractJsonFromResponse(response: string): string {
    const regex = /```json\s*([\s\S]*?)\s*```/;
    const match = regex.exec(response);
    return match ? match[1] : response;
  }

  const handleResponse = (response: string, placeholderId: number) => {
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

  // Use the original query setup but with proper type annotation
  const { data: gameData } = useQuery(
    trpc.loadMainGame.queryOptions({
      campaignId: Number(campaignData.campaignId),
    })
  ) as { data: { events: { description: string }[] } };

  useEffect(() => {
    if (campaignData && gameData && gameData.events && gameData.events.length > 0) {
      const savedSummary = gameData.events[gameData.events.length - 1].description;
      const optionsPrompt = `You are a Dungeon Master. Given the following campaign summary: "${savedSummary}", please output ONLY a valid JSON object with exactly two keys: "context" and "options". The "context" key must be exactly the provided campaign summary, and the "options" key should be an array of exactly four objects. Each object must have an "id" and a "text" property. Do not modify the context.`;
      const placeholderId = nextId.current++;
      const placeholderMessage: ChatMessage = {
        id: placeholderId,
        sender: "ai",
        text: "Loading campaign...",
      };
      setChatMessages([placeholderMessage]);
      mutation.mutate(
        { prompt: optionsPrompt },
        {
          onSuccess: (response) => {
            handleResponse(response, placeholderId);
          },
          onError: (error) => {
            setChatMessages([
              {
                id: placeholderId,
                sender: "ai",
                text: "Error: Failed to generate options. Please try again.",
              },
            ]);
          },
        }
      );
    }
  }, [campaignData, gameData]);

  // Use the original mutation pattern with proper type annotation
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

  useEffect(() => {
    if (isAtBottom && chatRef.current) {
      chatRef.current.scrollTo({
        top: chatRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [chatMessages, isAtBottom]);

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

  function calculateAbilityModifier(score: number): number {
    return Math.floor(score / 2) - 5;
  }

  function rollDice(numDice: number, sides: number): number {
    return Math.floor(Math.random() * sides) + 1;
  }

  // --- XP update function using localXp with debug logging
  const handleXpUpdate = (optionText: string, totalRoll: number) => {
    const xpMatch = optionText.match(/(\d+)\s*XP/);
    if (!xpMatch) return 0;
    let rewardXp = Number(xpMatch[1]);
    const difficultyMatch = optionText.match(/DC\s*(\d+)/);
    const difficulty = difficultyMatch ? Number(difficultyMatch[1]) : 0;

    console.log(
      "Before update: localXp =",
      localXp,
      "Reward XP =",
      rewardXp,
      "Total Roll =",
      totalRoll,
      "Difficulty =",
      difficulty
    );

    if (totalRoll >= difficulty) {
      console.log("Dice roll success: Reward XP =", rewardXp);
    } else {
      rewardXp = rewardXp / 2;
      console.log("Dice roll failure: Reward XP =", rewardXp);
    }
    const newXp = localXp + rewardXp;
    console.log("New XP computed (localXp + rewardXp):", localXp, "+", rewardXp, "=", newXp);
    
    // Create an XP gain animation
    const xpGainElement = document.createElement('div');
    xpGainElement.textContent = `+${Math.round(rewardXp)} XP`;
    xpGainElement.className = 'absolute top-24 right-8 text-yellow-300 font-bold text-2xl';
    xpGainElement.style.animation = 'float-up 2s ease-out forwards';
    xpGainElement.style.zIndex = '100';
    
    // Add keyframes animation if not already in the document
    if (!document.getElementById('xp-animation-style')) {
      const styleElement = document.createElement('style');
      styleElement.id = 'xp-animation-style';
      styleElement.textContent = `
        @keyframes float-up {
          0% { opacity: 0; transform: translateY(20px); }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { opacity: 0; transform: translateY(-40px); }
        }
      `;
      document.head.appendChild(styleElement);
    }
    
    const statsColumn = document.querySelector('.stats-column');
    if (statsColumn) {
      statsColumn.appendChild(xpGainElement);
      setTimeout(() => {
        if (statsColumn.contains(xpGainElement)) {
          statsColumn.removeChild(xpGainElement);
        }
      }, 2000);
    }
    
    setLocalXp(newXp); // optimistic update
    updateXP
      .mutateAsync({
        characterId: Number(campaignData.characterModel?.id),
        xp: rewardXp,
      })
      .then(() => {
        console.log("XP mutation completed.");
      });
    return rewardXp;
  };

  const handleRollComplete = (result: DiceRollResult) => {
    // Create a new object that extends DiceRollResult with our additional properties
    setDiceRollResult({
      ...result,
      // These properties aren't in the original interface but we need them
      // We'll handle this with type assertion
      totalValue: result.value + currentModifier,
      modifier: currentModifier,
    } as DiceRollResult & { totalValue: number; modifier: number });
    console.log("Dice roll completed:", result, "with modifier:", currentModifier);
  };

  const handleOptionSelect = (option: GameOption) => {
    const stats = campaignData?.characterModel?.stats;
    let modifier = 0;
    if (
      stats &&
      (option.text.includes("Charisma") ||
        option.text.includes("Persuasion") ||
        option.text.includes("Intimidation") ||
        option.text.includes("Deception") ||
        option.text.includes("Diplomacy") ||
        option.text.includes("Performance"))
    ) {
      modifier = calculateAbilityModifier(stats.Charisma);
      setCurrentOption(option);
      setCurrentModifier(modifier);
      setShowDiceRoller(true);
      return;
    } else if (
      stats &&
      (option.text.includes("Dexterity") ||
        option.text.includes("Stealth") ||
        option.text.includes("Acrobatics") ||
        option.text.includes("Sleight of Hand"))
    ) {
      modifier = calculateAbilityModifier(stats.Dexterity);
      setCurrentOption(option);
      setCurrentModifier(modifier);
      setShowDiceRoller(true);
      return;
    } else if (
      stats &&
      (option.text.includes("Strength") ||
        option.text.includes("Athletics") ||
        option.text.includes("Swim") ||
        option.text.includes("Climb") ||
        option.text.includes("Jump") ||
        option.text.includes("Attack Roll") ||
        option.text.includes("Grapple"))
    ) {
      modifier = calculateAbilityModifier(stats.Strength);
      setCurrentOption(option);
      setCurrentModifier(modifier);
      setShowDiceRoller(true);
      return;
    } else if (
      stats &&
      (option.text.includes("History") ||
        option.text.includes("Geography") ||
        option.text.includes("Arcana") ||
        option.text.includes("Investigation") ||
        option.text.includes("Nature") ||
        option.text.includes("Religion") ||
        option.text.includes("Intelligence"))
    ) {
      modifier = calculateAbilityModifier(stats.Intelligence);
      setCurrentOption(option);
      setCurrentModifier(modifier);
      setShowDiceRoller(true);
      return;
    } else if (
      stats &&
      (option.text.includes("Wisdom") ||
        option.text.includes("Animal Handling") ||
        option.text.includes("Perception") ||
        option.text.includes("Survival") ||
        option.text.includes("Insight") ||
        option.text.includes("Medicine"))
    ) {
      modifier = calculateAbilityModifier(stats.Wisdom);
      setCurrentOption(option);
      setCurrentModifier(modifier);
      setShowDiceRoller(true);
      return;
    } else if (stats && option.text.includes("Constitution")) {
      modifier = calculateAbilityModifier(stats.Constitution);
      setCurrentOption(option);
      setCurrentModifier(modifier);
      setShowDiceRoller(true);
      return;
    }
    
    const newPrompt = `Context: ${gameContext}\nSelected Option: ${option.text}\n`;
    const userDecisionMessage: ChatMessage = {
      id: nextId.current++,
      sender: "user",
      text: `I choose: ${option.text}\n`,
    };
    setChatMessages((prev) => [...prev, userDecisionMessage]);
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

  const handleDiceRollResult = () => {
    if (!diceRollResult || !currentOption) return;
    const totalValue = diceRollResult.value + (diceRollResult.modifier || 0);
    let xpAwardedText = "";
    if (currentOption.text.includes("XP")) {
      const reward = handleXpUpdate(currentOption.text, totalValue);
      xpAwardedText = `\nEarned ${reward} XP`;
    }
    const newPrompt = `Context: ${gameContext}\nSelected Option: ${
      currentOption.text
    }\nDice Roll Result: ${diceRollResult.value} + ${
      diceRollResult.modifier || 0
    } = ${totalValue} (${diceRollResult.success ? "Success" : "Failure"}${
      diceRollResult.critical ? ", Critical" : ""
    })\nWhat happens next?`;
    const userDecisionMessage: ChatMessage = {
      id: nextId.current++,
      sender: "user",
      text: `I choose: ${currentOption.text}\n(Dice Roll: ${
        diceRollResult.value
      } + ${diceRollResult.modifier || 0} = ${totalValue})\n${
        diceRollResult.success ? "Success!" : "Failure"
      } ${diceRollResult.critical ? "(Critical!)" : ""}${xpAwardedText}`,
    };
    setChatMessages((prev) => [...prev, userDecisionMessage]);
    setGameOptions([]);
    setShowDiceRoller(false);
    setDiceRollResult(undefined);
    setCurrentOption(null);
    setCurrentModifier(0);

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

  useEffect(() => {
    if (diceRollResult) {
      handleDiceRollResult();
    }
  }, [diceRollResult]);

  // Check for level-up using localXp exclusively.
  useEffect(() => {
    const computedLevel = Math.floor(localXp / 100) + 1;
    console.log(
      "Checking level up: localXp =",
      localXp,
      "Computed Level =",
      computedLevel,
      "Last Popup Level =",
      lastPopupLevel
    );
    if (computedLevel > lastPopupLevel) {
      // Add a level-up animation effect before showing the popup
      const levelElement = document.querySelector('.level-flash');
      if (levelElement) {
        levelElement.classList.add('animate-pulse', 'text-yellow-300', 'scale-150');
        // Play a sound effect if available
        // const levelUpSound = new Audio('/level-up-sound.mp3');
        // levelUpSound.play().catch(e => console.log('Error playing sound:', e));
        
        setTimeout(() => {
          levelElement.classList.remove('animate-pulse', 'text-yellow-300', 'scale-150');
          setShowStatsUpgradePopup(true);
        }, 1500);
      } else {
        setShowStatsUpgradePopup(true);
      }
    }
  }, [localXp, lastPopupLevel]);

  // Use localXp for level calculation in stat upgrades.
  const handleStatUpgrade = (statName: keyof CharacterStats) => {
    if (!statsQuery.data) return;
    // We need to cast statsQuery.data to our CharacterStats type
    const stats = statsQuery.data as unknown as CharacterStats;
    const currentValue = stats[statName];
    const updatedValue = currentValue + 1;
    const newLevel = Math.floor(localXp / 100) + 1; // computed new level using localXp
    console.log(
      `Leveling up! Upgrading ${statName}: ${currentValue} -> ${updatedValue}, New Level = ${newLevel}`
    );
    updateStats
      .mutateAsync({
        characterId: Number(campaignData.characterModel?.id),
        stats: {
          [statName]: updatedValue,
          level: newLevel,
        },
      })
      .then(() => {
        // Increment the refresh counter to trigger the StatsMenu to update
        setStatsRefreshCounter(prev => prev + 1);
        
        // Close the stats upgrade popup
        setShowStatsUpgradePopup(false);
        setLastPopupLevel(newLevel); // update lastPopupLevel so the popup only shows once per level-up
      })
      .catch((error) => {
        console.error("Error updating stat:", error);
      });
  };

  // Static campaign stats for non-updating values.

  
  // Add this useEffect after the statsQuery declaration
  useEffect(() => {
    const data = statsQuery.data as any;
    // Check if the data exists and has the expected structure
    if (data && typeof data === 'object' && 'xp' in data) {
      // Initialize localXP from server stats
      setLocalXp(data.xp);
      // Also initialize lastPopupLevel based on current XP
      setLastPopupLevel(Math.floor(data.xp / 100) + 1);
    }
  }, [statsQuery.data]);

  return (
    <div className="h-screen w-screen flex flex-col bg-black overflow-hidden">
      {/* Top Status Bar */}
      <div className="flex items-center justify-end px-4 py-2 text-white space-x-4">
        <i className="fas fa-signal" />
        <i className="fas fa-cog" />
        <i className="fas fa-battery-half" />
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* LEFT COLUMN: Player Stats */}
        <div className="w-1/5 min-w-[180px] px-4 py-6">
          {/* Character Card */}
          <div className="bg-[#f4e4bc] rounded-lg shadow-md border-2 border-[#d4b48c] p-4 mb-6">
            <h3 className="font-[cursive] text-xl text-red-700 font-bold text-center mb-1 border-b-2 border-[#d4b48c] pb-1">
              {campaignData.characterModel?.name || campaignData.character}
            </h3>
            
            {/* Level Display with Animation */}
            <div className="mb-4 text-center">
              <div className="relative inline-block">
                <div className="font-[cursive] text-3xl text-red-700 font-bold transition-all duration-500 transform level-flash">
                  {Math.floor(localXp / 100) + 1}
                </div>
                <span className="block text-xs text-red-700 uppercase font-semibold">Level</span>
              </div>
            </div>
            
            {/* XP Display with Progress Bar */}
            <div className="mb-4">
              <div className="flex justify-between text-xs text-red-900 mb-1">
                <span>XP: {localXp}</span>
                <span>Next: {(Math.floor(localXp / 100) + 1) * 100}</span>
              </div>
              <div className="h-3 bg-[#e0cda0] rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-yellow-400 to-yellow-600 transition-all duration-1000 ease-out" 
                  style={{ width: `${(localXp % 100)}%` }}
                ></div>
              </div>
            </div>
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

        {/* CENTER COLUMN: Chat Area */}
        <div className="flex-1 relative flex flex-col items-center justify-center">
          <div
            className="w-full h-full bg-cover bg-center relative flex flex-col"
            style={{ backgroundImage: `url(${parchment})` }}
          >
            <div
              ref={chatRef}
              className="flex flex-col flex-grow overflow-y-auto"
              onScroll={(e) => {
                const element = e.target as HTMLDivElement;
                setIsAtBottom(
                  element.scrollTop + element.offsetHeight >=
                    element.scrollHeight
                );
              }}
            >
              {chatMessages.map((msg) => (
                <div key={msg.id} className="mb-4">
                  {msg.sender === "ai" ? (
                    <div className="relative bg-[#f4e4bc] p-4 rounded-lg shadow-md border-2 border-[#d4b48c] max-w-[95%]">
                      {msg.text === "Dungeon Master is typing..." ? (
                        <div className="flex items-center">
                          <div className="mr-2">
                            <DiceIcon color="text-yellow-600" size="w-6 h-6" />
                          </div>
                          <span className="font-[cursive] text-lg text-red-700">{msg.text}</span>
                        </div>
                      ) : (
                        <>
                          <div className="font-[cursive] text-xl text-red-700 mb-1 font-bold">Dungeon Master:</div>
                          <div className="font-serif text-gray-800 whitespace-pre-wrap">
                            {msg.text.split('\n').map((paragraph, i) => (
                              <p key={i} className="mb-2">{paragraph}</p>
                            ))}
                          </div>
                          <div className="absolute -bottom-2 right-4 w-6 h-6 bg-[#f4e4bc] border-r-2 border-b-2 border-[#d4b48c] transform rotate-45"></div>
                        </>
                      )}
                    </div>
                  ) : (
                    <div className="ml-auto text-right mb-2">
                      <div className="inline-block bg-blue-100 p-3 rounded-lg shadow-md border border-blue-200 font-medium text-blue-900 max-w-[95%]">
                        {msg.text}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Game Options */}
            {gameOptions.length > 0 && (
              <div className="mt-4">
                <div className="bg-[#f4e4bc] border-t-2 border-[#d4b48c] p-4 shadow-inner">
                  <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
                    {gameOptions.map((option, idx) => (
                      <button
                        key={option.id}
                        data-testid={`action-${idx}`}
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

            {/* Dice Roller */}
            {showDiceRoller && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-[#f4e4bc] p-6 rounded-lg shadow-lg text-center">
                  <h3 className="text-2xl font-[cursive] text-red-700 mb-4">
                    Roll the Dice!
                  </h3>
                  <DiceRollDisplay
                    onRollComplete={handleRollComplete}
                    autoRoll={false}
                    context={getRollContext(currentOption?.text || "")}
                    abilityModifier={currentModifier}
                  />
                  <button
                    onClick={() => setShowDiceRoller(false)}
                    className="mt-4 px-4 py-2 bg-red-700 text-white rounded hover:bg-red-600"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Stats Upgrade Popup */}
            {showStatsUpgradePopup && (
              <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
                <div className="bg-[#f4e4bc] p-6 rounded-lg shadow-lg text-center animate-fadeIn">
                  <div className="relative">
                    <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 animate-bounce">
                      <svg className="h-12 w-12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 3L20 13H4L12 3Z" fill="#EAB308" />
                        <rect x="10" y="11" width="4" height="10" fill="#EAB308" />
                      </svg>
                    </div>
                  </div>
                  <h3 className="text-3xl font-[cursive] text-red-700 mb-4 animate-pulse">Level Up!</h3>
                  <div className="mb-4 inline-block px-6 py-2 bg-yellow-600/30 rounded-full">
                    <span className="text-2xl font-bold text-red-800">Level {Math.floor(localXp / 100) + 1}</span>
                  </div>
                  <p className="mb-4 text-lg text-gray-800">
                    Congratulations! You have reached {localXp} XP, which
                    qualifies you for a new level. Choose one stat to upgrade:
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    {[
                      "Strength",
                      "Dexterity",
                      "Constitution",
                      "Intelligence",
                      "Wisdom",
                      "Charisma",
                    ].map((stat) => (
                      <button
                        key={stat}
                        onClick={() => handleStatUpgrade(stat as keyof CharacterStats)}
                        className="block w-full text-center bg-yellow-500 text-3xl text-red-700 font-[cursive] py-3 rounded shadow-md hover:bg-yellow-400 transition-colors"
                      >
                        {stat}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setShowStatsUpgradePopup(false)}
                    className="block w-full text-center bg-yellow-500 text-3xl text-red-700 font-[cursive] py-3 rounded shadow-md hover:bg-yellow-400 transition-colors mt-4"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Character Stats */}
        <div className="w-1/5 min-w-[180px] px-4 py-6 stats-column relative">
          {campaignData.characterModel?.id && 
            <StatsMenu 
              characterId={Number(campaignData.characterModel.id)} 
              refreshTrigger={statsRefreshCounter} 
            />}
        </div>
      </div>
    </div>
  );
}
