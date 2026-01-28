import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { uploadImage, deleteImage } from "@/lib/cloudinary/cloudinaryService";

function extractPublicId(url: string) {
  const parts = url.split("/");
  return parts[parts.length - 1].split(".")[0];
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id: idString } = await params;
    const id = parseInt(idString);
    const formData = await req.formData();

    const existing = await prisma.service.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ error: "No encontrado" }, { status: 404 });

    const name = (formData.get("name") as string) || existing.name;
    const description = (formData.get("description") as string) || existing.description;
    const price = formData.get("price") ? parseFloat(formData.get("price") as string) : existing.price;
    const cabanaIdsRaw = formData.get("cabanaIds") as string;
    
    let imageUrl = existing.images;
    const newImageFile = formData.get("images") as File | null;

    // Si hay imagen nueva, borrar anterior y subir
    if (newImageFile && newImageFile.size > 0) {
      await deleteImage(`iku/services/${extractPublicId(existing.images)}`);
      
      const bytes = await newImageFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const uploaded = await uploadImage(
        `data:${newImageFile.type};base64,${buffer.toString("base64")}`,
        "iku/services"
      );
      imageUrl = uploaded.url;
    }

    const updated = await prisma.service.update({
      where: { id },
      data: {
        name,
        description,
        price,
        images: imageUrl,
        cabanas: {
          set: cabanaIdsRaw ? JSON.parse(cabanaIdsRaw).map((id: number) => ({ id })) : undefined,
        },
      },
    });

    return NextResponse.json(updated);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const service = await prisma.service.findUnique({ where: { id: parseInt(id) } });

    if (service) {
      await deleteImage(`iku/services/${extractPublicId(service.images)}`);
      await prisma.service.delete({ where: { id: parseInt(id) } });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}