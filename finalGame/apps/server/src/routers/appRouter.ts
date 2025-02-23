import { t } from "../trpc";
import { z } from "zod";
import prisma from "../../lib/prisma";

export const appRouter = t.router({
  sayHi: t.procedure.query(() => {
    return "Hi";
  }),
  getUsers: t.procedure.query(() => {
    return prisma.user.findMany();
  }),
});

export type AppRouter = typeof appRouter;
