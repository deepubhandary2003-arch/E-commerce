import { pgTable, uuid, integer, timestamp, varchar } from "drizzle-orm/pg-core";

export const orders = pgTable("orders", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull(),
  totalAmount: integer("total_amount").notNull(),
  status: varchar("status", { length: 20 }).default("PLACED"),
  createdAt: timestamp("created_at").defaultNow(),
});
