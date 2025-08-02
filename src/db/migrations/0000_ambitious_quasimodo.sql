CREATE TABLE "favorites" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"history_id" integer NOT NULL,
	"title" text NOT NULL,
	"image" text,
	"history_Date" text,
	"created_at" timestamp DEFAULT now()
);
