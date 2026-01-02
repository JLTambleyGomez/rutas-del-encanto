import Link from 'next/link';
import Image from 'next/image';

export default function NavbarES() {
  return (
    <nav className="sticky top-0 z-50 bg-[#1a1919b2] backdrop-blur-md  px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* LOGO */}
        <Link href="/es" className="flex gap-4 items-center">
          <Image src="/og-circular.png" alt="Logo de Go Mad Productions" width={50} height={50} />
          <span className="text-[15px] font-bold text-slate-400 tracking-[0.2em] uppercase">Amazonas</span>
        </Link>

        {/* LINKS DE NAVEGACIÓN (Desktop) */}
        <div className="hidden md:flex items-center gap-8">
          <div className="group relative">
            <button className="text-sm font-bold text-slate-300 group-hover:text-green-500 transition flex items-center gap-1">
              Servicios 
              <svg className="w-3 h-3 group-hover:rotate-180 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" /></svg>
            </button>
            
            {/* DROPDOWN: SEO Interno */}
            <div className="absolute top-full -left-4 w-64 bg-[#292828b2] shadow-2xl rounded-2xl p-4 border border-slate-600 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all mt-2">
              <ul className="space-y-3">
                <li><Link href="/es/servicios/fixer-bilingue-amazonas" className="text-xs font-semibold text-slate-300 hover:text-green-500 block transition">Fixer & Crew Bilingüe</Link></li>
                <li><Link href="/es/servicios/permisos-rodaje-colombia" className="text-xs font-semibold text-slate-300 hover:text-green-500 block transition">Permisos & Legalidad</Link></li>
                <li><Link href="/es/servicios/locaciones-scouting-amazonas" className="text-xs font-semibold text-slate-300 hover:text-green-500 block transition">Locaciones & Scouting</Link></li>
                <li><Link href="/es/servicios/logistica-transporte-amazonas" className="text-xs font-semibold text-slate-300 hover:text-green-500 block transition">Logística & Transporte</Link></li>
                <li><Link href="/es/servicios/alojamiento-apoyo-locacion" className="text-xs font-semibold text-slate-300 hover:text-green-500 block transition">Alojamiento & Base Camp</Link></li>
                <li><Link href="/es/servicios/preproduccion-amazonas" className="text-xs font-semibold text-slate-300 hover:text-green-500 block transition">Preproducción Técnica</Link></li>
                <li><Link href="/es/servicios/asesoria-cultural-casting" className="text-xs font-semibold text-slate-300 hover:text-green-500 block transition">Casting & Cultura</Link></li>
              </ul>
            </div>
          </div>

          <Link href="/es/sobre-nosotros" className="text-sm font-bold text-slate-300 hover:text-green-500 transition">Sobre Nosotros</Link>
          
          <Link href="/es/contacto" className="bg-slate-900 300 px-6 py-2.5 rounded-full text-sm font-bold hover:bg-white  hover:text-black transition">
            Contacto
          </Link>

          {/* SELECTOR DE IDIOMA */}
          <div className="flex items-center gap-2 border-l pl-6 border-slate-200 ml-2">
            <Link href="/en" className="text-[10px] font-black text-slate-300 hover:text-grenn-500 transition">EN</Link>
            <span className="text-[10px] font-black text-green-600">ES</span>
          </div>
        </div>

        {/* MOBILE MENU ICON (Solo visual por ahora) */}
        <button className="md:hidden text-slate-900">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" /></svg>
        </button>
      </div>
    </nav>
  );
}