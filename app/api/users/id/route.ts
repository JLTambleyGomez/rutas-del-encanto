import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Helper de validación para actualización (campos opcionales)
const validateUpdateData = (data: any) => {
  const errors: string[] = [];

  if (data.name !== undefined) {
    if (typeof data.name !== 'string' || data.name.trim().length < 2) {
      errors.push("El nombre debe tener al menos 2 caracteres.");
    }
  }

  if (data.admin !== undefined && typeof data.admin !== 'boolean') {
    errors.push("El campo 'admin' debe ser un valor booleano.");
  }

  return errors;
};

// --- HANDLERS ---

export async function PUT(
  req: NextRequest, 
  context: { params: Promise<{ id: string }> }
) {
  try {
const { id: idString } = await context.params;
   const id = parseInt(idString);
    
    if (isNaN(id)) {
      return NextResponse.json({ message: "ID de usuario inválido" }, { status: 400 });
    }

    const body = await req.json();

    // 1. Validar datos
    const validationErrors = validateUpdateData(body);
    if (validationErrors.length > 0) {
      return NextResponse.json({ message: validationErrors.join(" ") }, { status: 400 });
    }

    // 2. Verificar si el usuario existe antes de actualizar
    const existingUser = await prisma.user.findUnique({ where: { id } });
    if (!existingUser) {
      return NextResponse.json({ message: "Usuario no encontrado" }, { status: 404 });
    }

    // 3. Actualizar
    const updatedUser = await prisma.user.update({
      where: { id },
      data: {
        name: body.name !== undefined ? body.name.trim() : existingUser.name,
        admin: body.admin !== undefined ? body.admin : existingUser.admin,
      },
    });

    return NextResponse.json(updatedUser);

  } catch (err: any) {
    console.error("🔥 Error en PUT User:", err);
    return NextResponse.json({ message: "Error al actualizar usuario" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest, 
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idString } = await context.params;
    const id = parseInt(idString);

    if (isNaN(id)) {
      return NextResponse.json({ message: "ID de usuario inválido" }, { status: 400 });
    }

    // Verificar existencia antes de borrar para dar respuesta clara
    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) {
      return NextResponse.json({ message: "El usuario no existe" }, { status: 404 });
    }

    await prisma.user.delete({ where: { id } });

    return NextResponse.json({ message: "Usuario eliminado con éxito", id });

  } catch (err: any) {
    console.error("🔥 Error en DELETE User:", err);
    return NextResponse.json({ message: "Error al eliminar usuario" }, { status: 500 });
  }
}