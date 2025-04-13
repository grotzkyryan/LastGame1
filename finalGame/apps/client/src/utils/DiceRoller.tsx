"use client"

import type React from "react"
import { useState, useEffect } from "react"

export interface DiceRollResult {
  value: number
  success: boolean
  critical: boolean
  modifier?: number
}

// Types of actions that might require dice rolls
export type ActionType = "attack" | "skill" | "save" | "ability" | "generic"

// Context for determining roll difficulty
export interface RollContext {
  actionType: ActionType
  difficulty?: number
  advantage?: boolean
  disadvantage?: boolean
  modifier?: number
}

//Roll a d20 die and determine success based on context
export function rollD20(context: RollContext = { actionType: "generic" }): DiceRollResult {
  let roll1 = Math.floor(Math.random() * 20) + 1

  // Handle advantage/disadvantage
  if (context.advantage || context.disadvantage) {
    const roll2 = Math.floor(Math.random() * 20) + 1
    if (context.advantage) {
      roll1 = Math.max(roll1, roll2)
    } else {
      roll1 = Math.min(roll1, roll2)
    }
  }

  // Apply modifier if any
  const totalRoll = roll1 + (context.modifier || 0)

  // Determine if it's a success
  const difficulty = context.difficulty || 10 // Default in DND is 10
  const success = totalRoll >= difficulty

  // Critical hit on natural 20, critical fail on natural 1
  const critical = roll1 === 20 || roll1 === 1

  return {
    value: roll1,
    success,
    critical,
    modifier: context.modifier || 0
  }
}

// Update the DiceRollDisplay component to include a delay before completing
export const DiceRollDisplay: React.FC<{
  result?: DiceRollResult
  onRollComplete?: (result: DiceRollResult) => void
  autoRoll?: boolean
  context?: RollContext
  abilityModifier?: number // Add ability modifier prop
}> = ({ result, onRollComplete, autoRoll = false, context = { actionType: "generic" }, abilityModifier = 0 }) => {
  const [currentResult, setCurrentResult] = useState<DiceRollResult | undefined>(result)
  const [rolling, setRolling] = useState(false)
  const [displayValue, setDisplayValue] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false) // New state to control result visibility

  // Auto-roll effect
  useEffect(() => {
    if (autoRoll && !currentResult) {
      handleRoll()
    }
  }, [autoRoll, currentResult])

  // Animation effect
  useEffect(() => {
    if (rolling) {
      let iterations = 0
      const maxIterations = 20
      const interval = setInterval(() => {
        setDisplayValue(Math.floor(Math.random() * 20) + 1)
        iterations++

        if (iterations >= maxIterations) {
          clearInterval(interval)
          setRolling(false)

          // Set the final result
          const finalResult = rollD20({
            ...context,
            modifier: (context.modifier || 0) + abilityModifier,
          });
          
          setCurrentResult(finalResult)
          setDisplayValue(finalResult.value)
          setShowResult(true) // Show the result

          // Add a delay before calling onRollComplete
          setTimeout(() => {
            if (onRollComplete) {
              onRollComplete(finalResult)
            }
          }, 3000) // 3 second delay
        }
      }, 50)

      return () => clearInterval(interval)
    }
  }, [rolling, context, onRollComplete])

  const handleRoll = () => {
    setRolling(true)
    setCurrentResult(undefined)
    setShowResult(false) // Hide any previous result
  }

  // Determine the color based on the roll result
  const getResultColor = () => {
    if (!currentResult) return "text-white"
    if (currentResult.value === 20) return "text-green-500"
    if (currentResult.value === 1) return "text-red-500"
    if (currentResult.success) return "text-yellow-300"
    return "text-white"
  }

  // Calculate total with modifier
  const totalValue = currentResult ? currentResult.value + abilityModifier : null

  return (
    <div className="flex flex-col items-center">
      <div
        className={`w-16 h-16 flex items-center justify-center rounded-lg border-2 border-yellow-300 bg-black ${rolling ? "animate-pulse" : ""}`}
      >
        <span className={`text-2xl font-bold ${getResultColor()}`}>{displayValue !== null ? displayValue : "D20"}</span>
      </div>

      {abilityModifier !== 0 && showResult && (
        <div className="mt-1 text-center">
          <span className="text-yellow-300">
            {displayValue} + {abilityModifier} = {totalValue}
          </span>
        </div>
      )}

      <button
        onClick={handleRoll}
        disabled={rolling}
        className="mt-2 px-4 py-1 bg-yellow-500 text-black rounded hover:bg-yellow-400 disabled:opacity-50"
      >
        {rolling ? "Rolling..." : "Roll D20"}
      </button>

      {currentResult && showResult && (
        <div className="mt-2 text-center">
          {currentResult.critical && currentResult.value === 20 && (
            <span className="text-green-500 font-bold">Critical Success!</span>
          )}
          {currentResult.critical && currentResult.value === 1 && (
            <span className="text-red-500 font-bold">Critical Failure!</span>
          )}
          {!currentResult.critical && (
            <span className={currentResult.success ? "text-yellow-300" : "text-white"}>
              {currentResult.success ? "Success!" : "Failure"}
            </span>
          )}
        </div>
      )}
    </div>
  )
}

// Determine if a dice roll is needed based on the game action
export function isDiceRollNeeded(action: string): boolean {
  // List of keywords that typically require dice rolls
  const rollKeywords = [
    "attack",
    "hit",
    "strike",
    "swing",
    "shoot",
    "check",
    "test",
    "try",
    "attempt",
    "save",
    "dodge",
    "avoid",
    "resist",
    "persuade",
    "intimidate",
    "deceive",
    "convince",
    "search",
    "investigate",
    "examine",
    "detect",
    "climb",
    "jump",
    "swim",
    "sneak",
    "hide",
    "Charisma",
    "Dexterity",
    "Strength",
    "Intelligence",
    "Wisdom",
    "Athletics",
    "Stealth",
    "Acrobatics",
    "Sleight of Hand",
    "Intimidation",
    "Deception",
    "Performance",
    "Climb",
    "Jump",
    "Swim",
    "Sneak",
    "Hide",
    "Grapple",
    "History",
    "Geography",
    "Arcana",
    "Investigation",
    "Nature",
    "Religion",
    "Animal Handling",
    "Perception",
    "Survival",
    "Insight",
    "Medicine",
    "Constitution"
  ]

  // Check if any of the keywords are in the action
  return rollKeywords.some((keyword) => action.toLowerCase().includes(keyword))
}

// Function to get appropriate context for a game action
export function getRollContext(action: string): RollContext {
  // Default context
  const context: RollContext = {
    actionType: "generic",
  }

  // Determine action type
  if (/attack|hit|strike|swing|shoot/.test(action.toLowerCase())) {
    context.actionType = "attack"
  } else if (/save|dodge|avoid|resist/.test(action.toLowerCase())) {
    context.actionType = "save"
  } else if (/check|test|try|attempt/.test(action.toLowerCase())) {
    context.actionType = "skill"
  }

  // Reasonable difficulty based on action type
  switch (context.actionType) {
    case "attack":
      context.difficulty = 12 // Default
      break
    case "save":
      context.difficulty = 15 // Harder to save
      break
    case "skill":
      context.difficulty = 10 // Average difficulty
      break
    case "ability":
      context.difficulty = 12 // Slightly above average
      break
    default:
      context.difficulty = 10 // Default
  }

  return context
}

