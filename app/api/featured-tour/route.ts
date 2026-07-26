import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const featuredTour = await prisma.tour.findFirst({
      where: { featured: true, active: true },
    });

    if (!featuredTour) {
      return NextResponse.json(null, { status: 200 });
    }

    return NextResponse.json(featuredTour);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
