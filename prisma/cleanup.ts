import "dotenv/config";
import prisma from "../src/lib/prisma";

async function main() {
  console.log("Updating products with remote images to use local catalog images...");

  // Update products with Unsplash images to use local catalog images
  const remoteImageProducts = await prisma.product.findMany({
    where: {
      imageUrl: {
        startsWith: "https://",
      },
    },
  });

  if (remoteImageProducts.length > 0) {
    // Map of old remote images to new local images
    const imageMapping: Record<string, string> = {
      "https://images.unsplash.com/photo-1528701800489-20be9ee1e0e2?w=800&q=80&auto=format&fit=crop":
        "/jiamei rc/佳美科技节能玻璃介绍_page_02.png",
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&q=80&auto=format&fit=crop":
        "/jiamei rc/佳美健康板材产品手册2022_page_01.png",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80&auto=format&fit=crop":
        "/jiamei rc/佳美科技节能玻璃介绍_page_03.png",
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=800&q=80&auto=format&fit=crop":
        "/jiamei rc/佳美科技集团介绍英文版）_page_10.png",
    };

    let updatedCount = 0;
    for (const product of remoteImageProducts) {
      const newImageUrl = imageMapping[product.imageUrl!] || "/jiamei rc/佳美科技节能玻璃介绍_page_01.png";
      await prisma.product.update({
        where: { id: product.id },
        data: { imageUrl: newImageUrl },
      });
      updatedCount++;
    }

    console.log(`Updated ${updatedCount} products with local catalog images`);
  }

  // Update products without images to use default catalog images
  const productsWithoutImages = await prisma.product.findMany({
    where: {
      OR: [
        { imageUrl: null },
        { imageUrl: "" },
      ],
    },
  });

  if (productsWithoutImages.length > 0) {
    const defaultImages = [
      "/jiamei rc/佳美科技节能玻璃介绍_page_01.png",
      "/jiamei rc/佳美健康板材产品手册2022_page_01.png",
      "/jiamei rc/佳美科技集团介绍英文版）_page_01.png",
    ];

    for (let i = 0; i < productsWithoutImages.length; i++) {
      const product = productsWithoutImages[i];
      const defaultImage = defaultImages[i % defaultImages.length];
      await prisma.product.update({
        where: { id: product.id },
        data: { imageUrl: defaultImage },
      });
    }

    console.log(`Updated ${productsWithoutImages.length} products without images`);
  }

  console.log("Cleanup completed successfully!");
}

main()
  .catch((e) => {
    console.error("Error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

