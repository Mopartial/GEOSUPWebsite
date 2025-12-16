import "dotenv/config";
import prisma from "../src/lib/prisma";

async function main() {
  const products = [
    {
      name: "Minimalist Hoodie",
      description: "Soft organic cotton with a clean silhouette.",
      priceCents: 6900,
      imageUrl:
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&q=80&auto=format&fit=crop",
    },
    {
      name: "Everyday Sneakers",
      description: "Lightweight, breathable, and made for daily wear.",
      priceCents: 8400,
      imageUrl:
        "https://images.unsplash.com/photo-1528701800489-20be9ee1e0e2?w=800&q=80&auto=format&fit=crop",
    },
    {
      name: "Work Tote",
      description: "Durable canvas tote with padded laptop sleeve.",
      priceCents: 9800,
      imageUrl:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80&auto=format&fit=crop",
    },
    {
      name: "Studio Desk Lamp",
      description: "Matte finish, warm LED, and flexible arm.",
      priceCents: 5200,
      imageUrl:
        "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=800&q=80&auto=format&fit=crop",
    },
  ];

  await prisma.product.createMany({
    data: products,
    skipDuplicates: true,
  });

  console.log(`Seeded ${products.length} products`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

