// import { GoogleGenerativeAI } from "@google/generative-ai";
// import { strict as assert } from 'assert';
// import { env } from './env';

// export async function callGemini(){

//     const genAI = new GoogleGenerativeAI(env.GEMINI_KEY);

//     const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

//     const prompt = "Say hi to the team and introduce yourself as the dungeon master. Say this is brought to you by team 4for4";

//     const result = await model.generateContent(prompt);
//     console.log(result.response.text());

// }
import { callGeminiFromRouter } from "./routers/appRouter";

export async function callGemini() {
  console.log("Starting static Gemini API tests...");

  const prompt1 = "What is the capital of France?";
  console.log(`Test 1: Prompt: "${prompt1}"`);
  const response1 = await callGeminiFromRouter(prompt1);
  console.log("Test 1: Response:", response1);

  const prompt2 = "Explain quantum physics in simple terms.";
  console.log(`\nTest 2: Prompt: "${prompt2}"`);
  const response2 = await callGeminiFromRouter(prompt2);
  console.log("Test 2: Response:", response2);

  const prompt3 = "";
  console.log(`\nTest 3: Prompt: "${prompt3}"`);
  const response3 = await callGeminiFromRouter(prompt3);
  console.log("Test 3: Response:", response3);

  console.log("\nStatic Gemini API tests completed.");
}



