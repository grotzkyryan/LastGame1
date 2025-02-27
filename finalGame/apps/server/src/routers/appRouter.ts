import { t } from "../trpc";
import { z } from "zod";
import prisma from "../../lib/prisma";

export const appRouter = t.router({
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
});

export type AppRouter = typeof appRouter;
