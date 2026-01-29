import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { uploadImage, deleteImage } from "@/lib/cloudinary/cloudinaryService";

/**
 * Helper consistente con tu lógica de Banners:
 * Convierte el archivo a Base64 antes de subirlo.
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

// GET - Obtener una cabaña
export async function GET(_: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    const cabana = await prisma.cabana.findUnique({ where: { id: parseInt(id) } });
    if (!cabana) return NextResponse.json({ error: "No encontrada" }, { status: 404 });
    return NextResponse.json(cabana);
  } catch (error) {
    return NextResponse.json({ error: "Error fetching" }, { status: 500 });
  }
}

// PUT - Actualizar cabaña e imágenes
export async function PUT(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const { id: idString } = await context.params;
    const id = parseInt(idString);

    const existing = await prisma.cabana.findUnique({ where: { id } });
    if (!existing) return NextResponse.json({ error: "Cabana not found" }, { status: 404 });

    const form = await req.formData();
    
    // Extraer campos
    const name = (form.get("name") as string) ?? existing.name;
    const description = (form.get("description") as string) ?? existing.description;
    const capacity = parseInt(form.get("capacity") as string) || existing.capacity;
    const pricePerNight = parseFloat(form.get("pricePerNight") as string) || existing.pricePerNight;
    const active = form.get("active") as string === "on";

    // Manejo de Array de imágenes (toKeep son las que el usuario no borró)
    const toKeepRaw = form.get("toKeep") as string;
    const toKeep: string[] = toKeepRaw ? JSON.parse(toKeepRaw) : existing.images;
    
    // Nuevas imágenes enviadas
    const newFiles = form.getAll("images") as File[];

    // 1. Identificar y borrar de Cloudinary lo que se eliminó
    // Nota: Si tu modelo de Cabaña no guarda los public_id por separado, 
    // los extraemos de la URL como hacías antes.
    const imagesToRemove = existing.images.filter(imgUrl => !toKeep.includes(imgUrl));
    
    for (const url of imagesToRemove) {
      const parts = url.split("/");
      const publicId = parts[parts.length - 1].split(".")[0];
      // Ajusta el prefijo de la carpeta según tu necesidad
      await deleteImage(`iku/cabanas/${publicId}`);
    }

    // 2. Subir las nuevas usando tu método Base64
    const uploadPromises = newFiles.map(file => uploadIfFile(file, "iku/cabanas"));
    const uploadedResults = await Promise.all(uploadPromises);
    const newUrls = uploadedResults.filter(r => r !== null).map(r => r!.url);

    // 3. Actualizar DB
    const updated = await prisma.cabana.update({
      where: { id },
      data: {
        name,
        description,
        capacity,
        pricePerNight,
        active,
        images: [...toKeep, ...newUrls],
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("🔥 Error PUT /api/cabins/[id]:", error);
    return NextResponse.json({ error: "Error updating" }, { status: 500 });
  }
}

// PATCH - Solo para el estado active
export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    const { active } = await req.json();

    const updated = await prisma.cabana.update({
      where: { id: parseInt(id) },
      data: { active },
    });

    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: "Error patching" }, { status: 500 });
  }
}

// DELETE - Borrar cabaña y todas sus fotos
export async function DELETE(_: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id: idString } = await context.params;
    const id = parseInt(idString);

    const cabana = await prisma.cabana.findUnique({ where: { id } });
    if (!cabana) return NextResponse.json({ error: "No encontrada" }, { status: 404 });

    // Borrar cada imagen del array en Cloudinary
    for (const url of cabana.images) {
      const parts = url.split("/");
      const publicId = parts[parts.length - 1].split(".")[0];
      await deleteImage(`iku/cabanas/${publicId}`);
    }

    await prisma.cabana.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Error deleting" }, { status: 500 });
  }
}