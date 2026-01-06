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
  lastService: text("last_service").notNull(),
  nextService: text("next_service").notNull(),
  status: text("status").notNull().default("active"),
  ratePerVisit: integer("rate_per_visit").notNull(),
  gateCode: text("gate_code").notNull(),
  equipment: text("equipment").notNull(),
  notes: text("notes").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const staff = pgTable("staff", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull(), // technician, admin
  phone: text("phone").notNull(),
  active: boolean("active").default(true),
});

export const services = pgTable("services", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: integer("price").notNull(),
  duration: integer("duration").notNull(), // in minutes
});

export const appointments = pgTable("appointments", {
  id: serial("id").primaryKey(),
  customerId: integer("customer_id").notNull(),
  staffId: integer("staff_id").notNull(),
  serviceId: integer("service_id").notNull(),
  startTime: timestamp("start_time").notNull(),
  endTime: timestamp("end_time").notNull(),
  status: text("status").notNull().default("scheduled"), // scheduled, completed, cancelled
  notes: text("notes"),
});

// === BASE SCHEMAS ===
export const insertCustomerSchema = createInsertSchema(customers).omit({ id: true, createdAt: true });
export const insertStaffSchema = createInsertSchema(staff).omit({ id: true });
export const insertServiceSchema = createInsertSchema(services).omit({ id: true });
export const insertAppointmentSchema = createInsertSchema(appointments).omit({ id: true });

// === EXPLICIT API CONTRACT TYPES ===
export type Customer = typeof customers.$inferSelect;
export type Staff = typeof staff.$inferSelect;
export type Service = typeof services.$inferSelect;
export type Appointment = typeof appointments.$inferSelect;

export type CreateCustomerRequest = z.infer<typeof insertCustomerSchema>;
export type UpdateCustomerRequest = Partial<CreateCustomerRequest>;

export type CreateStaffRequest = z.infer<typeof insertStaffSchema>;
export type UpdateStaffRequest = Partial<CreateStaffRequest>;

export type CreateServiceRequest = z.infer<typeof insertServiceSchema>;
export type UpdateServiceRequest = Partial<CreateServiceRequest>;

export type CreateAppointmentRequest = z.infer<typeof insertAppointmentSchema>;
export type UpdateAppointmentRequest = Partial<CreateAppointmentRequest>;
