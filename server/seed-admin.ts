import { db } from "./db";
import { adminUsers } from "@shared/schema";
import { hashPassword } from "./auth";

async function seedAdmin() {
  console.log("🔐 Seeding admin user...");

  try {
    const username = "admin";
    const password = "admin123"; // Default password - should be changed in production
    
    const hashedPassword = await hashPassword(password);
    
    // Check if admin already exists
    const existingAdmin = await db.select().from(adminUsers).limit(1);
    
    if (existingAdmin.length > 0) {
      console.log("⚠️  Admin user already exists. Skipping...");
      return;
    }
    
    const [admin] = await db.insert(adminUsers).values({
      username,
      password: hashedPassword,
    }).returning();
    
    console.log(`✅ Admin user created successfully`);
    console.log(`   Username: ${username}`);
    console.log(`   Password: ${password}`);
    console.log(`   ⚠️  IMPORTANT: Change this password in production!`);
  } catch (error) {
    console.error("❌ Error seeding admin user:", error);
    throw error;
  }
}

seedAdmin()
  .then(() => {
    console.log("✨ Admin seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Failed to seed admin:", error);
    process.exit(1);
  });
