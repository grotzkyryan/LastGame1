import { t } from "../trpc"
import { z } from "zod";

export const appRouter = t.router({
  sayHi: t.procedure.query(() => {
    return "Hi"
  }),
})

export type AppRouter = typeof appRouter;
