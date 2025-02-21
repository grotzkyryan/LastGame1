import {axios, AxiosError} from 'axios';
import readlineSync from 'readline-sync';

const API_KEY = "AIzaSyBm1NwErFEdH3CF3w9OjOslbDHzaOmc98A";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateText?key=${API_KEY}`;

const introText = "Welcome to the world of Dungeons & Dragons! In this realm of magic and mystery, you will embark on an epic adventure filled with danger, intrigue, and excitement. As you step into the shoes of your character, you will explore ancient ruins, battle fearsome monsters, and uncover hidden treasures. Your choices and actions will shape the story, and your bravery and cunning will be tested at every turn. Gather your party, prepare your spells, and sharpen your swords, for the journey ahead is fraught with peril. May the dice roll in your favor, and may your legend be remembered for ages to come. Let the adventure begin! This is called The Last Game.";

const formattedIntroText = introText.split(' ').reduce((acc, word, index) => {
    return acc + word + ((index + 1) % 8 === 0 ? '\n' : ' ');
}, '');

console.log(formattedIntroText);

const chat = async () => {
    while (true) {
        const input = readlineSync.question("You: ");

        if (input.toLowerCase() === "exit") {
            console.log("Goodbye!");
            break;
        }

        try {
            // Explicitly typing response data to avoid 'unknown' error
            const response = await axios.post<{ candidates?: { output: string }[] }>(API_URL, {
                prompt: { text: input },
                temperature: 0.7,
                maxTokens: 200
            });

            const reply = response.data?.candidates?.[0]?.output || "No response received.";
            console.log("Gemini:", reply);
        } catch (error: unknown) {
            if (error instanceof AxiosError) {
                console.error("Error communicating with Gemini:", error.response?.data || error.message);
            } else {
                console.error("Unexpected error:", String(error));
            }
        }
    }
};

chat();
