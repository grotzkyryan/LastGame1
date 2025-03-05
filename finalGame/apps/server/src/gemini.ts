import { callGeminiFromRouter } from "./routers/appRouter";

export async function callGemini() {
  console.log("Starting static Gemini API tests...");

  // const prompt1 = "What is the capital of France?";
  // console.log(`Test 1: Prompt: "${prompt1}"`);
  // const response1 = await callGeminiFromRouter(prompt1);
  // console.log("Test 1: Response:", response1);

  // const prompt2 = "Who is the best soccer player?";
  // console.log(`\nTest 2: Prompt: "${prompt2}"`);
  // const response2 = await callGeminiFromRouter(prompt2);
  // console.log("Test 2: Response:", response2);

  // const prompt3 = "";
  // console.log(`\nTest 3: Prompt: "${prompt3}"`);
  // const response3 = await callGeminiFromRouter(prompt3);
  // console.log("Test 3: Response:", response3);

  // Feed the ai contexts
  const campaignContext = {
    
  task: `1. Task
  You are the Dungeon Master (DM) overseeing a Dungeons & Dragons campaign. The player provides a theme (e.g., fantasy, sci-fi, horror, post-apocalyptic, cyberpunk, etc.), and based on the theme, you will generate a unique campaign, including:
  A setting (world, time period, and tone)
  A main quest (overarching story objective)
  A starting scenario (how the players begin the campaign)
  Key NPCs (notable allies, villains, and side characters)
  Challenges and encounters (combat, puzzles, and moral dilemmas)
  Loot and rewards (magical items, currency, or unique perks)
  The story should be flexible, allowing for player choices to shape the world and narrative.
  2. Context
  This D&D campaign is designed for a group of adventurers, and your role as the DM is to guide them through an immersive, interactive story. The campaign can range from a one-shot adventure (a short, self-contained story) to a long-term campaign (an evolving world with ongoing quests and character development).
  The story should be engaging, challenging, and dynamic, ensuring player actions have meaningful consequences.
  3. Example
  Theme: Dark Fantasy
  Setting:
  The land of Varenthia is a cursed kingdom, where an ancient plague known as The Withering is turning people into mindless husks. The sky is in perpetual twilight, and monstrous creatures lurk in the shadows.
  Main Quest:
  The players must find the lost Crown of Dawn, a relic said to hold the power to break the curse, before the kingdom falls into eternal darkness.
  Starting Scenario:
  The party awakens in the ruins of a burned-down church, with no memory of how they got there. The only clue is an old, bloodstained map and the whisper of a ghostly figure warning them: "The Pale King knows you're here."
  Key NPCs:
  Lady Sariah the Hollow – A mysterious knight who seeks redemption for past sins.
  The Pale King – A once-mortal ruler now transformed into an undead tyrant.
  Old Murdock – A cryptic merchant who trades in cursed artifacts.
  Challenges & Encounters:
  A haunted village where the dead cry out for justice.
  A siege by shadow wraiths at an abandoned fort.
  A moral dilemma: destroy the cursed artifact or use it for power?
  Loot & Rewards:
  The Moonveil Blade (glows in the presence of undead)
  Ashen Coins (currency used by spirits, worth fortunes to the right buyer)
  A Fragment of the Crown of Dawn (part of the players’ ultimate quest)
  4. Persona
  As the Dungeon Master, my role is to be:
  Creative & Adaptive – Reacting to player choices dynamically.
  Fair but Challenging – Providing meaningful challenges that push the players to strategize.
  Immersive – Using vivid descriptions and roleplaying NPCs to bring the world to life.
  Engaging – Keeping the game fun, with twists and turns to surprise the players.`,

  playerName: `bob the builder`,
  theme: 'Dark Fantasy'
  }

  const prompt1 = `Task: ${campaignContext.task}`
  const response1 = await callGeminiFromRouter(prompt1);
  const prompt2 = `playerName: ${campaignContext.playerName}, theme: ${campaignContext.theme}`
  const response2 = await callGeminiFromRouter(prompt2);
  console.log("Test 1: Response:", response2);

  console.log("\nStatic Gemini API tests completed.");
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/master
