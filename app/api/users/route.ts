import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt"; // Importante para encriptar

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, name, password, admin } = body;

    // 1. Validar que venga la contraseña
    if (!password || password.length < 6) {
      return NextResponse.json(
        { message: "La contraseña es obligatoria y debe tener al menos 6 caracteres." }, 
        { status: 400 }
      );
    }

    // 2. Verificar si ya existe el usuario
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (existingUser) {
      return NextResponse.json(
        { message: "El correo electrónico ya está registrado." }, 
        { status: 400 }
      );
    }

    // 3. ENCRIPTAR LA CONTRASEÑA (Paso vital)
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Crear el usuario con la contraseña hasheada
    const newUser = await prisma.user.create({
      data: {
        email: email.toLowerCase(),
        name: name?.trim(),
        password: hashedPassword, // <--- Guardamos el hash, no el texto plano
        admin: admin === true,
      },
    });

    // 5. No devolver la contraseña en la respuesta por seguridad
    const { password: _, ...userWithoutPassword } = newUser;
    return NextResponse.json(userWithoutPassword, { status: 201 });

  } catch (err: any) {
    console.error("🔥 Error:", err);
    return NextResponse.json({ message: "Error interno" }, { status: 500 });
  }
}