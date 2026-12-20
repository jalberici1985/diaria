ALTER TABLE "courses" ADD COLUMN "admin_price_ars" integer;--> statement-breakpoint
ALTER TABLE "courses" ADD COLUMN "admin_price_usd" numeric(10, 2);--> statement-breakpoint
ALTER TABLE "courses" ADD COLUMN "admin_hidden" boolean;