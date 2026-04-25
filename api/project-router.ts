import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { projects } from "@db/schema";
import { eq, desc } from "drizzle-orm";

export const projectRouter = createRouter({
  list: publicQuery.query(async () => {
    const db = getDb();
    return db.select().from(projects).orderBy(desc(projects.sortOrder));
  }),

  getByCategory: publicQuery
    .input(z.object({ categoryId: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db
        .select()
        .from(projects)
        .where(eq(projects.categoryId, input.categoryId))
        .orderBy(desc(projects.sortOrder));
    }),

  getFeatured: publicQuery.query(async () => {
    const db = getDb();
    return db
      .select()
      .from(projects)
      .where(eq(projects.featured, "yes"))
      .orderBy(desc(projects.sortOrder))
      .limit(6);
  }),
});
