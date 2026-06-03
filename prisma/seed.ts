import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const hashedPassword = await bcrypt.hash('admin123', 10)
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@flux.com' },
    update: {},
    create: {
      email: 'admin@flux.com',
      name: 'Admin Flux',
      password: hashedPassword,
      role: 'ADMIN',
    },
  })
  
  console.log('Database berhasil disemai (seeded). Admin email:', admin.email)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
