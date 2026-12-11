import { boolean, integer, pgTable, serial, text, timestamp, numeric } from "drizzle-orm/pg-core";

// Fase 1: catálogo, códigos promocionales y configuración.
// RLS activado sin políticas: en Supabase bloquea el acceso público por la API; el sitio se conecta como dueño de las tablas.
// Usuarios, pedidos, pagos, inscripciones, entregables y certificados se agregan en las fases 2 y 3.

export const courses = pgTable("courses", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  category: text("category").notNull(),
  title: text("title").notNull(),
  duration: text("duration").notNull(),
  modality: text("modality").notNull(),
  purpose: text("purpose").notNull(),
  deliverable: text("deliverable").notNull(),
  rationale: text("rationale").notNull(),
  audience: text("audience").notNull(),
  objective: text("objective").notNull(),
  accreditation: text("accreditation").notNull(),
  banner: text("banner"),
  /** Precio en pesos, sin decimales */
  priceArs: integer("price_ars").notNull(),
  /** Precio fijo en dólares, sin decimales */
  priceUsd: integer("price_usd").notNull(),
  hidden: boolean("hidden").notNull().default(false),
  position: integer("position").notNull().default(0),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
}).enableRLS();

export const courseModules = pgTable("course_modules", {
  id: serial("id").primaryKey(),
  courseId: integer("course_id")
    .notNull()
    .references(() => courses.id, { onDelete: "cascade" }),
  position: integer("position").notNull(),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  /** Contenido del módulo para el campus (texto); los PDF se suman en la fase 2 */
  body: text("body"),
}).enableRLS();

export const promoCodes = pgTable("promo_codes", {
  code: text("code").primaryKey(),
  /** Porcentaje de descuento, por ejemplo 0.10 */
  rate: numeric("rate", { precision: 4, scale: 3 }).notNull(),
  active: boolean("active").notNull().default(true),
}).enableRLS();

export type Course = typeof courses.$inferSelect;
export type CourseModule = typeof courseModules.$inferSelect;
