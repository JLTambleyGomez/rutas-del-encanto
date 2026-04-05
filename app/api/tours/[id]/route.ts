import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { uploadImage, deleteImage } from "@/lib/cloudinary/cloudinaryService";

function extractPublicId(url: string) {
  const parts = url.split("/");
  return parts[parts.length - 1].split(".")[0];
}

const slugify = (text: string) => 
  text.toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, "-").replace(/[^\w-]+/g, "");

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id: idString } = await params;
    const id = parseInt(idString);
    const formData = await req.formData();

    const existing = await prisma.tour.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ error: "Tour no encontrado" }, { status: 404 });

    const name = (formData.get("name") as string) || existing.name;
    const slug = name !== existing.name ? slugify(name) : existing.slug;
    
    // Datos básicos
    const data: any = {
      name,
      slug,
      description: (formData.get("description") as string) || existing.description,
      price: formData.has("price") ? parseFloat(formData.get("price") as string) : existing.price,
      duration: (formData.get("duration") as string) || existing.duration,
      location: (formData.get("location") as string) || existing.location,
      active: formData.has("active") ? formData.get("active") === "true" : existing.active,
    };

    // Actualizar arrays de strings
    if (formData.has("included")) data.included = JSON.parse(formData.get("included") as string);
    if (formData.has("notIncluded")) data.notIncluded = JSON.parse(formData.get("notIncluded") as string);

    // Gestión de imágenes (lógica de "mantener" y "borrar")
    const toKeepRaw = formData.get("toKeep") as string;
    const toKeep: string[] = toKeepRaw ? JSON.parse(toKeepRaw) : existing.images;
    
    const imagesToRemove = existing.images.filter(url => !toKeep.includes(url));
    for (const url of imagesToRemove) {
      await deleteImage(`encanto/tours/${extractPublicId(url)}`);
    }

    const newFiles = formData.getAll("images") as File[];
    const bytesPromises = newFiles.map(async (file) => {
        if (file.size === 0) return null;
        const bytes = await file.arrayBuffer();
        return uploadImage(`data:${file.type};base64,${Buffer.from(bytes).toString("base64")}`, "encanto/tours");
    });
    
    const uploadedResults = await Promise.all(bytesPromises);
    const newUrls = uploadedResults.filter(r => r !== null).map(r => r!.url);

    data.images = [...toKeep, ...newUrls];

    const updated = await prisma.tour.update({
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
    const tour = await prisma.tour.findUnique({ where: { id: parseInt(id) } });

    if (tour) {
      for (const url of tour.images) {
        await deleteImage(`encanto/tours/${extractPublicId(url)}`);
      }
      await prisma.tour.delete({ where: { id: parseInt(id) } });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}