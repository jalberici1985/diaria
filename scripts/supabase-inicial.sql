-- DIARIA: carga inicial para Supabase (SQL Editor → New query → pegar todo → Run).
-- Crea las tablas (sitio y campus), activa la protección RLS y carga los 5 cursos con sus módulos.
-- Correr una sola vez, en un proyecto nuevo. Generado desde drizzle/ y content/courses.ts.
BEGIN;
CREATE TABLE "course_modules" (
	"id" serial PRIMARY KEY NOT NULL,
	"course_id" integer NOT NULL,
	"position" integer NOT NULL,
	"title" text NOT NULL,
	"summary" text NOT NULL,
	"body" text
);

CREATE TABLE "courses" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"category" text NOT NULL,
	"title" text NOT NULL,
	"duration" text NOT NULL,
	"modality" text NOT NULL,
	"purpose" text NOT NULL,
	"deliverable" text NOT NULL,
	"rationale" text NOT NULL,
	"audience" text NOT NULL,
	"objective" text NOT NULL,
	"accreditation" text NOT NULL,
	"banner" text,
	"price_ars" integer NOT NULL,
	"price_usd" integer NOT NULL,
	"hidden" boolean DEFAULT false NOT NULL,
	"position" integer DEFAULT 0 NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "courses_slug_unique" UNIQUE("slug")
);

CREATE TABLE "promo_codes" (
	"code" text PRIMARY KEY NOT NULL,
	"rate" numeric(4, 3) NOT NULL,
	"active" boolean DEFAULT true NOT NULL
);

ALTER TABLE "course_modules" ADD CONSTRAINT "course_modules_course_id_courses_id_fk" FOREIGN KEY ("course_id") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "course_modules" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "courses" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "promo_codes" ENABLE ROW LEVEL SECURITY;
CREATE TABLE "access_tokens" (
	"token_hash" text PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"used_at" timestamp with time zone
);

ALTER TABLE "access_tokens" ENABLE ROW LEVEL SECURITY;
CREATE TABLE "certificates" (
	"id" serial PRIMARY KEY NOT NULL,
	"code" text NOT NULL,
	"user_id" integer NOT NULL,
	"course_id" integer NOT NULL,
	"full_name" text NOT NULL,
	"final_score" integer NOT NULL,
	"issued_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "certificates_code_unique" UNIQUE("code")
);

ALTER TABLE "certificates" ENABLE ROW LEVEL SECURITY;
CREATE TABLE "enrollments" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"course_id" integer NOT NULL,
	"source" text DEFAULT 'admin' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);

ALTER TABLE "enrollments" ENABLE ROW LEVEL SECURITY;
CREATE TABLE "progress" (
	"user_id" integer NOT NULL,
	"course_id" integer NOT NULL,
	"step_key" text NOT NULL,
	"completed_at" timestamp with time zone DEFAULT now() NOT NULL
);

ALTER TABLE "progress" ENABLE ROW LEVEL SECURITY;
CREATE TABLE "quiz_attempts" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"course_id" integer NOT NULL,
	"quiz_key" text NOT NULL,
	"score" integer NOT NULL,
	"total" integer NOT NULL,
	"passed" boolean NOT NULL,
	"answers" jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);

ALTER TABLE "quiz_attempts" ENABLE ROW LEVEL SECURITY;
CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"email" text NOT NULL,
	"name" text NOT NULL,
	"password_hash" text,
	"role" text DEFAULT 'student' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "users_email_unique" UNIQUE("email")
);

