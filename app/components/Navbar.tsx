'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Navbar = () => {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'IKU Project', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  const services = [
    { name: 'Food', href: '/services/food' },
    { name: 'Fishing', href: '/services/fishing' },
    { name: 'Day and Night Trekking', href: '/services/trekking' },
    { name: 'Meditation', href: '/services/meditation' },
  ];

  return (
    <nav 
      data-aos="fade-down" 
      className="fixed top-0 left-0 right-0 flex items-center justify-between px-6 py-3 bg-black/50 backdrop-blur-md text-white z-50 border-b border-white/5"
    >
      {/* LOGO */}
      <div className="flex items-center gap-3">
        <Image 
          src="/logo.png" 
          alt="Reserva Iku Amazonas logo" 
          width={45} 
          height={45} 
          priority 
          className="hover:scale-105 transition-transform"
        />
        <p className="hidden sm:block font-bold text-lg tracking-tight">
          Reserva Îkü Amazonas
        </p>
      </div>

      {/* BOTÓN MÓVIL */}
      <button
        className="lg:hidden p-2"
        onClick={toggleMobileMenu}
        aria-label="Menu"
      >
        <div className="space-y-1.5">
          <span className={`block w-6 h-0.5 bg-white transition-all ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-white transition-all ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-white transition-all ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </div>
      </button>

      {/* ITEMS DE NAVEGACIÓN */}
      <ul className={`
        absolute lg:static top-[100%] left-0 w-full lg:w-auto
        flex flex-col lg:flex-row items-center gap-6 lg:gap-10
        bg-black/90 lg:bg-transparent p-8 lg:p-0
        transition-all duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-10 lg:translate-y-0 opacity-0 lg:opacity-100 pointer-events-none lg:pointer-events-auto'}
      `}>
        {navLinks.map((link) => (
          <li key={link.name} className="w-full lg:w-auto text-center">
            <Link 
              href={link.href} 
              className="text-lg lg:text-base hover:text-lime-400 transition-colors block py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          </li>
        ))}

        {/* DROPDOWN SERVICES */}
        <li 
          className="relative w-full lg:w-auto text-center"
          onMouseEnter={() => setIsServicesOpen(true)}
          onMouseLeave={() => setIsServicesOpen(false)}
        >
          <button 
            className="flex items-center justify-center gap-2 w-full lg:w-auto py-2 text-lg lg:text-base hover:text-lime-400 transition-colors mx-auto"
            onClick={() => setIsServicesOpen(!isServicesOpen)}
          >
            Services 
            <svg className={`w-4 h-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          </button>

          {/* SUBMENU */}
          <ul className={`
            lg:absolute lg:top-full lg:left-0 lg:w-56 lg:bg-zinc-900/95 lg:rounded-xl lg:p-2 lg:shadow-2xl
            flex flex-col gap-2 overflow-hidden transition-all duration-300
            ${isServicesOpen ? 'max-h-60 opacity-100 mt-2' : 'max-h-0 opacity-0'}
          `}>
            {services.map((service) => (
              <li key={service.name}>
                <Link 
                  href={service.href}
                  className="block px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </li>

        {/* BOTÓN RESERVACIONES */}
        <li className="w-full lg:w-auto">
          <Link 
            href="/reservations/reserve" 
            className="block lg:inline-block bg-white text-black px-6 py-2.5 rounded-full font-bold text-center hover:scale-105 hover:bg-lime-400 transition-all shadow-lg active:scale-95"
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