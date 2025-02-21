import express from "express";
import { createExpressMiddleware } from "@trpc/server/adapters/express"
import { appRouter } from "./routers/appRouter";
import { loadEnv } from './env'
import { callGemini } from "./gemini";

loadEnv(); // Executed synchronously before the rest of your app loads

const app = express();
const port = 3000;

app.use("/api/trpc", createExpressMiddleware({ router: appRouter }));
console.log(callGemini());

app.listen(port, () => {
  console.log(`listening on port ${port}`)
});
