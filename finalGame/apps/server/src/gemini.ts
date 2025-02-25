import { GoogleGenerativeAI } from "@google/generative-ai";
import { strict as assert } from 'assert';
import { env } from './env';

export async function callGemini(){

    const genAI = new GoogleGenerativeAI(env.GEMINI_KEY);

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = "Say hi to the team and introduce yourself as the dungeon master. Say this is brought to you by team 4for4";

    const result = await model.generateContent(prompt);
    console.log(result.response.text());

}