import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===
export const customers = pgTable("customers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  address: text("address").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  poolType: text("pool_type").notNull(),
  poolSize: text("pool_size").notNull(),
  serviceDay: text("service_day").notNull(),
  serviceFrequency: text("service_frequency").notNull(),
  lastService: text("last_service").notNull(), // Using text for simplicity as per snippet, or could use date
  nextService: text("next_service").notNull(),
  status: text("status").notNull().default("active"),
  ratePerVisit: integer("rate_per_visit").notNull(),
  gateCode: text("gate_code").notNull(),
  equipment: text("equipment").notNull(),
  notes: text("notes").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// === BASE SCHEMAS ===
export const insertCustomerSchema = createInsertSchema(customers).omit({ id: true, createdAt: true });

// === EXPLICIT API CONTRACT TYPES ===
export type Customer = typeof customers.$inferSelect;
export type InsertCustomer = z.infer<typeof insertCustomerSchema>;

// Request types
export type CreateCustomerRequest = InsertCustomer;
export type UpdateCustomerRequest = Partial<InsertCustomer>;

// Response types
export type CustomerResponse = Customer;
export type CustomersListResponse = Customer[];
