import { authRouter } from "./auth-router";
import { projectRouter } from "./project-router";
import { testimonialRouter } from "./testimonial-router";
import { contactRouter } from "./contact-router";
import { statsRouter } from "./stats-router";
import { createRouter } from "./middleware";

export const appRouter = createRouter({
  auth: authRouter,
  project: projectRouter,
  testimonial: testimonialRouter,
  contact: contactRouter,
  stats: statsRouter,
});

export type AppRouter = typeof appRouter;
