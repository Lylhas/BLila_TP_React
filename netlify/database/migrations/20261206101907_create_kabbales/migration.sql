CREATE TABLE "kabbales" (
	"id" serial PRIMARY KEY,
	"nom" text NOT NULL,
	"type" text NOT NULL,
	"image" text DEFAULT '' NOT NULL,
	"est_initie" boolean DEFAULT false NOT NULL
);
