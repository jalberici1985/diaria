CREATE TABLE "guide_purchases" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"guide_slug" text NOT NULL,
	"order_code" text NOT NULL,
	"downloads" integer DEFAULT 0 NOT NULL,
	"last_download_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "guide_purchases" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "guide_purchases" ADD CONSTRAINT "guide_purchases_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "guide_purchases_user_guide" ON "guide_purchases" USING btree ("user_id","guide_slug");