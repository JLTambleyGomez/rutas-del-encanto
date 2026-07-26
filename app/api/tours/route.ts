import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { uploadImage } from "@/lib/cloudinary/cloudinaryService";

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
    const tours = await prisma.tour.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(tours);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    
    const name = formData.get("name") as string;
    const description = formData.get("description") as string;
    const price = formData.has("price") ? parseFloat(formData.get("price") as string) : 0;
    const duration = formData.get("duration") as string;
    const location = formData.get("location") as string;
    
    // Procesar Arrays de strings enviados como JSON desde el cliente
    const included = JSON.parse(formData.get("included") as string || "[]");
    const notIncluded = JSON.parse(formData.get("notIncluded") as string || "[]");

    // Manejo de múltiples imágenes
    const imageFiles = formData.getAll("images") as File[];
    const uploadPromises = imageFiles.map((file) => uploadIfFile(file, "encanto/tours"));
    const results = await Promise.all(uploadPromises);
    const imageUrls = results.filter((res) => res !== null).map((res) => res!.url);

    const newTour = await prisma.tour.create({
      data: {
        name,
        slug: slugify(name),
        description,
        price,
        duration,
        location,
        included,
        notIncluded,
        images: imageUrls,
        active: true,
      },
    });


    return NextResponse.json(newTour, { status: 201 });
  } catch (error: any) {
    console.error("❌ ERROR EN API/TOURS:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}