/**
 * - Added a lazy-loading function `loadGeminiClient()` to dynamically import
 * 
 *   the `@google/generative-ai` library on demand.
 * 
 * - This defers loading the AI client until the first actual use in `generateResponse` (or `callGeminiFromRouter`).
 * 
 * - Retained existing logic and procedures without altering overall application flow.
 * 
 * - This approach helps reduce initial memory usage if AI calls are not frequent.
 */

import { publicProcedure, t } from "../trpc";
import { z } from "zod";
import { env, loadEnv } from "../env";
import { TRPCError } from "@trpc/server";
import prisma from "../lib/prisma";
import type { GoogleGenerativeAI } from "@google/generative-ai";

loadEnv(); 

let genAIInstance: GoogleGenerativeAI | null = null;
let geminiModel: ReturnType<GoogleGenerativeAI["getGenerativeModel"]> | null = null;

/*** Lazy-load the GoogleGenerativeAI library on-demand. This prevents loading heavy dependencies when they're not needed. */
async function loadGeminiClient() {
  if (!genAIInstance || !geminiModel) {
    const { GoogleGenerativeAI } = await import("@google/generative-ai");
    genAIInstance = new GoogleGenerativeAI(env.GEMINI_KEY);
    geminiModel = genAIInstance.getGenerativeModel({ model: "gemini-2.0-flash" });
  }
}

export const appRouter = t.router({
  // Example of a route that uses lazy-loading for AI usage
  generateResponse: publicProcedure
    .input(z.object({ prompt: z.string() }))
    .mutation(async ({ input }) => {
      try {
        await loadGeminiClient();
        // Once loaded, reuse geminiModel for subsequent requests
        const result = await geminiModel!.generateContent(input.prompt);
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
/** Helper function if you want to call Gemini for other place --> Also uses the lazy-load approach.
 * 
 * Leaving this here if we want to use it for other game features. HG
 */
export async function callGeminiFromRouter(prompt: string): Promise<string | null> {
  try {
    await loadGeminiClient(); // Ensure AI client is loaded
    return await appRouter.createCaller({}).generateResponse({ prompt });
  } catch (error: any) {
    console.error("callGeminiFromRouter Error:", error);
    return null;
  }
}
export type AppRouter = typeof appRouter;
