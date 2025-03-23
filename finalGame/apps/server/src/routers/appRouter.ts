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

import { protectedProcedure, publicProcedure, t } from "../trpc";
import { z } from "zod";
import { env, loadEnv } from "../env";
import { TRPCError } from "@trpc/server";
import prisma from "../lib/prisma";
import type { GoogleGenerativeAI } from "@google/generative-ai";

loadEnv();

let genAIInstance: GoogleGenerativeAI | null = null;
let geminiModel: ReturnType<GoogleGenerativeAI["getGenerativeModel"]> | null =
  null;

/*** Lazy-load the GoogleGenerativeAI library on-demand. This prevents loading heavy dependencies when they're not needed. */
async function loadGeminiClient() {
  if (!genAIInstance || !geminiModel) {
    const { GoogleGenerativeAI } = await import("@google/generative-ai");
    genAIInstance = new GoogleGenerativeAI(env.GEMINI_KEY);
    geminiModel = genAIInstance.getGenerativeModel({
      model: "gemini-2.0-flash",
    });
  }
}

/** 
 * Helper function to generate a dynamic prompt that combines the strict instructions 
 * with the current game context.
 */
function generateDynamicPrompt(currentContext: string): string {
  const strictInstructions = `
**RULES for Gemini AI as Dungeon Master (DM):**
1. **No breaking character** – You are always a Dungeon Master guiding the player.
2. **No discussing real-world topics** – Only focus on the game world.
3. **No generating explicit, violent, or offensive content**.
4. **Keep responses short and engaging** – 3 to 5 sentences max.
5. **Ask follow-up questions to continue the story**.

**Response Rules:**
- Stick to the story theme and setting.
- Avoid breaking immersion.
- If the player asks something outside the game, gently redirect them.
- Do NOT answer any real-world questions.

Please output ONLY a valid JSON object with exactly two keys: "context" and "options".  
Do not include any additional text.  
Example output (do not include the "Example output" text in your answer):

\`\`\`json
{
  "context": "Your narrative here...",
  "options": [
    { "id": "a", "text": "Option A text" },
    { "id": "b", "text": "Option B text" },
    { "id": "c", "text": "Option C text" },
    { "id": "d", "text": "Option D text" }
  ]
}
\`\`\`
  `;
  return strictInstructions + "\n\nContext: " + currentContext;
}


export const appRouter = t.router({
  // Route for generating dynamic responses using lazy-loaded Gemini AI.
  generateResponse: publicProcedure
    .input(z.object({ prompt: z.string() }))
    .mutation(async ({ input }) => {
      try {
        await loadGeminiClient();
        // Generate a dynamic prompt using the helper function.
        const dynamicPrompt = generateDynamicPrompt(input.prompt);
        // Once loaded, reuse geminiModel for subsequent requests.
        const result = await geminiModel!.generateContent(dynamicPrompt);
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

  // Campaign handlers
  makeCampaign: protectedProcedure
    .input(z.object({ character: z.string(), setting: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const user = ctx.user;
      if (!user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "User not authenticated",
        });
      }
      console.log("Authenticated user:", user);
      await prisma.campaign.create({
        data: {
          character: input.character,
          setting: input.setting,
          userId: user.id,
        },
      });
    }),
  getCampaigns: protectedProcedure.query(async ({ ctx }) => {
    const user = ctx.user;
    return await prisma.campaign.findMany({
      where: {
        userId: user.id,
      },
    });
  }),
});

/** 
 * Helper function if you want to call Gemini for another feature.
 * Also uses the lazy-load approach.
 */
export async function callGeminiFromRouter(
  prompt: string,
): Promise<string | null> {
  try {
    await loadGeminiClient(); // Ensure AI client is loaded.
    return await appRouter.createCaller({}).generateResponse({ prompt });
  } catch (error: any) {
    console.error("callGeminiFromRouter Error:", error);
    return null;
  }
}

export type AppRouter = typeof appRouter;
