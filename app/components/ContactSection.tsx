'use client';
import { Mail, Phone, Instagram, Facebook, MessageCircle, MapPin, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const ContactSection = () => {
  const contactInfo = [
    { icon: <Mail size={20} />, text: 'rutasdelencantocoltravel@gmail.com', href: 'mailto:rutasdelencantocoltravel@gmail.com' },
    { icon: <Phone size={20} />, text: '+57 301 586 2245', href: 'https://wa.me/573015862245' },
    { icon: <Instagram size={20} />, text: '@rutasdelencantocol', href: 'https://instagram.com/rutasdelencantocol' },
    { icon: <Facebook size={20} />, text: 'Rutas del encanto Col travel', href: '#' },
    { icon: <MessageCircle size={20} />, text: 'rutas.del.encanto (TikTok)', href: '#' },
  ];

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-[#EB268F] overflow-hidden">
      {/* Decoración de fondo dinámica */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-white rounded-full blur-[150px] opacity-30" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#F0C65A] rounded-full blur-[150px] opacity-40" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[4rem] p-8 lg:p-20 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.3)]">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            
            {/* Columna Izquierda: Alejandra Montoya */}
            <div className="lg:col-span-5 text-center lg:text-left" data-aos="fade-right">
              <div className="inline-block bg-[#F0C65A] text-slate-900 px-8 py-2.5 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] mb-8 shadow-lg">
                Asesoría Directa
              </div>
              <h2 className="text-white text-6xl md:text-7xl font-black leading-none mb-6 tracking-tighter">
                Alejandra <br /> <span className="text-[#F0C65A]">Montoya</span>
              </h2>
              <p className="text-pink-100 text-xl font-bold uppercase tracking-[0.4em] mb-12 flex items-center justify-center lg:justify-start gap-3">
                <span className="w-12 h-[2px] bg-[#F0C65A] hidden lg:block" />
                Asesor Turístico
              </p>

              <div className="space-y-5">
                {contactInfo.map((item, idx) => (
                  <Link 
                    key={idx} 
                    href={item.href}
                    className="flex items-center gap-5 text-white hover:text-[#F0C65A] transition-all group group-hover:translate-x-2"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-[#EB268F] transition-all shadow-lg border border-white/10">
                      {item.icon}
                    </div>
                    <span className="font-bold text-sm md:text-base tracking-tight">{item.text}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Columna Derecha: QR y Certificaciones */}
            <div className="lg:col-span-7" data-aos="fade-left">
              <div className="grid md:grid-cols-2 gap-8">
                
                {/* Caja del QR Real */}
                <div className="bg-white p-10 rounded-[3.5rem] shadow-2xl flex flex-col items-center justify-center text-center relative group">
                  <div className="relative w-56 h-56 mb-8 p-4 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200 group-hover:border-[#EB268F] transition-colors">
                    <Image 
                      src="/qrig.png" 
                      alt="WhatsApp QR Alejandra Montoya" 
                      fill 
                      className="object-contain p-2"
                    />
                  </div>
                  <p className="text-slate-900 font-black uppercase text-[11px] tracking-[0.15em] leading-relaxed">
                    Escanea para <br /> 
                    <span className="text-[#EB268F]">Conectar Ahora</span>
                  </p>
                </div>

                {/* Sellos e Instituciones */}
                <div className="flex flex-col gap-6">
                  {/* RNT Box */}
                  <div className="bg-slate-900/40 backdrop-blur-md border border-white/20 p-8 rounded-[3rem] flex flex-col items-center justify-center text-center flex-grow">
                    <div className="w-12 h-12 bg-[#F0C65A] rounded-full flex items-center justify-center text-slate-900 mb-4 shadow-xl">
                      <ShieldCheck size={28} />
                    </div>
                    <p className="text-[#F0C65A] font-black text-3xl italic mb-1">RNT 272928</p>
                    <p className="text-white text-[10px] font-bold uppercase tracking-[0.2em] opacity-80">Registro Nacional de Turismo</p>
                  </div>
                  
                  {/* Logos Institucionales Box */}
                  <div className="bg-white p-8 rounded-[3rem] shadow-2xl flex flex-col items-center justify-center gap-6">
                    <div className="flex items-center gap-8 w-full justify-center">
                      <div className="relative w-16 h-10">
                        <Image src="/colombia.png" alt="Colombia Logo" fill className="object-contain" />
                      </div>
                      <div className="w-[1px] h-8 bg-slate-200" />
                      <div className="relative w-20 h-10">
                        <Image src="/mexico.png" alt="México Logo" fill className="object-contain" />
                      </div>
                    </div>
                    <div className="text-center">
                      <span className="text-slate-400 text-[8px] font-black uppercase leading-tight tracking-widest">
                        Marcas registradas propiedad de la <br /> Secretaría de Turismo
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>

        {/* Footer de contacto: Ubicación */}
        <div className="mt-16 flex justify-center" data-aos="fade-up">
          <div className="group bg-slate-900/60 backdrop-blur-xl px-12 py-6 rounded-full border border-white/10 flex items-center gap-5 hover:border-[#F0C65A] transition-all cursor-default">
            <div className="w-10 h-10 bg-[#F0C65A] rounded-full flex items-center justify-center text-slate-900 group-hover:scale-110 transition-transform">
              <MapPin size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-black uppercase tracking-[0.2em] text-[10px]">Bogotá, Colombia</span>
              <span className="text-slate-400 font-bold uppercase tracking-tighter text-[9px]">Gestión Logística Nacional e Internacional</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;