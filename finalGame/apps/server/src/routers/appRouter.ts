import { t } from "../trpc"
import { z } from "zod";

export const appRouter = t.router({
  sayHi: t.procedure.query(() => {
    return "Hi"
  }),
  mainMenu: t.procedure.query(() => {
    return {
      title: "Main Menu",
      items: [
        { label: "New Game", path: "/new_game" },
        { label: "Load Game", path: "/load_game" },
        { label: "Settings", path: "/settings" },
        { label: "Help", path: "/help" },
        { label: "Quit", path: "/quit" },
      ],
    };
  }),
})

export type AppRouter = typeof appRouter;
