CREATE TABLE "subdomains" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"css_vars" text,
	CONSTRAINT "subdomains_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
ALTER TABLE "posts" ADD COLUMN "subdomain_id" integer;--> statement-breakpoint
ALTER TABLE "posts" ADD CONSTRAINT "posts_subdomain_id_subdomains_id_fk" FOREIGN KEY ("subdomain_id") REFERENCES "public"."subdomains"("id") ON DELETE no action ON UPDATE no action;