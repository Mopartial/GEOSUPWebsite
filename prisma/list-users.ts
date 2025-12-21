import "dotenv/config";
import prisma from "../src/lib/prisma";

async function main() {
  console.log("Fetching users from database...\n");
  
  const users = await prisma.user.findMany({
    select: {
      id: true,
      email: true,
      name: true,
      emailVerified: true,
      createdAt: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  if (users.length === 0) {
    console.log("No users found in the database.");
    console.log("Register a new account at http://localhost:3000/login");
  } else {
    console.log(`Found ${users.length} user(s):\n`);
    console.log("─".repeat(80));
    users.forEach((user, index) => {
      console.log(`\n${index + 1}. User ID: ${user.id}`);
      console.log(`   Email: ${user.email}`);
      console.log(`   Name: ${user.name || "(not set)"}`);
      console.log(`   Email Verified: ${user.emailVerified ? "Yes" : "No"}`);
      console.log(`   Created: ${user.createdAt.toLocaleString()}`);
    });
    console.log("\n" + "─".repeat(80));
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

