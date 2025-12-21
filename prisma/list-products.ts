import "dotenv/config";
import prisma from "../src/lib/prisma";

async function main() {
  console.log("Fetching products from database...\n");

  const products = await prisma.product.findMany({
    select: {
      id: true,
      name: true,
      imageUrl: true,
      priceCents: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  if (products.length === 0) {
    console.log("No products found in the database.");
    console.log("Run 'npm run db:seed' to add sample products.");
  } else {
    console.log(`Found ${products.length} product(s):\n`);
    console.log("─".repeat(100));
    products.forEach((product, index) => {
      console.log(`\n${index + 1}. Product ID: ${product.id}`);
      console.log(`   Name: ${product.name}`);
      console.log(`   Price: $${(product.priceCents / 100).toFixed(2)}`);
      console.log(`   Image URL: ${product.imageUrl || "(none)"}`);
    });
    console.log("\n" + "─".repeat(100));
  }
}

main()
  .catch((e) => {
    console.error("Error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

