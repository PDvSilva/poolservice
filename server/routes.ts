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

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingCustomers = await storage.getCustomers();
  if (existingCustomers.length === 0) {
    const today = new Date();
    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);
    const nextBiWeek = new Date(today);
    nextBiWeek.setDate(today.getDate() + 14);

    await storage.createCustomer({
      name: "Martinez Family",
      address: "1234 Oak Street, Miami, FL 33101",
      phone: "(305) 555-0123",
      email: "martinez@email.com",
      poolType: "Inground - Gunite",
      poolSize: "20,000 gallons",
      serviceDay: "Monday",
      serviceFrequency: "Weekly",
      lastService: "2025-01-02",
      nextService: nextWeek.toISOString().split('T')[0],
      status: "active",
      ratePerVisit: 150,
      gateCode: "1234",
      equipment: "Pentair VS pump, DE filter",
      notes: "Gate code: 1234. Dog in backyard."
    });

    await storage.createCustomer({
      name: "Thompson Residence",
      address: "5678 Palm Avenue, Miami, FL 33102",
      phone: "(305) 555-0456",
      email: "thompson@email.com",
      poolType: "Inground - Vinyl",
      poolSize: "25,000 gallons",
      serviceDay: "Wednesday",
      serviceFrequency: "Bi-Weekly",
      lastService: "2024-12-28",
      nextService: nextBiWeek.toISOString().split('T')[0],
      status: "active",
      ratePerVisit: 100,
      gateCode: "Side gate unlocked",
      equipment: "Hayward pump, cartridge filter",
      notes: "Pool heater needs inspection soon."
    });
    
    await storage.createCustomer({
      name: "Johnson Estate",
      address: "9012 Beach Blvd, Miami, FL 33103",
      phone: "(305) 555-0789",
      email: "johnson@email.com",
      poolType: "Inground - Fiberglass",
      poolSize: "30,000 gallons",
      serviceDay: "Friday",
      serviceFrequency: "Weekly",
      lastService: "2025-01-03",
      nextService: nextWeek.toISOString().split('T')[0],
      status: "active",
      ratePerVisit: 175,
      gateCode: "5678#",
      equipment: "Pentair pump, salt system",
      notes: "VIP client. Priority service."
    });
  }
}
