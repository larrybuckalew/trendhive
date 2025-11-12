import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.product.createMany({
    data: [
      {
        name: 'Viral Sneaker Trend',
        description: 'The hottest sneakers everyone is talking about',
        price: 129.99,
        category: 'Fashion',
        stock: 50,
        imageUrl: 'https://via.placeholder.com/300x200?text=Sneakers'
      },
      {
        name: 'Glow-in-the-Dark Accessories',
        description: 'Light up your style with these trending accessories',
        price: 24.99,
        category: 'Accessories',
        stock: 100,
        imageUrl: 'https://via.placeholder.com/300x200?text=Glow+Accessories'
      },
      {
        name: 'AI-Powered Gadget',
        description: 'Latest tech fad that\'s going viral',
        price: 199.99,
        category: 'Tech',
        stock: 25,
        imageUrl: 'https://via.placeholder.com/300x200?text=AI+Gadget'
      },
      {
        name: 'Eco-Friendly Water Bottle',
        description: 'Sustainable and stylish hydration',
        price: 34.99,
        category: 'Lifestyle',
        stock: 75,
        imageUrl: 'https://via.placeholder.com/300x200?text=Water+Bottle'
      }
    ]
  })
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })