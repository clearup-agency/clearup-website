-- Certificate verification: one row per issued training certificate (see src/db/schema.ts).
CREATE TABLE IF NOT EXISTS "certificates" (
	"id" serial PRIMARY KEY NOT NULL,
	"code" text NOT NULL,
	"student_name" text NOT NULL,
	"course_name" text NOT NULL,
	"cohort" text,
	"hours" integer,
	"trainer_name" text,
	"issued_at" date NOT NULL,
	"status" text DEFAULT 'active' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "certificates_code_unique" UNIQUE("code")
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "certificates_student_name_idx" ON "certificates" ("student_name");
