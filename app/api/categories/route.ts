import { NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    console.log("GET /api/categories called");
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

    const categories = await prisma.category.findMany({
      where: { userId: dbUser.id },
      orderBy: { createdAt: "desc" },
    });
    console.log("Categories found:", categories.length);

    return NextResponse.json(categories);
  } catch (error) {
    console.error("Error fetching categories:", error);
    return NextResponse.json(
      { error: "Failed to fetch categories" },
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
      const category = await prisma.category.create({
        data: {
          ...body,
          userId: newUser.id,
        },
      });

      return NextResponse.json(category);
    }

    const body = await req.json();
    const category = await prisma.category.create({
      data: {
        ...body,
        userId: dbUser.id,
      },
    });

    return NextResponse.json(category);
  } catch (error) {
    console.error("Error creating category:", error);
    return NextResponse.json(
      { error: "Failed to create category" },
      { status: 500 }
    );
  }
}
