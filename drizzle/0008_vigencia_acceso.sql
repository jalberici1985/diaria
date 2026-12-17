ALTER TABLE "enrollments" ADD COLUMN "access_until" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "enrollments" ADD COLUMN "expiry_notice_at" timestamp with time zone;--> statement-breakpoint
UPDATE "enrollments" SET "access_until" = "created_at" + interval '6 months' WHERE "access_until" IS NULL;
