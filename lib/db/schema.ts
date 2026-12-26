import { boolean, date, integer, jsonb, pgTable, serial, text, timestamp, numeric, uniqueIndex, index } from "drizzle-orm/pg-core";

// Fase 1: catálogo, códigos promocionales y configuración.
// RLS activado sin políticas: en Supabase bloquea el acceso público por la API; el sitio se conecta como dueño de las tablas.
// Pedidos y pagos se agregan en la fase 3.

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
  /** Precio fijo en dólares, con centavos */
  priceUsd: numeric("price_usd", { precision: 10, scale: 2, mode: "number" }).notNull(),
  hidden: boolean("hidden").notNull().default(false),
  /**
   * Cambios hechos desde el panel de administración (null: rige content/courses.ts).
   * La sincronización de cada publicación los respeta: precio y visibilidad efectivos = este valor si existe.
   */
  adminPriceArs: integer("admin_price_ars"),
  adminPriceUsd: numeric("admin_price_usd", { precision: 10, scale: 2, mode: "number" }),
  adminHidden: boolean("admin_hidden"),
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
  /** Hasta cuándo vale (vacío: sin vencimiento) */
  expiresAt: timestamp("expires_at", { withTimezone: true }),
  /** Código personal de un solo uso (el 15 % del correo de bienvenida): deja de valer al pagarse una compra con él */
  singleUse: boolean("single_use").notNull().default(false),
  usedAt: timestamp("used_at", { withTimezone: true }),
  /** Compra que lo generó */
  originOrder: text("origin_order"),
}).enableRLS();

// ---------- Campus (fase 2) ----------

/** Estudiantes y administradores. El administrador se crea al ingresar con las credenciales de entorno. */
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  /** Correo en minúsculas (para el administrador: su usuario de entorno) */
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  /** scrypt "sal:hash"; vacío hasta que activa la cuenta */
  passwordHash: text("password_hash"),
  role: text("role", { enum: ["student", "admin"] }).notNull().default("student"),
  /** Solo usuarios de prueba: hasta cuándo pueden ingresar (vacío = estudiante real) */
  testUntil: timestamp("test_until", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}).enableRLS();

/** Enlaces de un solo uso para crear o renovar la contraseña. Se guarda solo el hash del código. */
export const accessTokens = pgTable("access_tokens", {
  tokenHash: text("token_hash").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  usedAt: timestamp("used_at", { withTimezone: true }),
}).enableRLS();

export const enrollments = pgTable(
  "enrollments",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    courseId: integer("course_id").notNull().references(() => courses.id, { onDelete: "cascade" }),
    /** Origen: alta manual, pago confirmado, alta en grupo de una institución o usuario de prueba */
    source: text("source", { enum: ["admin", "pago", "institucional", "prueba"] }).notNull().default("admin"),
    /** Empresa o institución que contrató (altas en grupo) */
    organization: text("organization"),
    /** Usuario de prueba: único módulo abierto */
    sampleModule: integer("sample_module"),
    /** Fin del acceso al curso: 6 meses desde la inscripción o la última renovación (lib/campus/vigencia.ts) */
    accessUntil: timestamp("access_until", { withTimezone: true }),
    /** Cuándo se le mandó el aviso de vencimiento por correo (para no repetirlo) */
    expiryNoticeAt: timestamp("expiry_notice_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("enrollments_user_course").on(t.userId, t.courseId)],
).enableRLS();

/** Cada paso completado de un curso (por ejemplo "m1.lectura" o "m2.evaluacion"). */
export const progress = pgTable(
  "progress",
  {
    userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    courseId: integer("course_id").notNull().references(() => courses.id, { onDelete: "cascade" }),
    stepKey: text("step_key").notNull(),
    completedAt: timestamp("completed_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("progress_user_course_step").on(t.userId, t.courseId, t.stepKey)],
).enableRLS();

export const quizAttempts = pgTable(
  "quiz_attempts",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    courseId: integer("course_id").notNull().references(() => courses.id, { onDelete: "cascade" }),
    quizKey: text("quiz_key").notNull(),
    score: integer("score").notNull(),
    total: integer("total").notNull(),
    passed: boolean("passed").notNull(),
    answers: jsonb("answers").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("quiz_attempts_user_course").on(t.userId, t.courseId)],
).enableRLS();

export const certificates = pgTable(
  "certificates",
  {
    id: serial("id").primaryKey(),
    /** Código público de verificación */
    code: text("code").notNull().unique(),
    userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    courseId: integer("course_id").notNull().references(() => courses.id, { onDelete: "restrict" }),
    /** Nombre tal como figura en el certificado */
    fullName: text("full_name").notNull(),
    /** Porcentaje obtenido en la evaluación final */
    finalScore: integer("final_score").notNull(),
    issuedAt: timestamp("issued_at", { withTimezone: true }).notNull().defaultNow(),
    /** Cuándo se le mandó el correo que pide la reseña (una sola vez) */
    reviewAskedAt: timestamp("review_asked_at", { withTimezone: true }),
  },
  (t) => [uniqueIndex("certificates_user_course").on(t.userId, t.courseId)],
).enableRLS();

/** Entrega parcial de cada módulo (construye el entregable final). Borrador hasta que el estudiante la envía. */
export const submissions = pgTable(
  "submissions",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    courseId: integer("course_id").notNull().references(() => courses.id, { onDelete: "cascade" }),
    /** 1 a 4: módulo; 0: reflexión final del cierre */
    module: integer("module").notNull(),
    body: text("body").notNull(),
    submittedAt: timestamp("submitted_at", { withTimezone: true }),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("submissions_user_course_module").on(t.userId, t.courseId, t.module)],
).enableRLS();

/** Encuesta de satisfacción optativa, después del certificado: 4 preguntas de 1 a 5 y un comentario. Una por estudiante y curso. */
export const surveys = pgTable(
  "surveys",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    courseId: integer("course_id").notNull().references(() => courses.id, { onDelete: "cascade" }),
    q1: integer("q1").notNull(),
    q2: integer("q2").notNull(),
    q3: integer("q3").notNull(),
    q4: integer("q4").notNull(),
    comment: text("comment").notNull().default(""),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("surveys_user_course").on(t.userId, t.courseId)],
).enableRLS();

