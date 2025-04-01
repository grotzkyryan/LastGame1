
// Ability modifier calculation
export function calculateAbilityModifier(score: number): number {
  return Math.floor(score / 2) - 5;
}

// dice roll handler
export function rollAbilityCheck(score: number, roll: number): number {
    const modifier = calculateAbilityModifier(score);
    return roll + modifier;
}


// dice roll
export function rollDice(numDice: number, sides: number): number {
    return Math.floor(Math.random() * sides) + 1;
}

// Test gameUtils functions
// Uncomment this section to test

// import { calculateAbilityModifier, rollAbilityCheck, rollDice } from "./gameUtils";

// // Test data
// const testStats = {
//   strength: 17,     // modifier should be +3
//   dexterity: 14,    // modifier should be +2
//   constitution: 12,  // modifier should be +1
//   intelligence: 10, // modifier should be +0
//   wisdom: 8,        // modifier should be -1
//   charisma: 6       // modifier should be -2
// };

// // Test ability modifiers
// console.log("=== Testing Ability Modifiers ===");
// Object.entries(testStats).forEach(([ability, score]) => {
//   console.log(`${ability}: score ${score}, modifier ${calculateAbilityModifier(score)}`);
// });

// // Test ability checks with fixed roll
// console.log("\n=== Testing Ability Checks (with roll of 15) ===");
// Object.entries(testStats).forEach(([ability, score]) => {
//   console.log(`${ability} check: ${rollAbilityCheck(score, 15)}`);
// });

// // Test dice rolls
// console.log("\n=== Testing Dice Rolls ===");
// console.log("Rolling d20:", rollDice(1, 20));
// console.log("Rolling 2d6:", rollDice(2, 6));

// // Test if user can beat the dice roll
// console.log("\n=== Testing Dice Roll Beat ===");
// console.log("The task difficulty is 15");
// console.log("User modifier for stat charisma is: " + calculateAbilityModifier(testStats.charisma));
// const roll = rollDice(1, 20);
// console.log("The user rolled " + roll);
// const rollModified = roll + calculateAbilityModifier(testStats.charisma);
// console.log("The user roll + modifier is " + rollModified);
// if (rollModified > 15) {
//   console.log("The user beats the task difficulty!");
// } else {
//   console.log("The user fails the task.");
// }