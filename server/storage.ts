// Reference: javascript_database blueprint integration - adapted for BlueFit schema
import { planos, pagamentos, type Plano, type Pagamento, type InsertPlano, type InsertPagamento } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Plans operations
  getAllPlanos(): Promise<Plano[]>;
  getPlano(id: string): Promise<Plano | undefined>;
  createPlano(plano: InsertPlano): Promise<Plano>;
  
  // Payments operations
  createPagamento(pagamento: InsertPagamento): Promise<Pagamento>;
  getPagamento(id: string): Promise<Pagamento | undefined>;
  updatePagamentoStatus(id: string, status: string): Promise<Pagamento | undefined>;
}

export class DatabaseStorage implements IStorage {
  // Plans operations
  async getAllPlanos(): Promise<Plano[]> {
    return await db.select().from(planos);
  }

  async getPlano(id: string): Promise<Plano | undefined> {
    const [plano] = await db.select().from(planos).where(eq(planos.id, id));
    return plano || undefined;
  }

  async createPlano(insertPlano: InsertPlano): Promise<Plano> {
    const [plano] = await db
      .insert(planos)
      .values(insertPlano)
      .returning();
    return plano;
  }

  // Payments operations
  async createPagamento(insertPagamento: InsertPagamento): Promise<Pagamento> {
    const [pagamento] = await db
      .insert(pagamentos)
      .values(insertPagamento)
      .returning();
    return pagamento;
  }

  async getPagamento(id: string): Promise<Pagamento | undefined> {
    const [pagamento] = await db.select().from(pagamentos).where(eq(pagamentos.id, id));
    return pagamento || undefined;
  }

  async updatePagamentoStatus(id: string, status: string): Promise<Pagamento | undefined> {
    const [pagamento] = await db
      .update(pagamentos)
      .set({ status })
      .where(eq(pagamentos.id, id))
      .returning();
    return pagamento || undefined;
  }
}

export const storage = new DatabaseStorage();
