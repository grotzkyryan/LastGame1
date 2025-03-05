// Importing required libraries and modules
import { t } from "../trpc"; // TRPC for type-safe APIs
import { z } from "zod"; // Zod for schema validation
import { env, loadEnv } from "../env"; // Environment variables
import { TRPCError } from "@trpc/server"; // Error handling for TRPC
import { GoogleGenerativeAI } from "@google/generative-ai"; // Google Generative AI SDK

// Load environment variables
loadEnv(); 

// Initialize the Google Generative AI model with the GEMINI_KEY
// Fetch GEMINI_KEY from environment variables
const GEMINI_KEY = env.GEMINI_KEY; 
// Create an instance of GoogleGenerativeAI
const genAI = new GoogleGenerativeAI(GEMINI_KEY); 
// Specify the model to use
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" }); 





// Define the appRouter with procedures
// This router will handle incoming requests and return responses
export const appRouter = t.router({
  // Procedure to generate a response based on a prompt
  generateResponse: t.procedure
    .input(z.object({ prompt: z.string() })) // Validate input schema
    .mutation(async ({ input }) => {
      try {
        // Generate content from the model
        const result = await model.generateContent(input.prompt); 
        // Extract response from the result
        const response = result.response;
        // Extract text from the response
        const text = response.text(); 
        // Return the generated text
        return text; 
      } catch (error: any) {
        // Log error details
        console.error("Gemini API Error:", error); 
        // Throw an internal server error
        throw new TRPCError({ 
          code: "INTERNAL_SERVER_ERROR",
          message: "AI Request Failed",
        });
      }
    }),
});

// Function to call the Gemini model from the router, used mainly for testing
// This function calls the generateResponse procedure and returns the result
export async function callGeminiFromRouter(prompt: string): Promise<string | null> {
  try {
    // Call generateResponse procedure
    const result = await appRouter.createCaller({}).generateResponse({ prompt }); 
    // Return the result
    return result; 
  } catch (error: any) {
    // Log error details
    console.error("callGeminiFromRouter Error:", error); 
    // Return null on error
    return null; 
  }
}

// Type definition for AppRouter
// This type definition is used to define the shape of the appRouter
export type AppRouter = typeof appRouter;