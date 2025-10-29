// Reference: javascript_database blueprint integration - adapted for BlueFit schema
import { planos, pagamentos, adminUsers, type Plano, type Pagamento, type AdminUser, type InsertPlano, type InsertPagamento, type InsertAdminUser } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Plans operations
  getAllPlanos(): Promise<Plano[]>;
  getPlano(id: string): Promise<Plano | undefined>;
  createPlano(plano: InsertPlano): Promise<Plano>;
  updatePlano(id: string, plano: Partial<InsertPlano>): Promise<Plano | undefined>;
  deletePlano(id: string): Promise<boolean>;
  
  // Payments operations
  createPagamento(pagamento: InsertPagamento): Promise<Pagamento>;
  getPagamento(id: string): Promise<Pagamento | undefined>;
  getAllPagamentos(): Promise<Pagamento[]>;
  updatePagamentoStatus(id: string, status: string): Promise<Pagamento | undefined>;
  
  // Admin operations
  getAdminByUsername(username: string): Promise<AdminUser | undefined>;
  createAdmin(admin: InsertAdminUser): Promise<AdminUser>;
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

  async updatePlano(id: string, updateData: Partial<InsertPlano>): Promise<Plano | undefined> {
    const [plano] = await db
      .update(planos)
      .set(updateData)
      .where(eq(planos.id, id))
      .returning();
    return plano || undefined;
  }

  async deletePlano(id: string): Promise<boolean> {
    const result = await db.delete(planos).where(eq(planos.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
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

  async getAllPagamentos(): Promise<Pagamento[]> {
    return await db.select().from(pagamentos).orderBy(desc(pagamentos.criadoEm));
  }

  async updatePagamentoStatus(id: string, status: string): Promise<Pagamento | undefined> {
    const [pagamento] = await db
      .update(pagamentos)
      .set({ status })
      .where(eq(pagamentos.id, id))
      .returning();
    return pagamento || undefined;
  }

  // Admin operations
  async getAdminByUsername(username: string): Promise<AdminUser | undefined> {
    const [admin] = await db.select().from(adminUsers).where(eq(adminUsers.username, username));
    return admin || undefined;
  }

  async createAdmin(insertAdmin: InsertAdminUser): Promise<AdminUser> {
    const [admin] = await db
      .insert(adminUsers)
      .values(insertAdmin)
      .returning();
    return admin;
  }
}

export const storage = new DatabaseStorage();
