import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPagamentoSchema } from "@shared/schema";
import { z } from "zod";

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

  const httpServer = createServer(app);
  return httpServer;
}
