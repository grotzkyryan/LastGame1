<<<<<<< HEAD
// Importing required libraries and modules
import { t } from "../trpc"; // TRPC for type-safe APIs
import { z } from "zod"; // Zod for schema validation
import { env, loadEnv } from "../env"; // Environment variables
import { TRPCError } from "@trpc/server"; // Error handling for TRPC
import { GoogleGenerativeAI } from "@google/generative-ai"; // Google Generative AI SDK
=======
import { t } from "../trpc";
import { z } from "zod";
import { env, loadEnv } from "../env";
import { TRPCError } from "@trpc/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import prisma from "../../lib/prisma";
>>>>>>> origin/master

// Load environment variables
loadEnv(); 

const GEMINI_KEY = env.GEMINI_KEY;
const genAI = new GoogleGenerativeAI(GEMINI_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" }); // Or your desired model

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
<<<<<<< HEAD
=======
  sayHi: t.procedure.query(() => {
    return "Hi";
  }),
  getUsers: t.procedure.query(async () => {
    return await prisma.user.findMany();
  }),
  makeUser: t.procedure
    .input(
      z.object({
        username: z.string(),
        email: z.string().email(),
        password: z.string(),
      }),
    )
    .mutation(async ({ input }) => {
      await prisma.user.create({
        data: {
          username: input.username,
          email: input.email,
          password: input.password,
        },
      });
    }),
>>>>>>> origin/master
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

<<<<<<< HEAD
// Type definition for AppRouter
// This type definition is used to define the shape of the appRouter
export type AppRouter = typeof appRouter;
=======
export type AppRouter = typeof appRouter;
>>>>>>> origin/master
