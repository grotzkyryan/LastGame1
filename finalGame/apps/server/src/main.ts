import express from "express";
import { createExpressMiddleware } from "@trpc/server/adapters/express"
import { appRouter } from "./routers/appRouter";

const app = express();
const port = 3000;

app.use("/api/trpc", createExpressMiddleware({ router: appRouter }));

app.listen(port, () => {
  console.log(`listening on port ${port}`)
});
