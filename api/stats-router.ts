import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { siteStats } from "@db/schema";

export const statsRouter = createRouter({
  get: publicQuery.query(async () => {
    const db = getDb();
    return db.select().from(siteStats);
  }),
});
