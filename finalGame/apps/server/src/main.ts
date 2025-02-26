import express from "express";
import { createExpressMiddleware } from "@trpc/server/adapters/express"
import { appRouter } from "./routers/appRouter";
import { loadEnv } from './env'
import { callGemini } from "./gemini";

loadEnv(); // Executed synchronously before the rest of your app loads

const app = express();
const port = 3000;

app.use("/api/trpc", createExpressMiddleware({ router: appRouter }));

// async function runTests() {
//   await callGemini(); // Await the async function
// }

// runTests();

app.listen(port, () => {
  console.log(`listening on port ${port}`)
});
