import {
  mysqlTable,
  mysqlEnum,
  serial,
  varchar,
  text,
  timestamp,
} from "drizzle-orm/mysql-core";

export const serviceRequests = mysqlTable("service_requests", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  phone: varchar("phone", { length: 30 }).notNull(),
  email: varchar("email", { length: 320 }),
  service: mysqlEnum("service", ["towing", "mechanic", "not-sure"]).notNull(),
  zipCode: varchar("zip_code", { length: 5 }).notNull(),
  vehicle: varchar("vehicle", { length: 120 }),
  details: text("details").notNull(),
  status: mysqlEnum("status", ["new", "contacted", "closed"])
    .default("new")
    .notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type ServiceRequest = typeof serviceRequests.$inferSelect;
export type InsertServiceRequest = typeof serviceRequests.$inferInsert;
