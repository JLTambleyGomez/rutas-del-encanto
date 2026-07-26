# Rutas del Encanto — Plataforma Turística

Sitio web profesional para **Rutas del Encanto Col Travel**, agencia especializada en tours privados, experiencias VIP y servicios logísticos en Colombia. Construido con Next.js 16, PostgreSQL y Prisma.

---

## 🏗️ Arquitectura del Proyecto

```
├── app/                          # App Router (Next.js 16)
│   ├── admin/                    # Panel de administración
│   │   └── page.tsx              # Dashboard con gestión de Tours/Experiencias/Servicios
│   ├── api/                      # API Routes (REST)
│   │   ├── auth/[...nextauth]/   # Autenticación con NextAuth + Credentials
│   │   ├── tours/                # CRUD Tours (+ featured toggle)
│   │   ├── experiences/          # CRUD Experiencias
│   │   ├── services/             # CRUD Servicios
│   │   ├── subscribers/          # Newsletter
│   │   ├── featured-tour/        # GET tour destacado
│   │   └── users/                # Gestión de usuarios admin
│   ├── components/               # Componentes reutilizables
│   │   ├── Hero.tsx              # Hero banner (recibe tour destacado)
│   │   ├── FeaturedTour.tsx      # Sección tour destacado (dinámico desde DB)
│   │   ├── ToursSection.tsx      # Grilla de tours
│   │   ├── ExperiencesSection.tsx # Galería de experiencias
│   │   ├── ServicesSection.tsx   # Servicios logísticos
│   │   ├── Navbar.tsx            # Menú de navegación (dinámico desde DB)
│   │   ├── Footer.tsx            # Footer con datos de contacto
│   │   ├── ContactSection.tsx    # Asesores con QR WhatsApp
│   │   ├── About.tsx, HowItWorks.tsx, WhyChooseUs.tsx, StatsStrip.tsx
│   │   ├── NewsletterPopup.tsx   # Popup de suscripción
│   │   ├── PqrsForm.tsx          # Formulario PQRS → WhatsApp
│   │   └── Admin*.tsx            # Formularios del admin (Tour, Experience, Service)
│   ├── tours/[slug]/             # Página de detalle de tour (SSR)
│   ├── login/                    # Login para administradores
│   ├── pqrs/                     # Página PQRS
│   ├── terminos-y-condiciones/   # Páginas legales
│   ├── privacidad/
│   ├── politicas-de-cumplimiento/
│   ├── sostenibilidad-y-turismo-responsable/
│   ├── politica-de-cancelacion/
│   ├── tratamiento-de-datos/
│   ├── sobre-nosotros/           # Página institucional
│   ├── AOSInit.tsx               # Animaciones scroll (custom IntersectionObserver)
│   ├── AOSProvider.tsx           # (Eliminado — reemplazado por AOSInit)
│   ├── AuthProvider.tsx          # SessionProvider de NextAuth
│   ├── layout.tsx                # Layout raíz (SEO, JSON-LD, Navbar, Footer)
│   ├── page.tsx                  # Homepage (SSR con datos de DB)
│   ├── globals.css               # Estilos globales + animaciones AOS inline
│   ├── not-found.tsx             # Página 404
│   ├── sitemap.ts                # Sitemap dinámico
│   └── robots.ts                 # Robots.txt
├── lib/                          # Lógica compartida
│   ├── prisma.ts                 # Cliente Prisma singleton
│   ├── seo.ts                    # Constantes SEO (teléfono, URL)
│   ├── cloudinary/               # Servicio de imágenes Cloudinary
│   │   ├── cloudinary.ts         # Config SDK
│   │   └── cloudinaryService.ts  # upload/delete helpers
│   └── generated/prisma/         # Cliente Prisma generado
├── prisma/
│   └── schema.prisma             # Modelos: User, Tour, Experience, Service, Subscriber
├── public/                       # Assets estáticos
│   ├── banner2.png, logo-rutas-del-encanto.png
│   ├── qrig.png, qrwsp.jpeg      # QR WhatsApp asesores
│   ├── colombia.png, mexico.png  # Sellos país
│   └── favicon.ico
├── next.config.ts                # Config Next.js (remotePatterns Cloudinary)
├── package.json                  # Dependencias y scripts
└── tsconfig.json                 # TypeScript config
```

---

## 🧱 Stack Tecnológico

| Capa | Tecnología |
|------|-----------|
| **Framework** | Next.js 16 (App Router, Turbopack) |
| **Lenguaje** | TypeScript 5 |
| **Base de datos** | PostgreSQL (Neon / Vercel Postgres) |
| **ORM** | Prisma 7 + @prisma/adapter-pg |
| **Autenticación** | NextAuth 4 (Credentials + JWT) |
| **UI / CSS** | Tailwind CSS 4 + Lucide React (iconos) |
| **Animaciones** | AOSInit (custom IntersectionObserver ~500B) |
| **Imágenes** | Cloudinary (upload remoto + Next/Image) |
| **SEO** | JSON-LD (TravelAgency, FAQPage, BreadcrumbList, etc.) |
| **Hosting** | Vercel |
| **Monitoreo** | @vercel/speed-insights |

