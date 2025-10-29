import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp } from "drizzle-orm/pg-core";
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

export const insertPlanoSchema = createInsertSchema(planos).omit({
  id: true,
});

export const insertPagamentoSchema = createInsertSchema(pagamentos).omit({
  id: true,
  criadoEm: true,
});

export type Plano = typeof planos.$inferSelect;
export type InsertPlano = z.infer<typeof insertPlanoSchema>;
export type Pagamento = typeof pagamentos.$inferSelect;
export type InsertPagamento = z.infer<typeof insertPagamentoSchema>;
