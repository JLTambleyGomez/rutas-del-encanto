import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
  const isAdmin = token?.admin === true;

  // Proteger rutas de usuarios (solo admin)
  if (pathname.startsWith("/api/users")) {
    if (!isAdmin) {
      return NextResponse.json({ message: "No autorizado" }, { status: 401 });
    }
  }

  // Proteger escritura en tours (POST, PUT, PATCH, DELETE)
  const isWriteMethod = ["POST", "PUT", "PATCH", "DELETE"].includes(request.method);
  const isProtectedPath = pathname.startsWith("/api/tours");

  if (isProtectedPath && isWriteMethod) {
    if (!isAdmin) {
      return NextResponse.json({ message: "No autorizado: Se requiere rol de Admin" }, { status: 401 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/api/:path*"],
};
