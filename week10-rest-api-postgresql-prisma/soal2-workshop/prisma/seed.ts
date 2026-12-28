import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const workshop = await prisma.workshop.upsert({
    where: { id: '11111111-1111-4111-8111-111111111111' },
    update: { name: 'Workshop Pengembangan REST API' },
    create: {
      id: '11111111-1111-4111-8111-111111111111',
      name: 'Workshop Pengembangan REST API',
    },
  });

  console.log('Workshop contoh tersedia:', workshop);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => prisma.$disconnect());
