import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const planos = pgTable("planos", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  nome: text("nome").notNull(),
  tipo: text("tipo").notNull(), // "musculação" | "lutas"
  descricao: text("descricao").notNull(),
  preco: decimal("preco", { precision: 10, scale: 2 }).notNull(),
  duracaoMeses: integer("duracao_meses").notNull(),
});

export const pagamentos = pgTable("pagamentos", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  planoId: varchar("plano_id").notNull().references(() => planos.id),
  valor: decimal("valor", { precision: 10, scale: 2 }).notNull(),
  metodo: text("metodo").notNull().default("PIX"),
  status: text("status").notNull().default("pendente"), // "pendente" | "confirmado"
  pixCode: text("pix_code"),
  criadoEm: timestamp("criado_em").notNull().defaultNow(),
});

export const adminUsers = pgTable("admin_users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(), // hashed
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertPlanoSchema = createInsertSchema(planos).omit({
  id: true,
});

export const insertPagamentoSchema = createInsertSchema(pagamentos).omit({
  id: true,
  criadoEm: true,
});

export const insertAdminUserSchema = createInsertSchema(adminUsers).omit({
  id: true,
  createdAt: true,
});

export const loginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});

export type Plano = typeof planos.$inferSelect;
export type InsertPlano = z.infer<typeof insertPlanoSchema>;
export type Pagamento = typeof pagamentos.$inferSelect;
export type InsertPagamento = z.infer<typeof insertPagamentoSchema>;
export type AdminUser = typeof adminUsers.$inferSelect;
export type InsertAdminUser = z.infer<typeof insertAdminUserSchema>;
