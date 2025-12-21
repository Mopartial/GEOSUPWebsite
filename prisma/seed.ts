import "dotenv/config";
import prisma from "../src/lib/prisma";

async function main() {
  const products = [
    {
      name: "Energy-Saving Glass",
      description: "Advanced low-E coated glass for superior thermal insulation and energy efficiency. Perfect for modern architectural applications.",
      priceCents: 45000,
      imageUrl: "/jiamei rc/佳美科技节能玻璃介绍_page_01.png",
    },
    {
      name: "Healthy Board Products",
      description: "Premium health board materials with superior quality and environmental standards. Safe and sustainable for interior applications.",
      priceCents: 35000,
      imageUrl: "/jiamei rc/佳美健康板材产品手册2022_page_01.png",
    },
    {
      name: "Tempered Safety Glass",
      description: "High-strength tempered glass perfect for architectural and safety applications. Meets international safety standards.",
      priceCents: 28000,
      imageUrl: "/jiamei rc/佳美科技节能玻璃介绍_page_02.png",
    },
    {
      name: "Laminated Glass",
      description: "Impact-resistant laminated glass for enhanced security and sound insulation. Ideal for high-security applications.",
      priceCents: 52000,
      imageUrl: "/jiamei rc/佳美科技节能玻璃介绍_page_03.png",
    },
    {
      name: "Low-E Coated Glass",
      description: "Energy-efficient low-emissivity coated glass that reduces heat transfer and improves building energy performance.",
      priceCents: 48000,
      imageUrl: "/jiamei rc/佳美科技节能玻璃介绍_page_04.png",
    },
    {
      name: "Insulated Glass Unit (IGU)",
      description: "Double-glazed insulated glass units with argon fill for maximum thermal and acoustic performance.",
      priceCents: 65000,
      imageUrl: "/jiamei rc/佳美科技节能玻璃介绍_page_05.png",
    },
    {
      name: "Custom Architectural Glass",
      description: "Bespoke architectural glass solutions tailored to your specific project requirements and design specifications.",
      priceCents: 75000,
      imageUrl: "/jiamei rc/佳美科技集团介绍英文版）_page_10.png",
    },
    {
      name: "Curtain Wall Glass",
      description: "Premium curtain wall glass systems for modern building facades. High-performance and aesthetically pleasing.",
      priceCents: 85000,
      imageUrl: "/jiamei rc/佳美科技集团介绍英文版）_page_15.png",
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
