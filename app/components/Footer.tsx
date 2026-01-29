import Image from 'next/image';
import Link from 'next/link';

interface FooterProps {
  id?: string;
}

const Footer = ({ id }: FooterProps) => {
  return (
    <footer id={id} className="bg-black text-white pt-16 pb-8 px-6" aria-label="Footer">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-between gap-12 mb-12">
        
        {/* 1. Brand & Description (Mejora el contexto SEO) */}
        <div className="flex-1 min-w-[280px] max-w-sm text-center md:text-left">
           <h3 className="text-2xl font-bold mb-4 text-lime-400">Îkü Amazon Reserve</h3>
           <p className="text-slate-400 text-sm leading-relaxed mb-6">
             Eco-luxury lodges and ancestral experiences in the heart of the Colombian Amazon. 
             Sustainable tourism in Leticia, Amazonas.
           </p>
        </div>

        {/* 2. Contact (NAP Optimization) */}
        <section className="flex-1 min-w-[200px] text-center md:text-left">
          <h3 className="text-lg font-bold mb-6 border-b-2 border-lime-400 inline-block pb-1">
            Contact Us
          </h3>
          <div className="space-y-3 text-slate-300 text-sm">
            <address className="not-italic">
              <p className="flex items-center justify-center md:justify-start gap-3">
                <span>📍</span> Pichuna kilometer 18, Leticia, Colombia
              </p>
            </address>
            <p className="flex items-center justify-center md:justify-start gap-3">
              <span>📞</span> <a href="tel:+573232213577" className="hover:text-lime-400">+57 323 221 3577</a>
            </p>
            <p className="flex items-center justify-center md:justify-start gap-3">
              <span>✉️</span> <a href="mailto:contacto@reservaiku.com" className="hover:text-lime-400">contacto@reservaiku.com</a>
            </p>
          </div>
        </section>

        {/* 3. Quick Links (Mejora el Crawling) */}
        <section className="flex-1 min-w-[150px] text-center md:text-left">
          <h3 className="text-lg font-bold mb-6 border-b-2 border-lime-400 inline-block pb-1">
            Navigation
          </h3>
          <nav className="flex flex-col gap-2 text-sm text-slate-400">
            <Link href="/#services" className="hover:text-lime-400 transition-colors">Jungle Experiences</Link>
            <Link href="/#cabanas" className="hover:text-lime-400 transition-colors">Our Cabins</Link>
            <Link href="/reserva" className="hover:text-lime-400 transition-colors">Book Now</Link>
          </nav>
        </section>

        {/* 4. Legal (EEAT Factors) */}
        <section className="flex-1 min-w-[150px] text-center md:text-left">
          <h3 className="text-lg font-bold mb-6 border-b-2 border-lime-400 inline-block pb-1">
            Legal
          </h3>
          <nav className="flex flex-col gap-2 text-sm text-slate-400">
            <Link href="/terms" className="hover:text-lime-400 transition-colors">Terms & Conditions</Link>
            <Link href="/privacy" className="hover:text-lime-400 transition-colors">Privacy Policy</Link>
          </nav>
        </section>
      </div>

      {/* Social & Payments (Seguridad) */}
      <div className="border-t border-white/10 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex gap-6 items-center">
            <a href="https://instagram.com/amazonas_iku" target="_blank" className="text-slate-400 hover:text-lime-400 transition-colors">
                Instagram
            </a>
            {/* Aquí podrías poner iconos pequeños de PayPal/Visa para generar confianza visual */}
        </div>
        
        <p className="text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Îkü Amazon Reserve. All rights reserved. 
          <br className="md:hidden" /> Developed for sustainable impact.
        </p>
      </div>
    </footer>
  );
};

export default Footer;