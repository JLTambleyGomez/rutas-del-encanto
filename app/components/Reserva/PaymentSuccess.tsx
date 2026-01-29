'use client';

import { useEffect, useState } from 'react';
import { CheckCircle, XCircle, AlertCircle, Clock, Loader2, Home, RefreshCcw } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation'
interface Props {
    status: string;
    orderId: string;
}

export default function PaymentStatusView({ status, orderId }: Props) {
    const router = useRouter();
    const [bookingData, setBookingData] = useState<any>(null);
    const [loading, setLoading] = useState(status === 'approved');

    useEffect(() => {
        // Solo buscamos datos en la DB si el pago fue aprobado
        if (status === 'approved' && orderId) {
            fetch(`/api/bookings/status/${orderId}`)
                .then(res => res.json())
                .then(data => {
                    setBookingData(data);
                    setLoading(false);
                })
                .catch(() => setLoading(false));
        }
    }, [status, orderId]);

    // 1. Estado de Carga (mientras verificamos la aprobación)
    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <Loader2 className="animate-spin text-lime-400 w-12 h-12 mb-4" />
            <p className="text-stone-400 font-mono text-xs uppercase tracking-widest">Verificando Reserva...</p>
        </div>
    );

    // 2. Definición de Configuración según Status
    const configs: Record<string, any> = {
        approved: {
            icon: <CheckCircle className="text-lime-400 w-16 h-16" />,
            title: "¡Reserva Confirmada!",
            desc: bookingData ? `Gracias ${bookingData.userName}, la selva te espera.` : "Tu pago ha sido procesado con éxito.",
            color: "text-lime-400",
            showDetails: true
        },
        rejected: {
            icon: <XCircle className="text-red-500 w-16 h-16" />,
            title: "Pago Rechazado",
            desc: "Tu entidad bancaria no autorizó la transacción. Por favor, intenta con otro medio de pago.",
            color: "text-red-500",
            showRetry: true
        },
        failed: {
            icon: <AlertCircle className="text-orange-500 w-16 h-16" />,
            title: "Error en el Proceso",
            desc: "Hubo un problema técnico al procesar el pago. No se ha realizado ningún cargo.",
            color: "text-orange-500",
            showRetry: true
        },
        pending: {
            icon: <Clock className="text-yellow-500 w-16 h-16" />,
            title: "Pago Pendiente",
            desc: "Tu pago está siendo procesado por Bold. Te avisaremos por correo cuando se confirme.",
            color: "text-yellow-500",
            showDetails: false
        }
    };

    const current = configs[status.toLowerCase()] || configs.failed;

    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center animate-in fade-in zoom-in duration-500">
            <div className="mb-6">{current.icon}</div>

            <h1 className={`text-4xl md:text-5xl font-serif italic text-white mb-4`}>
                {current.title}
            </h1>

            <p className="text-stone-400 max-w-md mx-auto mb-8">
                {current.desc}
            </p>

            {/* Detalles de Reserva (Solo si es Approved) */}
            {current.showDetails && bookingData && (
                <div className="bg-zinc-900 border border-white/10 p-6 rounded-[2rem] w-full max-w-sm text-left mb-8">
                    <p className="text-[10px] uppercase tracking-widest text-stone-500 mb-4 font-bold border-b border-white/5 pb-2">Resumen de Estancia</p>
                    <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-stone-500">Check-in:</span>
                            <span className="text-white">{new Date(bookingData.startDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-stone-500">Check-out:</span>
                            <span className="text-white">{new Date(bookingData.endDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between text-sm pt-2 border-t border-white/5">
                            <span className="text-stone-500">Orden:</span>
                            <span className="text-lime-400 font-mono">{orderId}</span>
                        </div>
                    </div>
                </div>
            )}

            {/* Botones de Acción */}
            <div className="flex flex-col sm:flex-row gap-4">
                {current.showRetry ? (
                    <button
                        onClick={() => router.back()} // 👈 Esto lo devuelve al formulario tal como lo dejó
                        className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-lime-400 transition-all flex items-center gap-2"
                    >
                        <RefreshCcw size={18} /> Try Again
                    </button>
                ) : (
                    <Link
                        href="/"
                        className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-lime-400 transition-all flex items-center gap-2"
                    >
                        <Home size={18} /> Volver al Inicio
                    </Link>
                )}
            </div>
        </div>
    );
}