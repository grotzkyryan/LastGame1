import { publicProcedure, t } from "../trpc";
import { z } from "zod";
import { env, loadEnv } from "../env";
import { TRPCError } from "@trpc/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import prisma from "../lib/prisma";

loadEnv();

const GEMINI_KEY = env.GEMINI_KEY;
const genAI = new GoogleGenerativeAI(GEMINI_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" }); // Or your desired model

// Get API key from environment variables and construct the Gemini API endpoint

// TypeScript interface defining the expected structure of Gemini API response
interface GeminiResponse {
  candidates: Array<{
    content: {
      parts: Array<{
        text: string; // The generated text response
      }>;
    };
  }>;
}

// Define the tRPC router with its procedures
export const appRouter = t.router({
  generateResponse: publicProcedure
    .input(z.object({ prompt: z.string() }))
    .mutation(async ({ input }) => {
      try {
        const result = await model.generateContent(input.prompt);
        const response = result.response;
        const text = response.text();
        return text;
      } catch (error: any) {
        console.error("Gemini API Error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "AI Request Failed",
        });
      }
    }),
  sayHi: publicProcedure.query(() => {
    return "Hi";
  }),
  gameSettings: publicProcedure.query(() => {
    return "";
  }),
  gameHelp: publicProcedure.query(() => {
    return "";
  }),
  loadMainGame: publicProcedure.query(() => {
    return "";
  }),

  getUsers: publicProcedure.query(async () => {
    return await prisma.user.findMany();
  }),
  getCurrentUser: publicProcedure.query(({ ctx }) => {
    return ctx.user;
  }),
  makeUser: publicProcedure
    .input(
      z.object({
        username: z.string(),
        email: z.string().email(),
        password: z.string(),
      })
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
});

export async function callGeminiFromRouter(
  prompt: string
): Promise<string | null> {
  try {
    const result = await appRouter
      .createCaller({})
      .generateResponse({ prompt });
    return result;
  } catch (error: any) {
    console.error("callGeminiFromRouter Error:", error);
    return null;
  }
}

export type AppRouter = typeof appRouter;
