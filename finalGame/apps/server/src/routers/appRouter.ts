// Import required dependencies
import { t } from "../trpc"          // tRPC instance for type-safe API routes
import { z } from "zod";            // Zod for runtime type validation
import axios, { AxiosError } from "axios";          // HTTP client for making API requests
import { env, loadEnv } from "../env";       // Environment variables
import { TRPCError } from "@trpc/server"; // For throwing custom errors


loadEnv();
// Get API key from environment variables and construct the Gemini API endpoint
const GEMINI_KEY = env.GEMINI_KEY;
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_KEY}`;

// TypeScript interface defining the expected structure of Gemini API response
interface GeminiResponse {
  candidates: Array<{
    content: {
      parts: Array<{
        text: string;  // The generated text response
      }>;
    };
  }>;
}

// Define the tRPC router with its procedures
export const appRouter = t.router({
  // Procedure to generate AI responses using Gemini
  generateResponse: t.procedure
    // Validate input using Zod schema
    .input(z.object({prompt: z.string()}))
    // Define the query handler
    .query(async ({input}) => {
      try {
        // Make POST request to Gemini API with proper typing
        const response = await axios.post<GeminiResponse>(
          GEMINI_API_URL,
          {
            // Format request body according to Gemini API specifications
            contents: [{
              parts: [{
                text: input.prompt  // User's input prompt
              }]
            }]
          }
        );
        
        // Extract the generated text from the nested response structure
        const generatedText = response.data.candidates[0]?.content.parts[0]?.text;
        
        // Throw error if no text was generated
        if (!generatedText) {
          throw new Error("No response generated");
        }
        
        // Return the generated text in a structured format
        return { response: generatedText };
      } catch (error) {
        // Log error to stderr and throw a user-friendly error
        process.stderr.write(`AI Request Failed: ${error}\n`);
        
        // Check if it's an Axios error to safely access response data
        if (axios.isAxiosError(error)) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: error.response?.data?.error || "AI Request Failed",
          });
        }
        
        // Handle non-Axios errors
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "AI Request Failed",
        });
      }
    }),
  
  // Simple test procedure that returns "Hi"
  sayHi: t.procedure.query(() => {
    return "Hi"
  }),
  mainMenu: t.procedure.query(() => {
    return ""
  }),

  mainGame: t.procedure.query(() => {
    return ""
  }),
  loadMainGame: t.procedure.query(() => {
    return ""
  }),

  gameSettings: t.procedure.query(() => {
    return ""
  }),
  gameHelp: t.procedure.query(() => {
    return ""
  }),

})

export type AppRouter = typeof appRouter;
