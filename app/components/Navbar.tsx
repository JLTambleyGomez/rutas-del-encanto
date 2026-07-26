'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';

interface NavItem {
  name: string;
  slug: string;
}

interface NavbarProps {
  dynamicServices?: NavItem[];
  dynamicTours?: NavItem[];
}

const Navbar = ({ dynamicServices = [], dynamicTours = [] }: NavbarProps) => {
  const [isToursOpen, setIsToursOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const mainLinks = [
    { name: 'Inicio', href: '/' },
    { name: 'Sobre Nosotros', href: '/#about' },
    { name: 'Contacto', href: '/#contact' },

  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 flex items-center justify-between px-6 py-3 backdrop-blur-md text-white z-50 border-b border-white/5"
      role="navigation"
      aria-label="Main Navigation"
    >
      {/* LOGO */}
      <Link href="/" className="flex items-center gap-3 group">
        <Image
          src="/logo-rutas-del-encanto.png"
          alt="Rutas del encanto logo"
          width={45}
          height={45}
          priority
          fetchPriority="high"
          className="group-hover:scale-105 transition-transform"
        />
        <Image
          src="/logo2.jpg"
          alt="Colombia Voyages logo"
          width={45}
          height={38}
          priority
          fetchPriority="high"
          className="rounded-lg group-hover:scale-105 transition-transform"
        />
        <p className="hidden sm:block font-bold text-lg tracking-tight">
          Rutas del <span>Encanto</span>
        </p>
      </Link>

      {/* BOTÓN MÓVIL */}
      <button className="lg:hidden p-2 z-50" onClick={toggleMobileMenu} aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={isMobileMenuOpen}>
        <div className="space-y-1.5">
          <span className={`block w-6 h-0.5 bg-white transition-all ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-white transition-all ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-white transition-all ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </div>
      </button>

      {/* ITEMS DE NAVEGACIÓN */}
      <ul className={`
        absolute lg:static top-0 left-0 w-full h-screen lg:h-auto lg:w-auto
        flex flex-col lg:flex-row items-center justify-center lg:justify-end gap-8 lg:gap-10
        bg-[#9E4648] lg:bg-transparent transition-all duration-500
        ${isMobileMenuOpen ? 'left-0 opacity-100' : 'left-full lg:left-0 opacity-0 lg:opacity-100'}
      `}
        aria-hidden={!isMobileMenuOpen}
      >
          {/* DROPDOWN: TOURS */}
        <li
          className="relative group cursor-pointer"
          onMouseEnter={() => setIsToursOpen(true)}
          onMouseLeave={() => setIsToursOpen(false)}
        >
          <div
            className="flex items-center justify-center gap-1 text-2xl lg:text-sm font-medium hover:text-[#9E4648] transition-colors uppercase tracking-widest w-full"
            role="button"
            aria-haspopup="true"
            aria-expanded={isToursOpen}
          >
            Destinos
            <ChevronDown size={16} className={`transition-transform duration-300 ${isToursOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
          </div>
          <ul className={`
            lg:absolute lg:top-full lg:left-0 lg:w-64 lg:bg-zinc-900/95 lg:backdrop-blur-xl lg:border lg:border-white/10 lg:rounded-2xl lg:p-3 lg:mt-2
            flex flex-col gap-1 transition-all duration-300 z-50
            lg:before:content-[''] lg:before:absolute lg:before:-top-4 lg:before:left-0 lg:before:right-0 lg:before:h-4
            ${isToursOpen ? 'max-h-[500px] opacity-100 py-4 lg:py-3 translate-y-0' : 'max-h-0 opacity-0 pointer-events-none -translate-y-2'}
          `}>
            {dynamicTours.map((item) => (
              <li key={item.slug}>
                <Link 
                  href={`/tours/${item.slug}`} 
                  className="block px-4 py-3 lg:py-2 text-xl lg:text-sm text-slate-100 hover:text-white hover:bg-white/5 rounded-xl transition-all" 
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </li>
        {mainLinks.map((link) => (
          <li key={link.name}>
            <Link 
              href={link.href} 
              className="text-2xl lg:text-sm font-medium hover:text-white transition-colors uppercase tracking-widest" 
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          </li>
        ))}

      

        {/* DROPDOWN: SERVICIOS */}
        {/* <li
          className="relative group cursor-pointer"
          onMouseEnter={() => setIsServicesOpen(true)}
          onMouseLeave={() => setIsServicesOpen(false)}
        >
          <div 
            className="flex items-center justify-center gap-1 text-2xl lg:text-sm font-medium hover:text-lime-400 transition-colors uppercase tracking-widest w-full"
          >
            Servicios
            <ChevronDown size={16} className={`transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
          </div>
          <ul className={`
            lg:absolute lg:top-full lg:right-0 lg:w-64 lg:bg-zinc-900/95 lg:backdrop-blur-xl lg:border lg:border-white/10 lg:rounded-2xl lg:p-3 lg:mt-2
            flex flex-col gap-1 transition-all duration-300 z-50
            lg:before:content-[''] lg:before:absolute lg:before:-top-4 lg:before:left-0 lg:before:right-0 lg:before:h-4
            ${isServicesOpen ? 'max-h-[500px] opacity-100 py-4 lg:py-3 translate-y-0' : 'max-h-0 opacity-0 pointer-events-none -translate-y-2'}
          `}>
            {dynamicServices.map((service) => (
              <li key={service.slug}>
                <Link 
                  href={`/services/${service.slug}`} 
                  className="block px-4 py-3 lg:py-2 text-xl lg:text-sm text-slate-300 hover:text-lime-400 hover:bg-white/5 rounded-xl transition-all" 
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </li> */}
      </ul>
    </nav>
  );
};

export default Navbar;