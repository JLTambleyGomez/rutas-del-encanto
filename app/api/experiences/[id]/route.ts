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

    const existing = await prisma.experience.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ error: "Experiencia no encontrada" }, { status: 404 });

    const data: any = {
      name: (formData.get("name") as string) || existing.name,
      description: (formData.get("description") as string) || existing.description,
    };

    // Gestión de imágenes: ¿Cuáles se quedan?
    const toKeepRaw = formData.get("toKeep") as string;
    const toKeep: string[] = toKeepRaw ? JSON.parse(toKeepRaw) : existing.images;
    
    // Eliminar de Cloudinary las que ya no están en la lista
    const imagesToRemove = existing.images.filter(url => !toKeep.includes(url));
    for (const url of imagesToRemove) {
      await deleteImage(`encanto/experiences/${extractPublicId(url)}`);
    }

    // Subir nuevas imágenes
    const newFiles = formData.getAll("images") as File[];
    const bytesPromises = newFiles.map(async (file) => {
        if (file.size === 0) return null;
        const bytes = await file.arrayBuffer();
        return uploadImage(`data:${file.type};base64,${Buffer.from(bytes).toString("base64")}`, "encanto/experiences");
    });
    
    const uploadedResults = await Promise.all(bytesPromises);
    const newUrls = uploadedResults.filter(r => r !== null).map(r => r!.url);

    data.images = [...toKeep, ...newUrls];

    const updated = await prisma.experience.update({
      where: { id },
      data
    });

    return NextResponse.json(updated);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const experience = await prisma.experience.findUnique({ where: { id: parseInt(id) } });

    if (experience) {
      for (const url of experience.images) {
        await deleteImage(`encanto/experiences/${extractPublicId(url)}`);
      }
      await prisma.experience.delete({ where: { id: parseInt(id) } });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}