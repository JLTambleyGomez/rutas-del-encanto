import Image from 'next/image';
import Link from 'next/link';

interface FooterProps {
  id?: string;
}

const Footer = ({ id }: FooterProps) => {
  return (
    <footer id={id} className="bg-black text-white pt-16 pb-8 px-6" aria-label="Footer">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-12 lg:gap-24 mb-12">
        
        {/* Sección de Contacto */}
        <section data-aos="fade-up" className="flex-1 min-w-[280px] max-w-sm text-center md:text-left">
          <h2 className="sr-only">Contact Information</h2>
          <h3 className="text-2xl font-bold mb-6 border-b-4 border-lime-400 inline-block pb-2">
            Contact
          </h3>
          <div className="space-y-4 text-slate-300">
          
            <p className="flex items-center justify-center md:justify-start gap-3" data-aos="fade-right" data-aos-delay="100">
              <span className="text-lime-400">📍</span> 
              <span>Pichuna kilometer 18, Leticia, Colombia</span>
            </p>
            <p className="flex items-center justify-center md:justify-start gap-3" data-aos="fade-right" data-aos-delay="200">
              <span className="text-lime-400">📞</span> 
              <span>+57 323 221 3577</span>
            </p>
            <p className="flex items-center justify-center md:justify-start gap-3" data-aos="fade-right" data-aos-delay="300">
              <span className="text-lime-400">✉️</span> 
              <span>contacto@reservaiku.com</span>
            </p>
          </div>
        </section>

        {/* Sección de Redes Sociales */}
        <section data-aos="fade-up" className="flex-1 min-w-[280px] max-w-sm text-center md:text-left">
          <h2 className="sr-only">Social Media</h2>
          <h3 className="text-2xl font-bold mb-6 border-b-4 border-lime-400 inline-block pb-2">
            Follow Us
          </h3>
          <div data-aos="fade-left" className="flex justify-center md:justify-start">
            <a 
              href="https://www.instagram.com/amazonas_iku/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center gap-3 text-lg hover:text-lime-400 transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="relative w-10 h-10 transition-transform group-hover:scale-110">
                <Image
                  src="/igm.png"
                  alt="Instagram"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="font-medium">Instagram</span>
            </a>
          </div>
        </section>
      </div>

      {/* Footer CTA */}
      <div className="border-y border-white/10 py-8 my-8 text-center" data-aos="zoom-in">
        <p className="text-lg text-slate-200">
          Ready to experience the wild beauty of the Amazon? {' '}
          <Link href="/reservations/reserve" className="text-lime-400 hover:text-lime-300 font-bold underline-offset-4 hover:underline transition-all">
            Book your jungle cabin today.
          </Link>
        </p>
      </div>

      {/* Footer Bottom */}
      <div className="text-center text-sm text-slate-500">
        <p>&copy; {new Date().getFullYear()} Reserva Îkü Amazonas. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;