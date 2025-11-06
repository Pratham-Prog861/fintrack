import { NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    console.log("GET /api/transactions called");
    const user = await currentUser();
    console.log("User:", user?.id);

    if (!user) {
      console.log("No user found");
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const dbUser = await prisma.user.findUnique({
      where: { clerkUserId: user.id },
    });
    console.log("DB User:", dbUser?.id);

    if (!dbUser) {
      console.log("Creating new user in database");
      const newUser = await prisma.user.create({
        data: { clerkUserId: user.id },
      });
      console.log("New user created:", newUser.id);
      return NextResponse.json([]);
    }

    const transactions = await prisma.transaction.findMany({
      where: { userId: dbUser.id },
      orderBy: { date: "desc" },
    });
    console.log("Transactions found:", transactions.length);

    return NextResponse.json(transactions);
  } catch (error) {
    console.error("Error fetching transactions:", error);
    return NextResponse.json(
      { error: "Failed to fetch transactions" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const dbUser = await prisma.user.findUnique({
      where: { clerkUserId: user.id },
    });

    if (!dbUser) {
      const newUser = await prisma.user.create({
        data: { clerkUserId: user.id },
      });

      const body = await req.json();
      const transaction = await prisma.transaction.create({
        data: {
          ...body,
          userId: newUser.id,
          date: new Date(body.date),
        },
      });

      return NextResponse.json(transaction);
    }

    const body = await req.json();
    const transaction = await prisma.transaction.create({
      data: {
        ...body,
        userId: dbUser.id,
        date: new Date(body.date),
      },
    });

    return NextResponse.json(transaction);
  } catch (error) {
    console.error("Error creating transaction:", error);
    return NextResponse.json(
      { error: "Failed to create transaction" },
      { status: 500 }
    );
  }
}
