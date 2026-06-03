const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const result = await prisma.article.deleteMany({});
  console.log(`Berhasil menghapus ${result.count} artikel.`);
}

main().catch(console.error).finally(() => prisma.$disconnect());
