import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";


export async function proxy(request: NextRequest) {

const { searchParams, pathname } = request.nextUrl;

if (pathname === "/") {
    const boldStatus = searchParams.get("bold-tx-status");
    const boldOrderId = searchParams.get("bold-order-id");

    if (boldStatus && boldOrderId) {
      // Clonamos la URL y cambiamos el destino a /reserva
      const url = request.nextUrl.clone();
      url.pathname = "/reserva";
      
      // Retornamos la redirección inmediata
      return NextResponse.redirect(url);
    }


  }

//     if (request.nextUrl.pathname === "/") {

//     const acceptLanguage = request.headers.get("accept-language") || "";
//     let lang = "en"; // 🌍 fallback por defecto

//     // Normalizamos a minúsculas para evitar errores
//     const lowerLang = acceptLanguage.toLowerCase();

//     if (lowerLang.startsWith("es")) {
//       lang = "es";
//     } else if (lowerLang.startsWith("de")) {
//       lang = "de";
//     }

// return NextResponse.redirect(new URL(`/${lang}`, request.url), { status: 308 });
//   }
//   return NextResponse.next();
// }

// ✅ Solo en la raíz

}
export const config = {
  matcher: ["/"],
};
