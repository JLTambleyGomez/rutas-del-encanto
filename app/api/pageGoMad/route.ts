//api/page
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const pageGoMad = await prisma.pageGoMad.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(pageGoMad, { status: 200 });
  } catch (error) {
    console.error("🔥 Error al obtener pageGoMad:", error);
    return NextResponse.json(
      { error: "Error fetching banners" },
      { status: 500 }
    );
  }
}