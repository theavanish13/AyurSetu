import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding baseline database initialization...");

  // Health check record
  await prisma.systemHealth.upsert({
    where: { service: "core-database" },
    update: {
      status: "UP",
      lastCheckedAt: new Date(),
    },
    create: {
      service: "core-database",
      status: "UP",
      lastCheckedAt: new Date(),
      metadata: { initializedAt: new Date().toISOString() },
    },
  });

  console.log("Database connectivity baseline seed completed.");
}

main()
  .catch((e) => {
    console.error("Error during database seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
