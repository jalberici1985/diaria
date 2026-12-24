-- Ajustes del Balance pedidos por el director el 24/12/2026.
-- a) Mercado Pago: nombre «Sistema de Gestión Mercadopago», $15.000 por mes desde el 15/01/2027.
UPDATE "expense_rules" SET "detail" = 'Sistema de Gestión Mercadopago', "amount" = 15000.00, "currency" = 'ARS', "start_date" = '2027-01-15'
  WHERE "detail" = 'Mercado Pago gestión';
--> statement-breakpoint
UPDATE "expenses" SET "detail" = 'Sistema de Gestión Mercadopago'
  WHERE "detail" = 'Mercado Pago gestión' AND "deleted_at" IS NULL;
--> statement-breakpoint
-- b) Vercel: hasta el 23/12 fue período de prueba. El plan Pro (USD 20 por mes) empieza el 24/12/2026.
UPDATE "expenses" SET "deleted_at" = now()
  WHERE "rule_id" IN (SELECT "id" FROM "expense_rules" WHERE "detail" = 'Vercel') AND "date" < '2026-12-24' AND "deleted_at" IS NULL;
--> statement-breakpoint
UPDATE "expense_rules" SET "detail" = 'Vercel (plan Pro)', "start_date" = '2026-12-24' WHERE "detail" = 'Vercel';
--> statement-breakpoint
-- c) Google Workspace Business Starter: USD 5,88 el primer mes (24/12/2026) y USD 8,40 por mes desde el 24/01/2027.
INSERT INTO "expenses" ("date", "detail", "category", "amount", "currency", "frequency") VALUES
  ('2026-12-24', 'Google Workspace Business Starter (primer mes)', 'software', 5.88, 'USD', 'unica');
--> statement-breakpoint
INSERT INTO "expense_rules" ("detail", "category", "amount", "currency", "frequency", "start_date") VALUES
  ('Google Workspace Business Starter', 'software', 8.40, 'USD', 'mensual', '2027-01-24');
--> statement-breakpoint
-- d) Meta Ads, campaña «Pizza DIARIA» (pausada el 23/12): importe gastado por día según Meta.
INSERT INTO "expenses" ("date", "detail", "category", "amount", "currency", "frequency") VALUES
  ('2026-12-22', 'Meta Ads · campaña Pizza DIARIA', 'publicidad', 7532.49, 'ARS', 'unica'),
  ('2026-12-23', 'Meta Ads · campaña Pizza DIARIA', 'publicidad', 6075.20, 'ARS', 'unica');
