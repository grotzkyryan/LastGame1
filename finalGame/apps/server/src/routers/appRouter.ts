// Import required dependencies
import { t } from "../trpc"          // tRPC instance for type-safe API routes
import { z } from "zod";            // Zod for runtime type validation
import axios from "axios";          // HTTP client for making API requests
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
        
        // Return the generated text
        return generatedText;
      } catch (error: unknown) {
        // Log error to stderr
        process.stderr.write(`AI Request Failed: ${error}\n`);
        
        // Handle errors with a generic message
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
})

<<<<<<< Updated upstream
=======
export type AppRouter = typeof appRouter;
// Import required dependencies
import { t } from "../trpc"          // tRPC instance for type-safe API routes
import { z } from "zod";            // Zod for runtime type validation
import axios from "axios";          // HTTP client for making API requests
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
        
        // Return the generated text
        return generatedText;
      } catch (error: unknown) {
        // Log error to stderr
        process.stderr.write(`AI Request Failed: ${error}\n`);
        
        // Handle errors with a generic message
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
})

>>>>>>> Stashed changes
export type AppRouter = typeof appRouter;