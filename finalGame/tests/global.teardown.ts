import dotenv from "dotenv";
import prisma from "../apps/server/src/lib/prisma";

dotenv.config({ path: "../apps/server/.env" });

import { test as teardown } from "@playwright/test";

teardown("delete database", async ({}) => {
  console.log("deleting test data...");

  await prisma.user.delete({
    where: {
      email: "endtoendtest@email.com",
    },
  });
});
