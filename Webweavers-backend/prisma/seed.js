import { PrismaClient } from '@prisma/client';
import bcryptjs from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const password = await bcryptjs.hash('password123', 10);

  const users = [
    {
      email: 'fleet@example.com',
      fullName: 'John Fleet',
      password,
      role: 'FLEET_MANAGER',
    },
    {
      email: 'logistics@example.com',
      fullName: 'Alice Logistics',
      password,
      role: 'LOGISTICS_HEAD',
    },
    {
      email: 'operations@example.com',
      fullName: 'Bob Operations',
      password,
      role: 'OPERATIONS_LEAD',
    },
    {
      email: 'safety@example.com',
      fullName: 'Sarah Safety',
      password,
      role: 'SAFETY_OFFICER',
    },
    {
      email: 'finance@example.com',
      fullName: 'Frank Finance',
      password,
      role: 'FINANCIAL_ANALYST',
    },
  ];

  console.log('Seeding users...');

  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: user,
    });
  }

  console.log('Seed completed successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
