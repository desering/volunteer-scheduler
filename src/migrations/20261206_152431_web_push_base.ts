import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "notification_registrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"endpoint" varchar NOT NULL,
  	"registration" jsonb NOT NULL,
  	"user_id" integer NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "notification_registrations" ADD CONSTRAINT "notification_registrations_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  CREATE UNIQUE INDEX "notification_registrations_endpoint_idx" ON "notification_registrations" USING btree ("endpoint");
  CREATE INDEX "notification_registrations_user_idx" ON "notification_registrations" USING btree ("user_id");
  CREATE INDEX "notification_registrations_updated_at_idx" ON "notification_registrations" USING btree ("updated_at");
  CREATE INDEX "notification_registrations_created_at_idx" ON "notification_registrations" USING btree ("created_at");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "notification_registrations" CASCADE;`)
}
