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

  mainGame: t.procedure.query(() => {
    return ""
  }),
  loadMainGame: t.procedure.query(() => {
    return "Got here"
  }),

  gameSettings: t.procedure.query(() => {
    return "Got here"
  }),

  gameHelp: t.procedure.query(() => {
    return "Got here"
  })

})

export type AppRouter = typeof appRouter;
