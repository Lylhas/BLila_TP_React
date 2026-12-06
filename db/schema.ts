import { boolean, pgTable, serial, text } from "drizzle-orm/pg-core";

export const kabbales = pgTable("kabbales", {
  id: serial().primaryKey(),
  nom: text().notNull(),
  type: text().notNull(),
  image: text().notNull().default(""),
  estInitie: boolean("est_initie").notNull().default(false),
});
