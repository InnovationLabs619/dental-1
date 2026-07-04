import { PrismaClient, Role } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  const hashedPassword = await bcrypt.hash('admin123', 10)
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@tarundental.com' },
    update: {},
    create: {
      email: 'admin@tarundental.com',
      name: 'Admin User',
      password: hashedPassword,
      role: Role.ADMIN,
    },
  })

  console.log({ admin })

  // Seed Treatments
  const treatments = [
    {
      name: 'Dental Implants',
      slug: 'dental-implants',
      description: 'Permanent solution for missing teeth that look and feel natural.',
      priceRange: '$1000 - $3000',
    },
    {
      name: 'Root Canal',
      slug: 'root-canal',
      description: 'Save your natural tooth from extraction with our painless root canal treatment.',
      priceRange: '$300 - $800',
    },
    {
      name: 'Smile Makeover',
      slug: 'smile-makeover',
      description: 'Complete transformation of your smile using veneers, whitening, and more.',
      priceRange: '$2000 - $5000',
    }
  ]

  for (const treatment of treatments) {
    await prisma.treatment.upsert({
      where: { slug: treatment.slug },
      update: {},
      create: treatment,
    })
  }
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
