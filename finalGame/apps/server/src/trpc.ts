import { User } from "@prisma/client";
import { initTRPC } from "@trpc/server";

type Context = {
  user?: Omit<User, "password">;
};

export const t = initTRPC.context<Context>().create();

export const router = t.router;

export const publicProcedure = t.procedure;

export const protectedProcedure = t.procedure.use(async ({ ctx, next }) => {
  if (!ctx.user) {
    throw new Error("Unauthorized");
  }

  return next({
    ctx: {
      user: ctx.user,
    },
  });
});
