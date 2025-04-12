import "dotenv/config";
import express from "express";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { appRouter } from "./routers/appRouter";
import { loadEnv } from "./env";
import session from "express-session";
import { addAuth } from "./auth";
import { PrismaClient, User } from "@prisma/client";
import { PrismaSessionStore } from "@quixo3/prisma-session-store";

loadEnv(); // Executed synchronously before the rest of your app loads

const app = express();
const port = 3000;

app.use(
  session({
    cookie: {
      maxAge: 7 * 24 * 60 * 60 * 1000,
    },
    secret: process.env.SESSION_SECRET!,
    resave: true,
    saveUninitialized: true,
    store: new PrismaSessionStore(new PrismaClient(), {
      checkPeriod: 2 * 60 * 1000,
      dbRecordIdIsSessionId: true,
      dbRecordIdFunction: undefined,
    }),
  })
);

app.use(express.json());
addAuth(app);
app.use(
  "/api/trpc",
  createExpressMiddleware({
    router: appRouter,
    createContext: ({ req }) => {
      return { user: req.user as Omit<User, "password"> };
    },
  })
);

app.listen(port, () => {
  console.log(`listening on port ${port}`);
});