---

## 🧠 Flujo de Datos

### Homepage (SSR)
```
page.tsx (Server Component)
  ├── prisma.tour.findMany()    → ToursSection
  ├── prisma.tour.findFirst()   → Hero (badge) + FeaturedTour
  └── prisma.experience.findMany() → ExperiencesSection

layout.tsx (Server Component)
  ├── prisma.service.findMany() → Navbar (menú servicios)
  └── prisma.tour.findMany()    → Navbar (menú tours) + JSON-LD
```

### Panel Admin (CSR)
```
admin/page.tsx (Client Component)
  ├── fetch('/api/tours')        → CRUD vía AdminTourForm
  ├── fetch('/api/experiences')  → CRUD vía AdminExperienceForm
  └── fetch('/api/services')     → CRUD vía AdminServiceForm

API Routes:
  POST/GET  /api/tours           → prisma.tour.create/findMany
  PUT/DELETE /api/tours/[id]     → prisma.tour.update/delete
  PUT /api/tours/[id]/featured   → prisma.tour.updateMany + update
```

### Autenticación
```
/login → NextAuth CredentialsProvider
  ├── bcrypt.compare (password vs hash)
  ├── JWT token con role admin
  └── SessionProvider en layout
```

---

## 🗄️ Modelos de Datos (Prisma)

### `User`
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | Int (PK) | Auto-increment |
| email | String (unique) | Correo del agente |
| password | String | Hash bcrypt |
| admin | Boolean | Rol admin (default false) |

### `Tour`
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | Int (PK) | Auto-increment |
| name | String | Nombre del tour |
| slug | String (unique) | URL amigable (auto-generado) |
| description | Text | Descripción detallada |
| price | Float | Precio en COP |
| duration | String | Ej: "8 horas" |
| location | String | Ciudad / destino |
| images | String[] | URLs de Cloudinary |
| included | String[] | Lista de inclusiones |
| notIncluded | String[] | Lista de exclusiones |
| active | Boolean | Visible en web |
| featured | Boolean | Tour destacado (solo 1) |

### `Experience`
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | Int (PK) | Auto-increment |
| name | String | Nombre |
| description | Text | Descripción |
| images | String[] | URLs de Cloudinary |

### `Service`
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | Int (PK) | Auto-increment |
| name | String | Nombre del servicio |
| slug | String (unique) | URL amigable |
| description | Text? | Descripción opcional |
| category | String | TRÁMITES / TRANSPORTE / HOTELES |
| image | String? | URL Cloudinary |
| active | Boolean | Visible en web |

### `Subscriber`
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | Int (PK) | Auto-increment |
| email | String (unique) | Correo del suscriptor |

---

## 🚀 Comandos

```bash
# Desarrollo
npm run dev           # Inicia servidor con Turbopack

# Base de datos
npx prisma generate   # Regenera cliente Prisma
npx prisma db push    # Sincroniza esquema a DB
npx prisma studio     # UI para explorar datos

# Build & Producción
npm run build         # prisma generate + next build
npm start             # Inicia servidor producción

# Linter
npm run lint          # ESLint
```

---

## 🎨 Paleta de Colores

| Color | Hex | Uso |
|-------|-----|-----|
| Rosa brand | `#EB268F` | Botones, acentos, títulos |
| Rosa oscuro | `#C41C66` | Secciones CTA, hover states |
| Fondo oscuro | `#9E4648` | Footer, secciones fondo |
| Amarillo | `#F0C65A` | Badges, hover, acentos |
| Rosa claro | `#FF898B` | Fondo hero (gradiente) |

---

## ♿ Accesibilidad

El sitio cumple con WCAG AA:
- **Contraste mínimo 4.5:1** para textos pequeños
- **Touch targets ≥48px** en todos los botones (móvil)
- **ARIA labels** en todos los iconos e inputs
- **Enlaces descriptivos** (sin textos duplicados)
- **Animaciones respetuosas** (prefers-reduced-motion ready)

---

## 📦 Dependencias Principales

- `next` — Framework React con Server Components
- `prisma` / `@prisma/client` — ORM y cliente DB
- `next-auth` / `@auth/prisma-adapter` — Autenticación
- `cloudinary` — Gestión de imágenes en la nube
- `lucide-react` — Iconos SVG
- `bcrypt` — Hash de contraseñas
- `@vercel/speed-insights` — Monitoreo de rendimiento

---

## 🔐 Variables de Entorno

```
DATABASE_URL=           # PostgreSQL connection string
NEXTAUTH_SECRET=        # JWT secret para NextAuth
NEXTAUTH_URL=           # URL del sitio (ej: https://rutasdelencanto.com)
CLOUDINARY_CLOUD_NAME=  # Cloudinary config
CLOUDINARY_API_KEY=     # Cloudinary config
CLOUDINARY_API_SECRET=  # Cloudinary config
```

---

## 📄 Licencia

Uso exclusivo de Rutas del Encanto Col Travel.
