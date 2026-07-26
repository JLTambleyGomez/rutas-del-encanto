import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

const isHttps = (url: string) => url.startsWith("https://");

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const method = request.method;

  // Log seguro (sin datos sensibles)
  console.log("📥 [PROXY]", { method, pathname, cookiesCount: request.cookies.getAll().length });

  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
    secureCookie: isHttps(request.url),
  });

  console.log("📥 [PROXY] Token:", token ? `✓ ${token.email} (admin: ${token.admin})` : "✗ null");

  // Proteger rutas de usuarios (solo admin)
  if (pathname.startsWith("/api/users")) {
    if (!token?.admin) {
      console.warn("🚫 [PROXY] Denegado /api/users");
      return NextResponse.json({ message: "No autorizado" }, { status: 401 });
    }
  }

  // Proteger escritura en tours (POST, PUT, PATCH, DELETE)
  const isWriteMethod = ["POST", "PUT", "PATCH", "DELETE"].includes(method);
  const isProtectedPath = pathname.startsWith("/api/tours");

  if (isProtectedPath && isWriteMethod) {
    if (!token?.admin) {
      console.warn("🚫 [PROXY] Denegado escritura tours:", { method, pathname, hasToken: !!token });
      return NextResponse.json({ 
        message: "No autorizado: Se requiere rol de Admin",
        debug: { hasToken: !!token, method, pathname }
      }, { status: 401 });
    }
    console.log("✅ [PROXY] OK escritura:", { pathname, method });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/api/:path*"],
};
