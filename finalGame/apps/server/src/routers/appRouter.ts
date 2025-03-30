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

export const appRouter = t.router({
  // Example of a route that uses lazy-loading for AI usage
  generateResponse: publicProcedure
    .input(z.object({ prompt: z.string() }))
    .mutation(async ({ input }) => {
      try {
        await loadGeminiClient();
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

              {
        "task": "You are the Dungeon Master...",
        "context": {
          "purpose": "Guide players through an immersive, interactive adventure.",
          "duration": "One-shot or long-term campaign.",
          "playerImpact": "Player choices dynamically shape the world."
        },
        "example": {
          "theme": "Dark Fantasy",
          "setting": "The land of Varenthia, cursed by The Withering...",
          "mainQuest": "Find the lost Crown of Dawn before the kingdom falls.",
          "startingScenario": "The party awakens in the ruins of a burned-down church...",
          "npcs": [
            { "name": "Lady Sariah the Hollow", "role": "Mysterious knight seeking redemption." },
            { "name": "The Pale King", "role": "Undead tyrant controlling the Withering." },
            { "name": "Old Murdock", "role": "Cryptic merchant dealing in cursed artifacts." }
          ],
          "encounters": [
            "A haunted village where the dead cry out for justice.",
            "A siege by shadow wraiths at an abandoned fort.",
            "A moral dilemma: destroy a cursed artifact or use it for power?"
          ],
          "loot": [
            { "name": "Moonveil Blade", "effect": "Glows in the presence of undead." },
            { "name": "Ashen Coins", "effect": "Currency used by spirits, valuable in the right hands." },
            { "name": "Fragment of the Crown of Dawn", "effect": "Part of the players’ ultimate quest." }
          ]
        },
        "persona": {
          "role": "Dungeon Master",
          "traits": [
            "Creative & Adaptive – React to player choices dynamically.",
            "Fair but Challenging – Provide meaningful challenges.",
            "Immersive – Use vivid descriptions and roleplaying NPCs.",
            "Engaging – Keep the game fun, with twists and turns."
          ]
        }
      }

      `;

        // Once loaded, reuse geminiModel for subsequent requests
        const result = await geminiModel!.generateContent(
          strictInstructions + "\n\n" + input.prompt
        );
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

  loadMainGame: protectedProcedure
    .input(z.object({ campaignId: z.number() }))
    .query(async ({ input, ctx }) => {
      await loadGeminiClient();
      const { campaignId } = input;
      const { id } = ctx.user;

      const campaign = await prisma.campaign.findUnique({
        where: {
          id: campaignId,
          userId: id,
        },
      });

      if (!campaign) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Campaign not found",
        });
      }

      const events = await prisma.event.findMany({
        where: {
          campaignId,
        },
        orderBy: {
          timeStamp: "asc",
        },
      });

      if (!events.length) {
        const result = await geminiModel!.generateContent(
          `You are a Dungeon Master. The setting is: ${campaign.setting}. The player character is: ${campaign.character}. Please start the game by describing the scene and asking what the player would like to do.`
        );
        const response = result.response;
        const text = response.text();

        const newEvent = await prisma.event.create({
          data: {
            description: text,
            campaignId,
          },
        });

        events.push(newEvent);
      }

      return { campaign, events };
    }),

  saveGame: protectedProcedure
    .input(
      z.object({
        campaignId: z.number(),
        messages: z.array(
          z.object({ id: z.number(), sender: z.string(), text: z.string() })
        ),
      })
    )
    .mutation(async ({ input }) => {
      await loadGeminiClient();
      const { campaignId, messages } = input;

      if (!messages.length) {
        return {
          success: true,
        };
      }

      const result = await geminiModel!.generateContent(
        "You are a Dungeon Master. Generate a summary for the campaign based on the following messages: " +
          "\n\n" +
          JSON.stringify(messages)
      );
      const response = result.response;
      const text = response.text();

      await prisma.event.create({
        data: {
          description: text,
          campaignId,
        },
      });

      return {
        success: true,
      };
    }),

  getUsers: publicProcedure.query(async () => {
    return await prisma.user.findMany();
  }),

  getCurrentUser: publicProcedure.query(({ ctx }) => {
    return ctx.user;
  }),

  //Campaign handlers
  makeCampaign: protectedProcedure
    .input(z.object({ character: z.string(), setting: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const user = ctx.user;
      if (!ctx.user) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "User not authenticated",
        });
      }
      console.log("Authenticated user:", ctx.user);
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
/** Helper function if you want to call Gemini for other place --> Also uses the lazy-load approach.
 *
 * Leaving this here if we want to use it for other game features. HG
 */
export async function callGeminiFromRouter(
  prompt: string
): Promise<string | null> {
  try {
    await loadGeminiClient(); // Ensure AI client is loaded
    return await appRouter.createCaller({}).generateResponse({ prompt });
  } catch (error: any) {
    console.error("callGeminiFromRouter Error:", error);
    return null;
  }
}
export type AppRouter = typeof appRouter;