/** Enlace del video o podcast de cada módulo (YouTube, Vimeo o Google Drive). Lo carga el administrador desde el campus. */
export const moduleMedia = pgTable(
  "module_media",
  {
    courseSlug: text("course_slug").notNull(),
    module: integer("module").notNull(),
    url: text("url").notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("module_media_course_module").on(t.courseSlug, t.module)],
).enableRLS();

/** Solicitudes del botón de arrepentimiento (Ley 24.240, art. 34; Res. SCI 424/2020). No requieren cuenta. */
export const revocations = pgTable("revocations", {
  id: serial("id").primaryKey(),
  /** Código de identificación que se entrega al consumidor: ARR-XXXX-XXXX */
  code: text("code").notNull().unique(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  /** Cursos comprados, tal como los indica la persona */
  courses: text("courses").notNull(),
  purchaseDate: text("purchase_date"),
  /** Número de operación o comprobante, si lo tiene */
  reference: text("reference"),
  comment: text("comment"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  /** Fecha en que el administrador la dio por resuelta */
  resolvedAt: timestamp("resolved_at", { withTimezone: true }),
}).enableRLS();

/** Pedidos de contraseña nueva hechos desde "¿Olvidaste tu contraseña?". El administrador genera el enlace. */
export const accessRequests = pgTable("access_requests", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  resolvedAt: timestamp("resolved_at", { withTimezone: true }),
}).enableRLS();

/** Compras desde el carrito. El monto se calcula en el servidor y se compara con el pago confirmado por la pasarela. */
export const orders = pgTable(
  "orders",
  {
    id: serial("id").primaryKey(),
    /** Código visible de la compra: COM-XXXX-XXXX (va como referencia externa a la pasarela) */
    code: text("code").notNull().unique(),
    email: text("email").notNull(),
    name: text("name").notNull(),
    /** Cursos comprados con su precio al momento de la compra: [{ id, slug, title, price }] */
    items: jsonb("items").notNull(),
    currency: text("currency", { enum: ["ARS", "USD"] }).notNull(),
    subtotal: numeric("subtotal", { precision: 12, scale: 2 }).notNull(),
    discount: numeric("discount", { precision: 12, scale: 2 }).notNull(),
    total: numeric("total", { precision: 12, scale: 2 }).notNull(),
    promoCode: text("promo_code"),
    provider: text("provider", { enum: ["mercadopago", "paypal"] }).notNull(),
    status: text("status", { enum: ["pendiente", "pagada", "rechazada"] }).notNull().default("pendiente"),
    /** Identificador del pago en la pasarela */
    paymentId: text("payment_id"),
    /** Hash del código guardado en el navegador del comprador: permite mostrarle su enlace de activación */
    browserHash: text("browser_hash").notNull(),
    userId: integer("user_id").references(() => users.id, { onDelete: "set null" }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    paidAt: timestamp("paid_at", { withTimezone: true }),
    /** Cuándo se le mandó el correo de repesca (compra pendiente) */
    remindedAt: timestamp("reminded_at", { withTimezone: true }),
  },
  (t) => [index("orders_status").on(t.status), index("orders_email").on(t.email)],
).enableRLS();

// ---------- Guías DIARIA (Biblioteca) ----------

/** Guías compradas: se descargan desde el campus con los datos del comprador en cada página (catálogo en lib/guias.ts) */
export const guidePurchases = pgTable(
  "guide_purchases",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    guideSlug: text("guide_slug").notNull(),
    /** Código de la compra (COM-XXXX-XXXX): va impreso en el PDF */
    orderCode: text("order_code").notNull(),
    downloads: integer("downloads").notNull().default(0),
    lastDownloadAt: timestamp("last_download_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("guide_purchases_user_guide").on(t.userId, t.guideSlug)],
).enableRLS();

// ---------- Balance (panel de administración) ----------

const CATEGORIAS_GASTO = ["software", "publicidad", "impuestos", "percepciones", "comisiones", "otros"] as const;

/** Gastos que se repiten (mensual o anual): cada período se genera solo una fila en `expenses`. */
export const expenseRules = pgTable("expense_rules", {
  id: serial("id").primaryKey(),
  detail: text("detail").notNull(),
  category: text("category", { enum: CATEGORIAS_GASTO }).notNull(),
  amount: numeric("amount", { precision: 12, scale: 2 }).notNull(),
  currency: text("currency", { enum: ["ARS", "USD"] }).notNull(),
  frequency: text("frequency", { enum: ["mensual", "anual"] }).notNull(),
  /** Primera fecha (de ahí sale el día del mes en que se registra) */
  startDate: date("start_date", { mode: "string" }).notNull(),
  /** Dado de baja: no se generan períodos posteriores */
  endDate: date("end_date", { mode: "string" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}).enableRLS();

/** Gastos registrados (a mano, importados o generados por un gasto recurrente). Borrar = marcar `deleted_at`, así no se vuelve a generar. */
export const expenses = pgTable(
  "expenses",
  {
    id: serial("id").primaryKey(),
    date: date("date", { mode: "string" }).notNull(),
    detail: text("detail").notNull(),
    category: text("category", { enum: CATEGORIAS_GASTO }).notNull(),
    amount: numeric("amount", { precision: 12, scale: 2 }).notNull(),
    currency: text("currency", { enum: ["ARS", "USD"] }).notNull(),
    frequency: text("frequency", { enum: ["unica", "mensual", "anual"] }).notNull().default("unica"),
    ruleId: integer("rule_id").references(() => expenseRules.id, { onDelete: "set null" }),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("expenses_rule_date").on(t.ruleId, t.date), index("expenses_date").on(t.date)],
).enableRLS();

/** Cotización del dólar oficial (venta) por día. Cada movimiento en dólares se pasa a pesos con la de su fecha. */
export const exchangeRates = pgTable("exchange_rates", {
  day: date("day", { mode: "string" }).primaryKey(),
  rate: numeric("rate", { precision: 12, scale: 2 }).notNull(),
  source: text("source", { enum: ["api", "manual"] }).notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
}).enableRLS();

export type Order = typeof orders.$inferSelect;
export type User = typeof users.$inferSelect;
export type Certificate = typeof certificates.$inferSelect;
export type Course = typeof courses.$inferSelect;
export type CourseModule = typeof courseModules.$inferSelect;

/**
 * Reseñas públicas de los cursos (diciembre 2026). Solo quien emitió el certificado, una por curso.
 * Ninguna se ve en el sitio sin la aprobación del director: todas entran «pendiente» (también las de solo estrellas).
 */
export const reviews = pgTable(
  "reviews",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    courseId: integer("course_id").notNull().references(() => courses.id, { onDelete: "cascade" }),
    /** 1 a 5 estrellas */
    rating: integer("rating").notNull(),
    comment: text("comment").notNull().default(""),
    /** Cómo se firma en el sitio, por ejemplo «María G.» */
    displayName: text("display_name").notNull(),
    /** Optativos: rol y provincia o país que el estudiante elige mostrar */
    role: text("role").notNull().default(""),
    place: text("place").notNull().default(""),
    status: text("status", { enum: ["pendiente", "aprobada", "rechazada"] }).notNull().default("pendiente"),
    /** Respuesta pública de DIARIA (optativa) */
    reply: text("reply").notNull().default(""),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("reviews_user_course").on(t.userId, t.courseId), index("reviews_course_status").on(t.courseId, t.status)],
).enableRLS();
