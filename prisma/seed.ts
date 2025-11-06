import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Replace with your actual Clerk user ID
  const clerkUserId = "user_xxxxxxxxxxxxx";

  // Create or find user
  const user = await prisma.user.upsert({
    where: { clerkUserId },
    update: {},
    create: {
      clerkUserId,
    },
  });

  console.log("User created:", user);

  // Create categories
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        userId: user.id,
        name: "Groceries",
        color: "#10b981",
        icon: "🛒",
      },
    }),
    prisma.category.create({
      data: {
        userId: user.id,
        name: "Transportation",
        color: "#3b82f6",
        icon: "🚗",
      },
    }),
    prisma.category.create({
      data: {
        userId: user.id,
        name: "Entertainment",
        color: "#f59e0b",
        icon: "🎬",
      },
    }),
    prisma.category.create({
      data: {
        userId: user.id,
        name: "Salary",
        color: "#10b981",
        icon: "💰",
      },
    }),
    prisma.category.create({
      data: {
        userId: user.id,
        name: "Utilities",
        color: "#ef4444",
        icon: "💡",
      },
    }),
  ]);

  console.log("Categories created:", categories.length);

  // Create sample transactions
  const transactions = await Promise.all([
    prisma.transaction.create({
      data: {
        userId: user.id,
        amount: 5000,
        type: "income",
        category: "Salary",
        note: "Monthly salary",
        date: new Date("2024-01-01"),
      },
    }),
    prisma.transaction.create({
      data: {
        userId: user.id,
        amount: 150,
        type: "expense",
        category: "Groceries",
        note: "Weekly shopping",
        date: new Date("2024-01-05"),
      },
    }),
    prisma.transaction.create({
      data: {
        userId: user.id,
        amount: 50,
        type: "expense",
        category: "Transportation",
        note: "Gas",
        date: new Date("2024-01-07"),
      },
    }),
    prisma.transaction.create({
      data: {
        userId: user.id,
        amount: 30,
        type: "expense",
        category: "Entertainment",
        note: "Movie tickets",
        date: new Date("2024-01-10"),
      },
    }),
    prisma.transaction.create({
      data: {
        userId: user.id,
        amount: 120,
        type: "expense",
        category: "Utilities",
        note: "Electricity bill",
        date: new Date("2024-01-15"),
      },
    }),
  ]);

  console.log("Transactions created:", transactions.length);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
