import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { uploadImage } from "@/lib/cloudinary/cloudinaryService";

/**
 * Helper consistente con tu lógica de Banners
 */
const uploadIfFile = async (file: File | null, folder: string) => {
  try {
    if (!file || !(file instanceof File) || file.size === 0) return null;
    if (!file.type.startsWith("image/")) return null;

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    return await uploadImage(
      `data:${file.type};base64,${buffer.toString("base64")}`,
      folder
    );
  } catch (err) {
    console.error("❌ Error uploading file:", err);
    return null;
  }
};

// GET - Listar todas las cabañas
export async function GET() {
  try {
    const cabanas = await prisma.cabana.findMany({
      orderBy: { id: "asc" },
    });
    return NextResponse.json(cabanas);
  } catch (error) {
    console.error("🔥 Error GET /api/cabins:", error);
    return NextResponse.json({ error: "Error fetching cabins" }, { status: 500 });
  }
}

// POST - Crear una nueva cabaña
export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();

    // Extraer campos de texto/números
    const name = form.get("name") as string;
    const description = form.get("description") as string;
    const capacity = parseInt(form.get("capacity") as string);
    const pricePerNight = parseFloat(form.get("pricePerNight") as string);

    if (!name || isNaN(capacity) || isNaN(pricePerNight)) {
      return NextResponse.json({ error: "Faltan campos obligatorios" }, { status: 400 });
    }

    // Obtener todas las imágenes del array 'images'
    const imageFiles = form.getAll("images") as File[];

    // Subir cada una a Cloudinary usando el helper de Base64
    const uploadPromises = imageFiles.map((file) => 
      uploadIfFile(file, "iku/cabanas")
    );
    
    const results = await Promise.all(uploadPromises);
    
    // Filtramos los nulos y nos quedamos solo con las URLs
    const imageUrls = results
      .filter((res) => res !== null)
      .map((res) => res!.url);

    // Crear en la base de datos
    const newCabana = await prisma.cabana.create({
      data: {
        name,
        description,
        capacity,
        pricePerNight,
        images: imageUrls,
        active: true, // Por defecto activas
      },
    });

    return NextResponse.json(newCabana, { status: 201 });

  } catch (error) {
    console.error("🔥 Error POST /api/cabins:", error);
    return NextResponse.json(
      { error: "Error creating cabana", detail: String(error) },
      { status: 500 }
    );
  }
}