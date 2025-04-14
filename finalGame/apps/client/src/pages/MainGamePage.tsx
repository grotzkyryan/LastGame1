"use client";

import { useState, useRef, useEffect } from "react";
import { useTRPC } from "../utils/trpc";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useTheme } from "../ThemeContext";
import { useLocation, useNavigate } from "react-router-dom";
import NavDrawer from "../components/NavDrawer";
import parchment from "../assets/parchment.jpg";
import {
  DiceRollDisplay,
  getRollContext,
  isDiceRollNeeded,
  type DiceRollResult,
} from "../utils/DiceRoller";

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
      // setLocalXp(statsQuery.data.xp);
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

  const { data } = useQuery(
    trpc.loadMainGame.queryOptions({
      campaignId: Number(campaignData.campaignId),
    })
  );

  useEffect(() => {
    if (campaignData && data && data.events && data.events.length > 0) {
      const savedSummary = data.events[data.events.length - 1].description;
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
  }, [campaignData, data]);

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
    console.log(
      "New XP computed (localXp + rewardXp):",
      localXp,
      "+",
      rewardXp,
      "=",
      newXp
    );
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
    setDiceRollResult({
      ...result,
      totalValue: result.value + currentModifier,
      modifier: currentModifier,
    });
    console.log(
      "Dice roll completed:",
      result,
      "with modifier:",
      currentModifier
    );
  };

  const handleOptionSelect = (option: GameOption) => {
    if (isDiceRollNeeded(option.text)) {
      let abilityModifier = 0;
      const stats = campaignData?.characterModel?.stats;
      if (stats) {
        if (
          option.text.includes("Charisma") ||
          option.text.includes("Persuasion") ||
          option.text.includes("Intimidation") ||
          option.text.includes("Deception") ||
          option.text.includes("Performance")
        ) {
          abilityModifier = calculateAbilityModifier(stats.Charisma);
        } else if (
          option.text.includes("Dexterity") ||
          option.text.includes("Stealth") ||
          option.text.includes("Acrobatics") ||
          option.text.includes("Sleight of Hand")
        ) {
          abilityModifier = calculateAbilityModifier(stats.Dexterity);
        } else if (
          option.text.includes("Strength") ||
          option.text.includes("Athletics") ||
          option.text.includes("Swim") ||
          option.text.includes("Climb") ||
          option.text.includes("Jump") ||
          option.text.includes("Grapple")
        ) {
          abilityModifier = calculateAbilityModifier(stats.Strength);
        } else if (
          option.text.includes("History") ||
          option.text.includes("Geography") ||
          option.text.includes("Arcana") ||
          option.text.includes("Investigation") ||
          option.text.includes("Nature") ||
          option.text.includes("Religion") ||
          option.text.includes("Intelligence")
        ) {
          abilityModifier = calculateAbilityModifier(stats.Intelligence);
        } else if (
          option.text.includes("Wisdom") ||
          option.text.includes("Animal Handling") ||
          option.text.includes("Perception") ||
          option.text.includes("Survival") ||
          option.text.includes("Insight") ||
          option.text.includes("Medicine")
        ) {
          abilityModifier = calculateAbilityModifier(stats.Wisdom);
        } else if (option.text.includes("Constitution")) {
          abilityModifier = calculateAbilityModifier(stats.Constitution);
        }
      }
      setCurrentOption(option);
      setCurrentModifier(abilityModifier);
      setShowDiceRoller(true);
      return;
    }
    // For non-dice-roll options:
    const stats = campaignData?.characterModel?.stats;
    let modifier = null;
    let diceRoll = null;
    let totalRoll = null;
    let xp = null;
    if (
      stats &&
      (option.text.includes("Charisma") ||
        option.text.includes("Persuasion") ||
        option.text.includes("Intimidation") ||
        option.text.includes("Deception") ||
        option.text.includes("Performance"))
    ) {
      modifier = calculateAbilityModifier(stats.Charisma);
      diceRoll = rollDice(1, 20);
      totalRoll = diceRoll + modifier;
    } else if (
      stats &&
      (option.text.includes("Dexterity") ||
        option.text.includes("Stealth") ||
        option.text.includes("Acrobatics") ||
        option.text.includes("Sleight of Hand"))
    ) {
      modifier = calculateAbilityModifier(stats.Dexterity);
      diceRoll = rollDice(1, 20);
      totalRoll = diceRoll + modifier;
    } else if (
      stats &&
      (option.text.includes("Strength") ||
        option.text.includes("Athletics") ||
        option.text.includes("Swim") ||
        option.text.includes("Climb") ||
        option.text.includes("Jump") ||
        option.text.includes("Grapple"))
    ) {
      modifier = calculateAbilityModifier(stats.Strength);
      diceRoll = rollDice(1, 20);
      totalRoll = diceRoll + modifier;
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
      diceRoll = rollDice(1, 20);
      totalRoll = diceRoll + modifier;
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
      diceRoll = rollDice(1, 20);
      totalRoll = diceRoll + modifier;
    } else if (stats && option.text.includes("Constitution")) {
      modifier = calculateAbilityModifier(stats.Constitution);
      diceRoll = rollDice(1, 20);
      totalRoll = diceRoll + modifier;
    }

    if (option.text.includes("XP")) {
      // For non-dice-roll options, we only log XP reward here without updating localXp.
      const match = option.text.match(/(\d+)\s*XP/);
      xp = match ? Number(match[1]) : 0;
      console.log("Non-dice-roll branch - XP reward:", xp);
      const difficultyMatch = option.text.match(/DC\s*(\d+)/);
      const difficulty = difficultyMatch ? Number(difficultyMatch[1]) : 0;
      console.log("Non-dice-roll branch - Difficulty:", difficulty);
      if (totalRoll != null && totalRoll >= difficulty) {
        console.log("Non-dice-roll branch - Success, earned", xp, "XP");
      } else {
        xp = xp / 2;
        console.log("Non-dice-roll branch - Failure, earned", xp, "XP");
      }
      // Do not update localXp in non-dice-roll branch.
    }
    const newPrompt = `Context: ${gameContext}\nSelected Option: ${option.text}\nDice Roll: ${totalRoll}\nWhat happens next?`;
    const userDecisionMessage: ChatMessage = {
      id: nextId.current++,
      sender: "user",
      text: `I choose: ${option.text}\n(Dice Roll: ${diceRoll})\n${
        modifier ? `Modifier: ${modifier}` : ""
      }\nfinal roll point: ${totalRoll}\nEarned ${xp ? xp : 0} XP`,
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
      setShowStatsUpgradePopup(true);
    }
  }, [localXp, lastPopupLevel]);

  // Use localXp for level calculation in stat upgrades.
  const handleStatUpgrade = (statName: keyof typeof statsQuery.data) => {
    if (!statsQuery.data) return;
    const currentValue = statsQuery.data[statName] as number;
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
        setShowStatsUpgradePopup(false);
        setLastPopupLevel(newLevel); // update lastPopupLevel so the popup only shows once per level-up
      })
      .catch((error) => {
        console.error("Error updating stat:", error);
      });
  };

  // Static campaign stats for non-updating values.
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

  // Add this useEffect after the statsQuery declaration
  useEffect(() => {
    if (statsQuery.data) {
      // Initialize localXP from server stats
      setLocalXp(statsQuery.data.xp);
      // Also initialize lastPopupLevel based on current XP
      setLastPopupLevel(Math.floor(statsQuery.data.xp / 100) + 1);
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
        <div className="w-1/5 min-w-[180px] px-4 py-6 text-white">
          <div className="mb-4">
            <span className="block font-semibold text-sm uppercase opacity-75">
              Player Level
            </span>
            <span className="text-green-400">
              {Math.floor(localXp / 100) + 1}
            </span>
          </div>

          <div className="mb-4">
            <span className="block font-semibold text-sm uppercase opacity-75">
              XP
            </span>
            <span className="text-blue-400">{localXp}</span>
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
                <div className="bg-[#f4e4bc] p-6 rounded-lg shadow-lg text-center">
                  <h3 className="text-2xl font-[cursive] text-red-700 mb-4">
                    Level Up!
                  </h3>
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
                        onClick={() =>
                          handleStatUpgrade(
                            stat as keyof typeof statsQuery.data
                          )
                        }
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
        <div className="w-1/5 min-w-[180px] px-4 py-6 text-white">
          {[
            "Charisma",
            "Constitution",
            "Dexterity",
            "Intelligence",
            "Wisdom",
            "Strength",
          ].map((stat) => (
            <div key={stat} className="mb-4">
              <span className="block font-semibold text-sm uppercase opacity-75">
                {stat}
              </span>
              <span className="text-yellow-400">
                {
                  campaignData.characterModel?.stats?.[
                    stat as keyof typeof campaignData.characterModel.stats
                  ]
                }
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
