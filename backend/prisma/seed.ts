import { PrismaClient, UserRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('demo123', 12);

  const farmer = await prisma.user.upsert({
    where: { email: 'yassine@agreon.ai' },
    update: {},
    create: {
      name: 'Yassine El Amrani',
      email: 'yassine@agreon.ai',
      password,
      role: UserRole.FARMER,
    },
  });

  const admin = await prisma.user.upsert({
    where: { email: 'admin@agreon.ai' },
    update: {},
    create: {
      name: 'Admin AGREON',
      email: 'admin@agreon.ai',
      password,
      role: UserRole.ADMIN,
    },
  });

  const farm = await prisma.farm.upsert({
    where: { id: '00000000-0000-0000-0000-000000000001' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000001',
      name: 'Green Valley Farm',
      location: 'Meknès, Morocco',
      description: 'Primary demo farm for AGREON platform',
      healthScore: 92,
      ownerId: farmer.id,
    },
  });

  console.log('Seed complete:', { farmer: farmer.email, admin: admin.email, farm: farm.name });
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