ALTER TABLE "users" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "access_tokens" ADD CONSTRAINT "access_tokens_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "certificates" ADD CONSTRAINT "certificates_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "certificates" ADD CONSTRAINT "certificates_course_id_courses_id_fk" FOREIGN KEY ("course_id") REFERENCES "public"."courses"("id") ON DELETE restrict ON UPDATE no action;
ALTER TABLE "enrollments" ADD CONSTRAINT "enrollments_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "enrollments" ADD CONSTRAINT "enrollments_course_id_courses_id_fk" FOREIGN KEY ("course_id") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "progress" ADD CONSTRAINT "progress_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "progress" ADD CONSTRAINT "progress_course_id_courses_id_fk" FOREIGN KEY ("course_id") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "quiz_attempts" ADD CONSTRAINT "quiz_attempts_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "quiz_attempts" ADD CONSTRAINT "quiz_attempts_course_id_courses_id_fk" FOREIGN KEY ("course_id") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;
CREATE UNIQUE INDEX "certificates_user_course" ON "certificates" USING btree ("user_id","course_id");
CREATE UNIQUE INDEX "enrollments_user_course" ON "enrollments" USING btree ("user_id","course_id");
CREATE UNIQUE INDEX "progress_user_course_step" ON "progress" USING btree ("user_id","course_id","step_key");
CREATE INDEX "quiz_attempts_user_course" ON "quiz_attempts" USING btree ("user_id","course_id");
CREATE TABLE "module_media" (
	"course_slug" text NOT NULL,
	"module" integer NOT NULL,
	"url" text NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

ALTER TABLE "module_media" ENABLE ROW LEVEL SECURITY;
CREATE TABLE "submissions" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"course_id" integer NOT NULL,
	"module" integer NOT NULL,
	"body" text NOT NULL,
	"submitted_at" timestamp with time zone,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

ALTER TABLE "submissions" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "submissions" ADD CONSTRAINT "submissions_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "submissions" ADD CONSTRAINT "submissions_course_id_courses_id_fk" FOREIGN KEY ("course_id") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;
CREATE UNIQUE INDEX "module_media_course_module" ON "module_media" USING btree ("course_slug","module");
CREATE UNIQUE INDEX "submissions_user_course_module" ON "submissions" USING btree ("user_id","course_id","module");
CREATE TABLE "access_requests" (
	"id" serial PRIMARY KEY NOT NULL,
	"email" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"resolved_at" timestamp with time zone
);

ALTER TABLE "access_requests" ENABLE ROW LEVEL SECURITY;
CREATE TABLE "revocations" (
	"id" serial PRIMARY KEY NOT NULL,
	"code" text NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"courses" text NOT NULL,
	"purchase_date" text,
	"reference" text,
	"comment" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"resolved_at" timestamp with time zone,
	CONSTRAINT "revocations_code_unique" UNIQUE("code")
);

ALTER TABLE "revocations" ENABLE ROW LEVEL SECURITY;
CREATE SCHEMA IF NOT EXISTS drizzle;
CREATE TABLE IF NOT EXISTS drizzle.__drizzle_migrations (id SERIAL PRIMARY KEY, hash text NOT NULL, created_at bigint);
INSERT INTO drizzle.__drizzle_migrations (hash, created_at) VALUES ('94a2ba9a6084d1b2a252db9f88d875dcff1cef1bca97b44315f2648a1d2d4bdd', 1796866709020);
INSERT INTO drizzle.__drizzle_migrations (hash, created_at) VALUES ('0cbd9a6e9c19e0f6edc1e5be5137f7685fe5c2c742ba326d9be80cceb893d917', 1796955881206);
INSERT INTO drizzle.__drizzle_migrations (hash, created_at) VALUES ('dc7208174f270f1f057da550afb067394f7234418149159e9c830e59ab3dfef4', 1796957790331);
INSERT INTO drizzle.__drizzle_migrations (hash, created_at) VALUES ('4a3a70455897c3f9dd4021e4a2d3707c3d8a9d868ee84a73147236d4c112f5c5', 1797019561842);
INSERT INTO drizzle.__drizzle_migrations (hash, created_at) VALUES ('321f29780e9c50ae56c192ac1733dd19f0dada5b7aaa9687f76f3edb46e04766', 1797040780577);

INSERT INTO public.courses (id, slug, category, title, duration, modality, purpose, deliverable, rationale, audience, objective, accreditation, banner, price_ars, price_usd, hidden, "position", updated_at) VALUES (1, 'claude-docencia-investigacion', 'IA en Docencia y Contenidos', 'Claude para Docencia e Investigación', '20 horas reloj', 'Autogestionado · En línea', 'Lo mejor de Claude para la tarea docente: proyectos por materia, secuencias didácticas, materiales interactivos y rúbricas automáticas con artefactos, y asistentes de tutoría, siempre bajo criterio docente.', 'Kit de planificación de una unidad: secuencia, material interactivo, rúbrica automática y asistente de tutoría probado.', 'Las conversaciones aisladas con asistentes de IA producen resultados dispersos. Este curso organiza el trabajo en torno a la planificación, la evaluación y la tutoría de una asignatura concreta.', 'Docentes de distintos niveles, investigadores y equipos de gestión académica.', 'Diseñar una unidad con Claude, crear materiales interactivos y una rúbrica automática con artefactos, y configurar un asistente de tutoría acotado al programa de la materia.', 'Certificado digital de aprobación emitido por DIARIA tras la entrega del producto final y la evaluación final, con código de verificación. Formación continua no conducente a título oficial (Leyes N° 26.206 y N° 24.521).', '/banners/claude-docencia-investigacion.jpg', 25000, 15, false, 0, '2026-12-12 02:03:36.776852+00');
INSERT INTO public.courses (id, slug, category, title, duration, modality, purpose, deliverable, rationale, audience, objective, accreditation, banner, price_ars, price_usd, hidden, "position", updated_at) VALUES (2, 'gemini-notebook-educacion-superior', 'IA en Docencia y Contenidos', 'Gemini Notebook en Educación Superior', '20 horas reloj', 'Autogestionado · En línea', 'Curaduría de fuentes propias (bibliografía, reglamentos, programas), síntesis cruzada de documentos y resúmenes en audio a partir de material cerrado de la materia.', 'Cuaderno de estudio curado y guía de lectura con audio resumen de una unidad temática.', 'Gemini Notebook (ex NotebookLM) limita sus respuestas a las fuentes cargadas por el docente, lo que facilita el control de citas y la producción de material de estudio.', 'Docentes de nivel superior, coordinadores académicos y equipos de tutoría.', 'Armar cuadernos acotados a bibliografía validada y producir guías de estudio y resúmenes en audio.', 'Certificado digital de aprobación emitido por DIARIA tras la entrega del producto final y la evaluación final, con código de verificación. Formación continua no conducente a título oficial (Leyes N° 26.206 y N° 24.521).', '/banners/gemini-notebook-educacion-superior.jpg', 25000, 15, false, 1, '2026-12-12 02:03:36.78231+00');
INSERT INTO public.courses (id, slug, category, title, duration, modality, purpose, deliverable, rationale, audience, objective, accreditation, banner, price_ars, price_usd, hidden, "position", updated_at) VALUES (3, 'evaluacion-seguimiento-ia', 'Evaluación y Seguimiento', 'Evaluación y Seguimiento del Estudiante con IA', '20 horas reloj', 'Autogestionado · En línea', 'Diseño de evaluaciones formativas y sumativas, rúbricas y seguimiento del avance estudiantil, manteniendo el criterio docente.', 'Instrumento de evaluación con rúbrica completa y esquema de seguimiento del estudiante.', 'La evaluación requiere consignas situadas y criterios explícitos frente a las herramientas digitales disponibles.', 'Docentes de todos los niveles, coordinadores de carrera y equipos docentes.', 'Diseñar instrumentos de evaluación formativa y sumativa con matrices de rúbrica y seguimiento del desempeño.', 'Certificado digital de aprobación emitido por DIARIA tras la entrega del producto final y la evaluación final, con código de verificación. Formación continua no conducente a título oficial (Leyes N° 26.206 y N° 24.521).', '/banners/evaluacion-seguimiento-ia.jpg', 25000, 15, false, 2, '2026-12-12 02:03:36.785432+00');
INSERT INTO public.courses (id, slug, category, title, duration, modality, purpose, deliverable, rationale, audience, objective, accreditation, banner, price_ars, price_usd, hidden, "position", updated_at) VALUES (4, 'indicadores-power-bi', 'Gestión y Analítica', 'Indicadores Académicos y Tableros de Control con Power BI', '20 horas reloj', 'Autogestionado · En línea', 'Organización de planillas de cursada en un tablero visual con indicadores de retención, aprobación y abandono temprano.', 'Prototipo de tablero en Power BI con indicadores centrales para el seguimiento de cursadas.', 'Los registros académicos suelen dispersarse en planillas individuales. Power BI permite estructurar tableros para una lectura de conjunto.', 'Directores de carrera, coordinadores académicos y docentes con funciones de gestión.', 'Definir indicadores de seguimiento académico y construir un prototipo de tablero interactivo.', 'Certificado digital de aprobación emitido por DIARIA tras la entrega del producto final y la evaluación final, con código de verificación. Formación continua no conducente a título oficial (Leyes N° 26.206 y N° 24.521).', '/banners/indicadores-power-bi.jpg', 25000, 15, false, 3, '2026-12-12 02:03:36.787861+00');
INSERT INTO public.courses (id, slug, category, title, duration, modality, purpose, deliverable, rationale, audience, objective, accreditation, banner, price_ars, price_usd, hidden, "position", updated_at) VALUES (5, 'redaccion-academica-ia', 'Investigación Académica', 'IA para la Elaboración de Apuntes y la Gestión Bibliográfica', '20 horas reloj', 'Autogestionado · En línea', 'Elaboración de apuntes de clase, fichas de lectura y material didáctico propio para el dictado, con búsqueda y sistematización bibliográfica rigurosa.', 'Juego de apuntes y fichas de lectura de una unidad, con bibliografía sistematizada y verificada.', 'Preparar clases exige material propio y fuentes controladas. Este curso ordena la búsqueda bibliográfica y la redacción de apuntes.', 'Docentes universitarios, tesistas y autores de materiales didácticos.', 'Sistematizar bibliografía y elaborar apuntes, fichas y material didáctico para el dictado de clases.', 'Certificado digital de aprobación emitido por DIARIA tras la entrega del producto final y la evaluación final, con código de verificación. Formación continua no conducente a título oficial (Leyes N° 26.206 y N° 24.521).', '/banners/redaccion-academica-ia.jpg', 25000, 15, false, 4, '2026-12-12 02:03:36.789752+00');
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (1, 1, 0, 'Diseño de secuencias didácticas', 'Objetivos, actividades y tiempos de una unidad.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (2, 1, 1, 'Materiales interactivos con artefactos', 'Cuestionarios con devolución, simuladores de caso y exploradores de conceptos.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (3, 1, 2, 'Rúbricas automáticas con artefactos', 'Corrector docente y autoevaluación para estudiantes a partir de una rúbrica.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (4, 1, 3, 'Asistentes de tutoría estructurada', 'Instrucciones, fuentes y límites del asistente.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (5, 2, 0, 'Curaduría de fuentes propias', 'Selección y organización de documentos por unidad.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (6, 2, 1, 'Síntesis cruzada de documentos', 'Consultas con verificación de citas.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (7, 2, 2, 'Guías de estudio', 'Esquemas de lectura y cuestionarios orientadores.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (8, 2, 3, 'Resúmenes en audio', 'Resúmenes en audio personalizados de una unidad.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (9, 3, 0, 'Evaluación formativa', 'Chequeos breves y detección temprana de dificultades.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (10, 3, 1, 'Consignas sumativas basadas en casos', 'Situaciones problema con fundamentación propia.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (11, 3, 2, 'Matrices de rúbricas', 'Criterios observables por nivel de logro.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (12, 3, 3, 'Seguimiento del avance', 'Esquema de registro y retroalimentación.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (13, 4, 0, 'Indicadores de gestión educativa', 'Retención, aprobación, abandono temprano y rendimiento.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (14, 4, 1, 'Ordenamiento de planillas', 'Limpieza de registros con Power Query.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (15, 4, 2, 'Tarjetas y gráficos', 'Medidas, tarjetas y gráficos elegidos según la pregunta.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (16, 4, 3, 'Prototipo de tablero', 'Integración y presentación del tablero.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (17, 5, 0, 'Búsqueda y sistematización bibliográfica', 'Rastreo y organización de antecedentes.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (18, 5, 1, 'Fichas de lectura', 'Registro analítico de textos y citas.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (19, 5, 2, 'Apuntes y material didáctico', 'Redacción de materiales para el dictado.', NULL);
INSERT INTO public.course_modules (id, course_id, "position", title, summary, body) VALUES (20, 5, 3, 'Revisión y verificación de fuentes', 'Control de referencias y autoría.', NULL);
INSERT INTO public.promo_codes (code, rate, active) VALUES ('BIENVENIDA10', 0.100, true);
SELECT pg_catalog.setval('public.course_modules_id_seq', 20, true);
SELECT pg_catalog.setval('public.courses_id_seq', 5, true);

COMMIT;
