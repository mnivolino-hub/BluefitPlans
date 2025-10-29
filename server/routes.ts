import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPlanoSchema, insertPagamentoSchema, loginSchema } from "@shared/schema";
import { hashPassword, verifyPassword, requireAdmin, loadAdmin } from "./auth";
import { z } from "zod";
import "./types";

// Mock PIX code generator - generates a BR Code format string
function generateMockPixCode(valor: string, planoNome: string): string {
  // Simplified mock PIX code - in production this would use a real PIX API
  const timestamp = Date.now();
  const baseCode = `00020126580014br.gov.bcb.pix0136${timestamp}520400005303986540${valor}5802BR5925BLUEFIT ACADEMIA LTDA6009SAO PAULO62070503***6304`;
  
  // Generate a checksum-like suffix
  const checksum = baseCode.length.toString().padStart(4, '0');
  return baseCode + checksum;
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Apply admin loader middleware to all routes
  app.use(loadAdmin);

  // Public routes
  // GET /api/planos - List all plans
  app.get("/api/planos", async (_req, res) => {
    try {
      const planos = await storage.getAllPlanos();
      res.json(planos);
    } catch (error) {
      console.error("Error fetching planos:", error);
      res.status(500).json({ error: "Failed to fetch plans" });
    }
  });

  // POST /api/pix - Generate PIX code and register payment
  app.post("/api/pix", async (req, res) => {
    try {
      const { planoId } = req.body;

      if (!planoId) {
        return res.status(400).json({ error: "planoId is required" });
      }

      // Get the plan details
      const plano = await storage.getPlano(planoId);
      if (!plano) {
        return res.status(404).json({ error: "Plan not found" });
      }

      // Generate mock PIX code
      const pixCode = generateMockPixCode(plano.preco, plano.nome);

      // Create payment record
      const pagamentoData = {
        planoId: plano.id,
        valor: plano.preco,
        metodo: "PIX",
        status: "pendente",
        pixCode,
      };

      const validatedData = insertPagamentoSchema.parse(pagamentoData);
      const pagamento = await storage.createPagamento(validatedData);

      res.json({
        code: pixCode,
        pagamento,
      });
    } catch (error) {
      console.error("Error generating PIX code:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid payment data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to generate PIX code" });
    }
  });

  // Admin authentication routes
  // POST /api/admin/login
  app.post("/api/admin/login", async (req, res) => {
    try {
      const { username, password } = loginSchema.parse(req.body);

      const admin = await storage.getAdminByUsername(username);
      if (!admin) {
        return res.status(401).json({ error: "Credenciais inválidas" });
      }

      const isValid = await verifyPassword(password, admin.password);
      if (!isValid) {
        return res.status(401).json({ error: "Credenciais inválidas" });
      }

      req.session!.adminId = admin.id;
      req.session!.adminUsername = admin.username;

      res.json({
        id: admin.id,
        username: admin.username,
      });
    } catch (error) {
      console.error("Login error:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid login data" });
      }
      res.status(500).json({ error: "Login failed" });
    }
  });

  // POST /api/admin/logout
  app.post("/api/admin/logout", (req, res) => {
    req.session?.destroy((err: Error | null) => {
      if (err) {
        return res.status(500).json({ error: "Logout failed" });
      }
      res.json({ success: true });
    });
  });

  // GET /api/admin/me
  app.get("/api/admin/me", (req, res) => {
    if (!req.admin) {
      return res.status(401).json({ error: "Not authenticated" });
    }
    res.json({
      id: req.admin.id,
      username: req.admin.username,
    });
  });

  // Protected admin routes
  // GET /api/admin/planos - Get all plans (admin)
  app.get("/api/admin/planos", requireAdmin, async (_req, res) => {
    try {
      const planos = await storage.getAllPlanos();
      res.json(planos);
    } catch (error) {
      console.error("Error fetching planos:", error);
      res.status(500).json({ error: "Failed to fetch plans" });
    }
  });

  // POST /api/admin/planos - Create new plan
  app.post("/api/admin/planos", requireAdmin, async (req, res) => {
    try {
      const planoData = insertPlanoSchema.parse(req.body);
      const plano = await storage.createPlano(planoData);
      res.json(plano);
    } catch (error) {
      console.error("Error creating plano:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid plan data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create plan" });
    }
  });

  // PUT /api/admin/planos/:id - Update plan
  app.put("/api/admin/planos/:id", requireAdmin, async (req, res) => {
    try {
      const { id } = req.params;
      const planoData = insertPlanoSchema.partial().parse(req.body);
      const plano = await storage.updatePlano(id, planoData);
      
      if (!plano) {
        return res.status(404).json({ error: "Plan not found" });
      }
      
      res.json(plano);
    } catch (error) {
      console.error("Error updating plano:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid plan data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update plan" });
    }
  });

  // DELETE /api/admin/planos/:id - Delete plan
  app.delete("/api/admin/planos/:id", requireAdmin, async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.deletePlano(id);
      
      if (!success) {
        return res.status(404).json({ error: "Plan not found" });
      }
      
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting plano:", error);
      res.status(500).json({ error: "Failed to delete plan" });
    }
  });

  // GET /api/admin/pagamentos - Get all payments
  app.get("/api/admin/pagamentos", requireAdmin, async (_req, res) => {
    try {
      const pagamentos = await storage.getAllPagamentos();
      res.json(pagamentos);
    } catch (error) {
      console.error("Error fetching pagamentos:", error);
      res.status(500).json({ error: "Failed to fetch payments" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
