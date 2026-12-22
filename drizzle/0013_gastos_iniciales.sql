-- Primera carga del Balance (planilla «Control de gastos» y gastos con tarjeta del 21/12/2026), aprobada por el director.
-- Los gastos mensuales y anuales se cargan como recurrentes: sus filas las genera la página del Balance hasta la fecha del día.
INSERT INTO "expense_rules" ("detail", "category", "amount", "currency", "frequency", "start_date") VALUES
  ('Dominio NIC Argentina', 'software', 8500.00, 'ARS', 'anual', '2026-12-10'),
  ('Claude', 'software', 18.59, 'USD', 'mensual', '2026-12-10'),
  ('GitHub', 'software', 20.00, 'USD', 'mensual', '2026-12-10'),
  ('Vercel', 'software', 20.00, 'USD', 'mensual', '2026-12-10'),
  ('Mercado Pago gestión', 'comisiones', 15000.00, 'ARS', 'mensual', '2027-01-15');
--> statement-breakpoint
INSERT INTO "expenses" ("date", "detail", "category", "amount", "currency", "frequency") VALUES
  ('2026-12-13', 'Registro de marca INPI', 'impuestos', 42968.00, 'ARS', 'unica'),
  ('2026-12-19', 'Pauta LinkedIn', 'publicidad', 28000.00, 'ARS', 'unica'),
  ('2026-12-19', 'Pauta Instagram', 'publicidad', 9777.00, 'ARS', 'unica'),
  ('2026-12-21', 'Facebook (compra exterior, tarjeta)', 'publicidad', 7484.58, 'ARS', 'unica'),
  ('2026-12-21', 'Facebook (compra exterior, tarjeta)', 'publicidad', 7485.17, 'ARS', 'unica'),
  ('2026-12-21', 'Facebook (compra exterior, tarjeta)', 'publicidad', 2911.00, 'ARS', 'unica'),
  ('2026-12-21', 'Facebook (compra exterior, tarjeta)', 'publicidad', 2911.00, 'ARS', 'unica'),
  ('2026-12-21', 'Percepción RG 5617 (tarjeta)', 'percepciones', 881.83, 'ARS', 'unica'),
  ('2026-12-21', 'Percepción RG 5617 (tarjeta)', 'percepciones', 881.83, 'ARS', 'unica');
