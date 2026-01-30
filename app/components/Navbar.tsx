'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

// Definimos la interfaz para los servicios que vienen de la DB o prop
interface Service {
  name: string;
  slug: string;
}

const Navbar = ({ dynamicServices = [] }: { dynamicServices?: Service[] }) => {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'IKU Project', href: '/#about' }, // Usar /# para asegurar que funcione desde otras páginas
    { name: 'Donation', href: '/donation' }, // Nuevo link de donación
    { name: 'How to get there', href: '/how-to-get-there' },
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <nav 
      className="fixed top-0 left-0 right-0 flex items-center justify-between px-6 py-3 bg-black/50 backdrop-blur-md text-white z-50 border-b border-white/5"
      role="navigation"
      aria-label="Main Navigation"
    >
      {/* LOGO con Schema.org implícito */}
      <Link href="/" className="flex items-center gap-3 group">
        <Image 
          src="/logo.png" 
          alt="Reserva Îkü Amazonas logo" 
          width={45} 
          height={45} 
          priority 
          className="group-hover:scale-105 transition-transform"
        />
        <p className="hidden sm:block font-bold text-lg tracking-tight">
          Reserva Îkü <span className="text-lime-400">Amazonas</span>
        </p>
      </Link>

      {/* BOTÓN MÓVIL */}
      <button
        className="lg:hidden p-2 z-50"
        onClick={toggleMobileMenu}
        aria-expanded={isMobileMenuOpen}
        aria-label="Toggle Menu"
      >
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
        bg-black lg:bg-transparent transition-all duration-500
        ${isMobileMenuOpen ? 'left-0 opacity-100' : 'left-full lg:left-0 opacity-0 lg:opacity-100'}
      `}>
        {navLinks.map((link) => (
          <li key={link.name}>
            <Link 
              href={link.href} 
              className="text-2xl lg:text-sm font-medium hover:text-lime-400 transition-colors uppercase tracking-widest"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          </li>
        ))}

        {/* DROPDOWN SERVICES DINÁMICO */}
        <li 
          className="relative group cursor-pointer"
          onMouseEnter={() => setIsServicesOpen(true)}
          onMouseLeave={() => setIsServicesOpen(false)}
        >
      {/* Cambia la clase del div/button por esta: */}
<div className="flex items-center justify-center gap-1 text-2xl lg:text-sm font-medium hover:text-lime-400 transition-colors uppercase tracking-widest w-full">
  Services
  <svg className={`w-4 h-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M19 9l-7 7-7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
</div>

          <ul className={`
            lg:absolute lg:top-full lg:right-0 lg:w-64 lg:bg-zinc-900/95 lg:backdrop-blur-xl lg:border lg:border-white/10 lg:rounded-2xl lg:p-3 lg:mt-2
            flex flex-col gap-1 transition-all duration-300
            lg:before:content-[''] lg:before:absolute lg:before:-top-4 lg:before:left-0 lg:before:right-0 lg:before:h-4
            ${isServicesOpen ? 'max-h-[500px] opacity-100 py-4 lg:py-3' : 'max-h-0 opacity-0 pointer-events-none'}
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
            {dynamicServices.length === 0 && (
              <li className="px-4 py-2 text-sm text-slate-500 italic">Exploring the jungle...</li>
            )}
          </ul>
        </li>

        <li>
          <Link 
            href="/reserva" 
            className="bg-lime-500 text-black px-8 py-3 rounded-full font-bold uppercase text-sm tracking-widest hover:bg-white transition-all shadow-[0_0_20px_rgba(132,204,22,0.3)]"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Reservations
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;