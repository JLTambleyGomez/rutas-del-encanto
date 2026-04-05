import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { uploadImage } from "@/lib/cloudinary/cloudinaryService";

// Helper para Cloudinary
const uploadIfFile = async (file: File | null, folder: string) => {
  if (!file || !(file instanceof File) || file.size === 0) return null;
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  return await uploadImage(
    `data:${file.type};base64,${buffer.toString("base64")}`,
    folder
  );
};

const slugify = (text: string) => 
  text.toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, "-").replace(/[^\w-]+/g, "");

export async function GET() {
  try {
    const services = await prisma.service.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json(services);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const name = formData.get("name") as string;
    const description = formData.get("description") as string;
    const category = formData.get("category") as string;
    const active = formData.get("active") === "true";
    const imageFile = formData.get("image") as File | null;

    // Subida a Cloudinary en carpeta de la agencia
    const uploaded = await uploadIfFile(imageFile, "encanto/services");

    const newService = await prisma.service.create({
      data: {
        name,
        description,
        category,
        active,
        slug: slugify(name),
        image: uploaded?.url || null,
      },
    });

    return NextResponse.json(newService, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}