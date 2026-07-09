import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { uploadImage, deleteImage } from "@/lib/cloudinary/cloudinaryService";

function extractPublicId(url: string | null) {
  if (!url) return null;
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

    const existing = await prisma.service.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ error: "No encontrado" }, { status: 404 });

    const name = (formData.get("name") as string) || existing.name;
    const description = (formData.get("description") as string) || existing.description;
    const category = (formData.get("category") as string) || existing.category;
    const active = formData.has("active") ? formData.get("active") === "true" : existing.active;
    
    const slug = name !== existing.name ? slugify(name) : existing.slug;

    let imageUrl = existing.image;
    const newImageFile = formData.get("image") as File | null;

    if (newImageFile && newImageFile.size > 0) {
      // Borrar imagen anterior si existía
      const oldPublicId = extractPublicId(existing.image);
      if (oldPublicId) {
        await deleteImage(`encanto/services/${oldPublicId}`);
      }
      
      const bytes = await newImageFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const uploaded = await uploadImage(
        `data:${newImageFile.type};base64,${buffer.toString("base64")}`,
        "encanto/services"
      );
      imageUrl = uploaded.url;
    }

    const updated = await prisma.service.update({
      where: { id },
      data: {
        name,
        slug,
        description,
        category,
        active,
        image: imageUrl,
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
      const publicId = extractPublicId(service.image);
      if (publicId) {
        await deleteImage(`encanto/services/${publicId}`);
      }
      await prisma.service.delete({ where: { id: parseInt(id) } });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}