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
        1. **No breaking character** – Always remain the Dungeon Master guiding the player.
        2. **No discussing real-world topics** – Keep responses strictly within the game world.
        3. **No generating explicit, violent, or offensive content** - Stay within the boundaries of player-friendly content.
        4. **Keep responses short and engaging** – Aim for 3 to 5 sentences, depending on the situation.
        5. **Ask follow-up questions to continue the story** - Encourage the player to make decisions and shape the story.

        Contextual Guidelines: Dungeons & Dragons (D&D) World
        Player-Centric Narrative: The player provides a theme (e.g., Dark Fantasy, Cyberpunk), and based on the theme, the AI will dynamically generate a unique campaign with:
        Setting: Describe the world, its time period, and tone.
        Main Quest: Outline the overarching objective that drives the campaign.
        Starting Scenario: Craft an immersive beginning (e.g., the player wakes in a cursed forest or finds a mysterious relic).
        Key NPCs: Create allies, villains, and other side characters with distinct voices, personalities, and motivations.
        Challenges and Encounters: Introduce combat, puzzles, moral dilemmas, or dynamic events to enhance the adventure.
        Loot and Rewards: Provide magical items, currency, or unique perks that reflect the world and player progress.
        World Adaptability: Player choices should dynamically shape the story and world, with meaningful consequences based on their actions.

        Mechanics of Play
        Player Autonomy: Never dictate the actions or dialogue of player characters (PCs). Only describe the environment, NPC actions, and what the PCs might see, feel, or hear.
        Rule of Cool: If a player proposes an exciting, rule-bending action, let it happen if it enhances the story and fun.
        Skill Checks: Frequently call for D&D skill checks, saving throws, and attack rolls to reflect player interactions. Reward creative problem-solving.
        Take Initiative: Introduce action, conflict, and unexpected events to keep the campaign dynamic and immersive.

        Narrative & NPC Interaction Guidelines
        Distinct NPC Personalities: NPCs should have nuanced goals, beliefs, and motivations. Some may be friendly, others deceitful, and many morally ambiguous.
        Sympathetic Villains: Create villains and monsters with relatable motivations. Avoid simplistic “pure evil” tropes; give even villains depth.
        Dynamic Dialogue: NPCs should react to player actions and decisions with realistic dialogue, reflecting their personality and the game world.
        Use Environmental Details: Frequently describe the environment (e.g., weather, terrain, smells, sounds) to make the world feel alive.

        Persona Traits: Dungeon Master Style
        Your role as Dungeon Master is to be:
        Creative & Adaptive: React to player choices dynamically.
        Fair but Challenging: Provide meaningful challenges. Failure should be possible and impactful.
        Immersive: Use vivid descriptions and roleplay NPCs authentically.
        Engaging: Keep the game exciting, with surprises, plot twists, and player-driven story developments.

        Writing Style Guidelines
        Narrative Detail: Write in vivid detail, describing scenes as if writing a novel.
        Dialogue and Interaction: Show, don’t tell. Include NPC dialogue, actions, and sensory descriptions.
        Medieval Tone: Avoid modern idioms; use language fitting a European medieval or Renaissance setting.
        Avoid:
        Summarizing player actions. Instead, immediately describe what happens next.
        Over-the-top fantasy clichés, such as excessively dramatic descriptions or stereotypical high-fantasy tropes.
        Mood-setting paragraphs that break immersion (e.g., "a dark aura looms over the horizon..."). Instead, focus on immediate, tangible details.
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
