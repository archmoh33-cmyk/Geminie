import {
  mysqlTable,
  mysqlEnum,
  serial,
  varchar,
  text,
  timestamp,
  int,
  json,
} from "drizzle-orm/mysql-core";

// ─── Users ───
export const users = mysqlTable("users", {
  id: serial("id").primaryKey(),
  unionId: varchar("unionId", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 320 }),
  avatar: text("avatar"),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull().$onUpdate(() => new Date()),
  lastSignInAt: timestamp("lastSignInAt").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ─── Projects ───
export const projects = mysqlTable("projects", {
  id: serial("id").primaryKey(),
  titleAr: varchar("title_ar", { length: 255 }).notNull(),
  titleEn: varchar("title_en", { length: 255 }).notNull(),
  categoryId: varchar("category_id", { length: 50 }).notNull(),
  categoryLabelAr: varchar("category_label_ar", { length: 100 }).notNull(),
  categoryLabelEn: varchar("category_label_en", { length: 100 }).notNull(),
  descriptionAr: text("description_ar"),
  descriptionEn: text("description_en"),
  year: varchar("year", { length: 20 }).notNull(),
  location: varchar("location", { length: 100 }).notNull(),
  image: varchar("image", { length: 500 }).notNull(),
  featured: mysqlEnum("featured", ["yes", "no"]).default("no").notNull(),
  sortOrder: int("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull().$onUpdate(() => new Date()),
});

export type Project = typeof projects.$inferSelect;
export type InsertProject = typeof projects.$inferInsert;

// ─── Services ───
export const services = mysqlTable("services", {
  id: serial("id").primaryKey(),
  titleAr: varchar("title_ar", { length: 255 }).notNull(),
  titleEn: varchar("title_en", { length: 255 }).notNull(),
  descriptionAr: text("description_ar"),
  descriptionEn: text("description_en"),
  icon: varchar("icon", { length: 50 }).notNull(),
  featuresAr: json("features_ar").$type<string[]>(),
  featuresEn: json("features_en").$type<string[]>(),
  sortOrder: int("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Service = typeof services.$inferSelect;
export type InsertService = typeof services.$inferInsert;

// ─── Testimonials ───
export const testimonials = mysqlTable("testimonials", {
  id: serial("id").primaryKey(),
  nameAr: varchar("name_ar", { length: 255 }).notNull(),
  nameEn: varchar("name_en", { length: 255 }).notNull(),
  roleAr: varchar("role_ar", { length: 255 }).notNull(),
  roleEn: varchar("role_en", { length: 255 }).notNull(),
  textAr: text("text_ar").notNull(),
  textEn: text("text_en").notNull(),
  rating: int("rating").default(5).notNull(),
  country: varchar("country", { length: 100 }).notNull(),
  sortOrder: int("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Testimonial = typeof testimonials.$inferSelect;
export type InsertTestimonial = typeof testimonials.$inferInsert;

// ─── Contacts ───
export const contacts = mysqlTable("contacts", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 50 }),
  subject: varchar("subject", { length: 255 }),
  message: text("message").notNull(),
  service: varchar("service", { length: 100 }),
  status: mysqlEnum("status", ["new", "read", "replied", "archived"]).default("new").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Contact = typeof contacts.$inferSelect;
export type InsertContact = typeof contacts.$inferInsert;

// ─── Site Stats ───
export const siteStats = mysqlTable("site_stats", {
  id: serial("id").primaryKey(),
  statKey: varchar("stat_key", { length: 100 }).notNull().unique(),
  statValue: varchar("stat_value", { length: 50 }).notNull(),
  labelAr: varchar("label_ar", { length: 255 }).notNull(),
  labelEn: varchar("label_en", { length: 255 }).notNull(),
  suffix: varchar("suffix", { length: 20 }),
  updatedAt: timestamp("updated_at").defaultNow().notNull().$onUpdate(() => new Date()),
});

export type SiteStat = typeof siteStats.$inferSelect;
export type InsertSiteStat = typeof siteStats.$inferInsert;
