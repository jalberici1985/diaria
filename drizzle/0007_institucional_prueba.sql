ALTER TABLE "enrollments" ADD COLUMN "organization" text;--> statement-breakpoint
ALTER TABLE "enrollments" ADD COLUMN "sample_module" integer;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "test_until" timestamp with time zone;