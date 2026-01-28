import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// 1. Helpers de Validación (Todo en el mismo archivo)
const validateUserData = (data: any) => {
  const errors: string[] = [];
  const emailRegex = /^\S+@\S+\.\S+$/;

  if (!data.name || typeof data.name !== 'string' || data.name.trim().length < 2) {
    errors.push("El nombre es requerido y debe tener al menos 2 caracteres.");
  }

  if (!data.email || !emailRegex.test(data.email)) {
    errors.push("Se requiere un email con formato válido.");
  }

  if (data.admin !== undefined && typeof data.admin !== 'boolean') {
    errors.push("El campo 'admin' debe ser un valor booleano.");
  }

  return errors;
};

// --- HANDLERS ---

export async function GET() {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json(users);
  } catch (err: any) {
    return NextResponse.json({ message: "Error al obtener usuarios" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 2. Ejecutar validaciones manuales
    const validationErrors = validateUserData(body);
    if (validationErrors.length > 0) {
      return NextResponse.json(
        { message: validationErrors.join(" ") }, 
        { status: 400 }
      );
    }

    const { email, name, admin } = body;

    // 3. Verificar si el email ya existe en la DB
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (existingUser) {
      return NextResponse.json(
        { message: "El correo electrónico ya está registrado." }, 
        { status: 400 }
      );
    }

    // 4. Crear usuario
    const newUser = await prisma.user.create({
      data: {
        email: email.toLowerCase(),
        name: name.trim(),
        admin: admin === true, // Forzamos booleano
      },
    });

    return NextResponse.json(newUser, { status: 201 });

  } catch (err: any) {
    console.error("🔥 Error en POST User:", err);
    return NextResponse.json(
      { message: "Error interno del servidor" }, 
      { status: 500 }
    );
  }
}