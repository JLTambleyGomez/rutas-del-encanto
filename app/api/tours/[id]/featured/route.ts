import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(
  _: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idString } = await params;
    const id = parseInt(idString);

    const tour = await prisma.tour.findUnique({ where: { id } });
    if (!tour) {
      return NextResponse.json({ error: "Tour no encontrado" }, { status: 404 });
    }

    const newFeaturedStatus = !tour.featured;

    // Si vamos a marcar como destacado, desmarcamos todos los demás primero
    if (newFeaturedStatus) {
      await prisma.tour.updateMany({
        where: { featured: true },
        data: { featured: false },
      });
    }

    const updated = await prisma.tour.update({
      where: { id },
      data: { featured: newFeaturedStatus },
    });

    return NextResponse.json(updated);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
