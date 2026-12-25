import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const globalForWaitlist = globalThis as unknown as {
  waitlistPrisma?: PrismaClient;
};

function createClient(): PrismaClient {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not set, the waitlist module cannot reach the database.",
    );
  }
  return new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
}

export const prisma: PrismaClient =
  globalForWaitlist.waitlistPrisma ?? createClient();

if (process.env.NODE_ENV !== "production") {
  globalForWaitlist.waitlistPrisma = prisma;
}
