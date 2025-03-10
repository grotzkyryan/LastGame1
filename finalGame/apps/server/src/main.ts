import "dotenv/config";
import express from "express";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { appRouter } from "./routers/appRouter";
import { loadEnv } from "./env";
import session from "express-session";
import { addAuth } from "./auth";
import { createContext } from "vm";
import { User } from "@prisma/client";

loadEnv(); // Executed synchronously before the rest of your app loads

const app = express();
const port = 3000;

app.use(
  session({
    secret: process.env.SESSION_SECRET!,
    resave: false,
    saveUninitialized: false,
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
