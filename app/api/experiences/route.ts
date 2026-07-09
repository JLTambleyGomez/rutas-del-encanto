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

export async function GET() {
  try {
    const experiences = await prisma.experience.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(experiences);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    
    const name = formData.get("name") as string;
    const description = formData.get("description") as string;

    // Manejo de múltiples imágenes
    const imageFiles = formData.getAll("images") as File[];
    const uploadPromises = imageFiles.map((file) => uploadIfFile(file, "encanto/experiences"));
    const results = await Promise.all(uploadPromises);
    const imageUrls = results.filter((res) => res !== null).map((res) => res!.url);

    const newExperience = await prisma.experience.create({
      data: {
        name,
        description,
        images: imageUrls,
      },
    });

    return NextResponse.json(newExperience, { status: 201 });
  } catch (error: any) {
    console.error("❌ ERROR EN API/EXPERIENCES:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}