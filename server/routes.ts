import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Customers API
  app.get(api.customers.list.path, async (req, res) => {
    const customers = await storage.getCustomers();
    res.json(customers);
  });

  app.get(api.customers.get.path, async (req, res) => {
    const customer = await storage.getCustomer(Number(req.params.id));
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    res.json(customer);
  });

  app.post(api.customers.create.path, async (req, res) => {
    try {
      const input = api.customers.create.input.parse(req.body);
      const customer = await storage.createCustomer(input);
      res.status(201).json(customer);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.put(api.customers.update.path, async (req, res) => {
    try {
      const input = api.customers.update.input.parse(req.body);
      const customer = await storage.updateCustomer(Number(req.params.id), input);
      if (!customer) {
        return res.status(404).json({ message: 'Customer not found' });
      }
      res.json(customer);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.delete(api.customers.delete.path, async (req, res) => {
    await storage.deleteCustomer(Number(req.params.id));
    res.status(204).send();
  });

  // Services API
  app.get(api.services.list.path, async (req, res) => {
    const services = await storage.getServices();
    res.json(services);
  });

  app.post(api.services.create.path, async (req, res) => {
    const input = api.services.create.input.parse(req.body);
    const service = await storage.createService(input);
    res.status(201).json(service);
  });

  // Staff API
  app.get(api.staff.list.path, async (req, res) => {
    const staff = await storage.getStaff();
    res.json(staff);
  });

  app.post(api.staff.create.path, async (req, res) => {
    const input = api.staff.create.input.parse(req.body);
    const staffMember = await storage.createStaff(input);
    res.status(201).json(staffMember);
  });

  // Appointments API
  app.get(api.appointments.list.path, async (req, res) => {
    const appointments = await storage.getAppointments();
    res.json(appointments);
  });

  app.post(api.appointments.create.path, async (req, res) => {
    const input = api.appointments.create.input.parse(req.body);
    const appointment = await storage.createAppointment(input);
    res.status(201).json(appointment);
  });

  app.put(api.appointments.update.path, async (req, res) => {
    const input = api.appointments.update.input.parse(req.body);
    const appointment = await storage.updateAppointment(Number(req.params.id), input);
    res.json(appointment);
  });

  app.delete(api.appointments.delete.path, async (req, res) => {
    await storage.deleteAppointment(Number(req.params.id));
    res.status(204).send();
  });

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingCustomers = await storage.getCustomers();
  if (existingCustomers.length === 0) {
    // ... same seed logic as before + seed services and staff
    const [c1] = await Promise.all([
      storage.createCustomer({
        name: "Martinez Family",
        address: "1234 Oak Street, Miami, FL 33101",
        phone: "(305) 555-0123",
        email: "martinez@email.com",
        poolType: "Inground - Gunite",
        poolSize: "20,000 gallons",
        serviceDay: "Monday",
        serviceFrequency: "Weekly",
        lastService: "2025-01-02",
        nextService: "2025-01-09",
        status: "active",
        ratePerVisit: 150,
        gateCode: "1234",
        equipment: "Pentair VS pump, DE filter",
        notes: "Gate code: 1234. Dog in backyard."
      })
    ]);

    const [s1] = await Promise.all([
      storage.createService({
        name: "Pool Cleaning",
        description: "Full service cleaning and chemical balance",
        duration: 60,
        price: 150,
        active: true
      })
    ]);

    const [st1] = await Promise.all([
      storage.createStaff({
        name: "Chris King",
        email: "chris@poolpro.com",
        phone: "(305) 555-9999",
        role: "Technician",
        active: true
      })
    ]);

    await storage.createAppointment({
      customerId: c1.id,
      serviceId: s1.id,
      staffId: st1.id,
      date: "2026-01-10",
      startTime: "09:00:00",
      endTime: "10:00:00",
      status: "scheduled",
      notes: "First service of the month"
    });
  }
}
