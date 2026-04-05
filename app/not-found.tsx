import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0b0e11] px-6 py-24 sm:py-32 lg:px-8 font-sans">
      <div className="text-center">
        {/* Código de error con brillo suave */}
        <p className="text-8xl font-bold text-[#f3ba2f] drop-shadow-[0_0_15px_rgba(243,186,47,0.3)]">
          404
        </p>
        
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#eaecef] sm:text-5xl">
          Conexión Perdida
        </h1>
        
        <p className="mt-6 text-base leading-7 text-[#848e9c] max-w-md mx-auto">
          Parece que esta ruta no existe en el libro de órdenes. 
          Vuelve al panel principal para seguir monitoreando el mercado.
        </p>

        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Link
            href="/"
            className="rounded-md bg-[#f3ba2f] px-6 py-3 text-sm font-semibold text-[#000] shadow-sm hover:bg-[#e2ad26] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3ba2f]"
          >
            Volver al Inicio
          </Link>
          
          <Link 
            href="/soporte" 
            className="text-sm font-semibold text-[#eaecef] hover:text-[#f3ba2f] transition-colors"
          >
            Contactar soporte <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </main>
  );
}