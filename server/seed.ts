import { db } from "./db";
import { planos } from "@shared/schema";
import { sql } from "drizzle-orm";

async function seed() {
  console.log("🌱 Seeding database...");

  try {
    // Clear existing data
    await db.delete(planos);
    
    // Insert BlueFit plans
    const planosData = [
      {
        nome: "Plano Musculação Premium",
        tipo: "musculação",
        descricao: "Acesso completo à área de musculação com equipamentos de última geração. Acompanhamento personalizado com personal trainers qualificados e avaliação física mensal.",
        preco: "149.90",
        duracaoMeses: 1,
      },
      {
        nome: "Plano Lutas Completo",
        tipo: "lutas",
        descricao: "Treine boxe, muay thai, jiu-jitsu e MMA com instrutores experientes. Inclui todas as aulas de lutas, equipamentos de proteção e acesso à área de musculação.",
        preco: "179.90",
        duracaoMeses: 1,
      },
    ];

    const insertedPlanos = await db.insert(planos).values(planosData).returning();
    
    console.log(`✅ Successfully seeded ${insertedPlanos.length} plans`);
    insertedPlanos.forEach((plano) => {
      console.log(`   - ${plano.nome} (${plano.tipo}) - R$ ${plano.preco}`);
    });
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }
}

seed()
  .then(() => {
    console.log("✨ Seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Failed to seed:", error);
    process.exit(1);
  });
