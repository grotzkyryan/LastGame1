import { t } from "../trpc"
import { z } from "zod";

export const appRouter = t.router({
  sayHi: t.procedure.query(() => {
    return "Hi"
  }),
  mainMenu: t.procedure.query(() => {
    return ""
  }),

  mainGame: t.procedure.query(() => {
    return ""
  }),
  loadMainGame: t.procedure.query(() => {
    return ""
  }),

  gameSettings: t.procedure.query(() => {
    return ""
  }),
  gameHelp: t.procedure.query(() => {
    return ""
  }),

})

export type AppRouter = typeof appRouter;
