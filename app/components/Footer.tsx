import Link from 'next/link';
import Image from 'next/image';
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-[#101010] text-white pt-20 pb-10 px-6 border-t border-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* COLUMNA 1: IDENTIDAD */}
          <div className="space-y-6">
                  <Image src="/og-image.png" alt="Logo de Go Mad Productions" width={100} height={100} />
            <div/>
            <p className="text-slate-400 text-sm leading-relaxed">
              Líderes en preproducción y logística audiovisual en la cuenca del Amazonas. 
              Especialistas en la triple frontera: <strong>Colombia, Brasil y Perú.</strong>
            </p>
            <div className="flex gap-4 items-center">
              {/* Idiomas representados por códigos de país para SEO semántico */}
              <span className="text-[10px] font-bold bg-slate-800 px-2 py-1 rounded text-slate-300">ES</span>
              <span className="text-[10px] font-bold bg-slate-800 px-2 py-1 rounded text-slate-300">EN</span>
              <span className="text-[10px] font-bold bg-slate-800 px-2 py-1 rounded text-slate-300">DE</span>
              <span className="text-[10px] font-bold bg-slate-800 px-2 py-1 rounded text-slate-300">PT</span>
            </div>
          </div>

          {/* COLUMNA 2: SERVICIOS (SEO Linking) */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-green-500 mb-6">Servicios</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><Link href="/es/servicios/permisos-rodaje-colombia" className="hover:text-white transition">Permisos y Legalidad</Link></li>
              <li><Link href="/es/servicios/fixer-bilingue-amazonas" className="hover:text-white transition">Fixer & Crew Bilingüe</Link></li>
              <li><Link href="/es/servicios/locaciones-scouting-amazonas" className="hover:text-white transition">Locaciones & Scouting</Link></li>
              <li><Link href="/es/servicios/logistica-transporte-amazonas" className="hover:text-white transition">Logística & Transporte</Link></li>
              <li><Link href="/es/servicios/alojamiento-apoyo-locacion" className="hover:text-white transition">Alojamiento & Base Camp</Link></li>
              <li><Link href="/es/servicios/preproduccion-amazonas" className="hover:text-white transition">Preproducción Técnica</Link></li>
              <li><Link href="/es/servicios/asesoria-cultural-casting" className="hover:text-white transition">Casting & Cultura</Link></li>
            </ul>
          </div>

          {/* COLUMNA 3: ÁREA DE OPERACIÓN */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-green-500 mb-6">Operaciones</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <span className="text-green-600">📍</span>
                <span><strong>Leticia, Colombia:</strong> Km 11.6, Reserva Natural Tanimboca (Base Central)</span>
              </li>
              <li className="flex items-center gap-2 text-xs border-t border-slate-800 pt-3 mt-3 italic text-slate-500">
                 Cobertura adicional en Tabatinga (Brasil) y Santa Rosa (Perú).
              </li>
            </ul>
          </div>

          {/* COLUMNA 4: CONTACTO DIRECTO */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-green-500 mb-6">Contacto Directo</h3>
            <div className="space-y-4">
              <a href="tel:+573123196246" className="block group">
                <span className="text-xs text-slate-500 block">Teléfono / WhatsApp</span>
                <span className="text-lg font-bold group-hover:text-green-500 transition">+57 312 3196246</span>
              </a>
              <a href="mailto:contact@gomadproductions.com" className="block group">
                <span className="text-xs text-slate-500 block">Email Oficial</span>
                <span className="text-sm font-mono group-hover:text-green-500 transition">contact@gomadproductions.com</span>
              </a>
              <div className="pt-4 flex gap-4">
                 {/* Aquí puedes poner tus links a redes sociales */}
                 <a href="https://instagram.com/gomadproductions" target="_blank" className="text-slate-400 hover:text-white text-xl">IG</a>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-slate-500 font-bold">
          <p>© {currentYear} GO MAD PRODUCTIONS. TODOS LOS DERECHOS RESERVADOS.</p>
          <div className="flex gap-6">
            {/* <Link href="/es/privacidad" className="hover:text-white">Privacidad</Link>
            <Link href="/es/terminos" className="hover:text-white">Términos</Link> */}
            <span className="text-slate-700">|</span>
            <span className="text-green-900">GOMADPRODUCTIONS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}