'use client';

import { useEffect, useMemo, useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import { ArrowLeftCircle, Receipt, Calendar, User, Moon, Users, CreditCard, Loader2 } from 'lucide-react';

declare global {
    interface Window {
        BoldCheckout: any; // Ojo: Es con B mayúscula en el SDK real
    }
}

export default function Checkout({
    selectedCabanas,
    selectedDates,
    selectedServices,
    userData,
    numberOfPeople,
    onBack,
    onNext
}: any) {
    const [isScriptLoaded, setIsScriptLoaded] = useState(false);
    const [subTotal, setSubTotal] = useState(0);

    // 1. Cargar el SDK de Bold dinámicamente
    useEffect(() => {
        const script = document.createElement('script');
        // Script oficial de Bold para el Checkout
        script.src = 'https://checkout.bold.co/library/boldPaymentButton.js';
        script.async = true;
        script.onload = () => setIsScriptLoaded(true);
        script.onerror = () => toast.error('Error al cargar la pasarela de Bold');
        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
        };
    }, []);

    // Cálculos de precios
    const { nights, nightsLabel } = useMemo(() => {
        if (!selectedDates.startDate || !selectedDates.endDate) return { nights: 0, nightsLabel: '0 noches' };
        const diff = Math.ceil((selectedDates.endDate.getTime() - selectedDates.startDate.getTime()) / (1000 * 60 * 60 * 24));
        return { nights: diff, nightsLabel: diff === 1 ? '1 noche' : `${diff} noches` };
    }, [selectedDates]);

    const totalPrice = useMemo(() => {
        const cabanasSubtotal = selectedCabanas.reduce((acc: number, cabana: any) => acc + (nights * cabana.pricePerNight * numberOfPeople), 0);
        const servicesSubtotal = selectedServices.reduce((acc: number, s: any) => acc + (s.price * s.quantity * numberOfPeople), 0);
        setSubTotal(cabanasSubtotal + servicesSubtotal);
        return (cabanasSubtotal + servicesSubtotal) * 0.95
    }, [selectedCabanas, selectedServices, nights, numberOfPeople]);

    // 2. Función para abrir Bold Corregida
    const handleBoldPayment = async () => {
        if (!window.BoldCheckout) return;

        // 1. Extraer el ID de la cabaña (o cabañas) seleccionada
        // Si solo permites una cabaña por reserva:
        const cabanaId = selectedCabanas[0]?.id;

        // Si permites varias, podrías unirlas: const cabanaId = selectedCabanas.map(c => c.id).join(',');

        if (!cabanaId) {
            toast.error("No se encontró información de la cabaña");
            return;
        }

        const orderId = `RES-${Date.now()}`;
        const amount = (totalPrice).toString(); // Asegúrate de que el precio ya sea el final en COP
        const currency = 'COP';

        try {
            const res = await fetch('/api/bold/sign', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ orderId, amount, currency }),
            });

            const { signature } = await res.json();

            await fetch('/api/bookings', {
                method: 'POST',
                body: JSON.stringify({
                    orderId,
                    cabanaId,
                    amount,
                    userEmail: userData.email,
                    userName: userData.name,
                    startDate: selectedDates.startDate,
                    endDate: selectedDates.endDate,
                })
            });

            const checkout = new window.BoldCheckout({
                orderId: orderId,
                currency: currency,
                amount: amount,
                apiKey: process.env.NEXT_PUBLIC_BOLD_API_KEY,
                integritySignature: signature,
                description: `Reserva Cabaña ${selectedCabanas[0]?.name}`,
                metadata: { reference: orderId },
                onResponse: (response: any) => {
                    if (response.status === 'approved') onNext();
                }
            });

            checkout.open();
        } catch (error) {
            console.error("Error Bold:", error);
            toast.error("Error al procesar el pago");
        }
    };

    return (
        <div className="min-h-screen py-20 px-4 flex items-center justify-center bg-transparent">
            <ToastContainer theme="dark" />

            <div className="w-full max-w-4xl bg-white rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:row transition-all duration-500 animate-in fade-in zoom-in">

                {/* PANEL IZQUIERDO: RESUMEN */}
                <div className="bg-[#f8f8f8] text-stone-900 p-10 md:w-5/12 flex flex-col justify-between border-r border-stone-200">
                    <div>
                        <div className="flex items-center gap-2 text-red-600 mb-8">
                            <Receipt size={32} />
                            <span className="font-black text-2xl tracking-tighter italic">BOLD.</span>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-center gap-3 text-stone-600">
                                <Users size={18} />
                                <span className="text-sm">{numberOfPeople} Huéspedes</span>
                            </div>
                            <div className="flex items-center gap-3 text-stone-600">
                                <Moon size={18} />
                                <span className="text-sm font-bold">{nightsLabel} de estancia</span>
                            </div>
                        </div>
                    </div>

                    {/* PANEL IZQUIERDO: RESUMEN ACTUALIZADO */}
                    <div className="mt-12 pt-8 border-t border-stone-200">
                        <div className="flex justify-between items-end mb-2">
                            <div>
                                <p className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">Subtotal</p>
                                <span className="text-xl text-stone-500 line-through decoration-red-400">
                                    ${subTotal.toLocaleString()}
                                </span>
                            </div>
                            <div className="text-right">
                                <span className="bg-green-100 text-green-700 text-[10px] px-2 py-1 rounded-full font-bold">
                                    -5% WEB DISCOUNT
                                </span>
                            </div>
                        </div>

                        <p className="text-[10px] uppercase tracking-widest text-stone-400 mb-1 font-bold">Total COP</p>
                        <div className="flex items-baseline gap-2">
                            <span className="text-5xl font-black text-stone-900 tracking-tighter">
                                ${totalPrice.toLocaleString()}
                            </span>
                        </div>
                    </div>
                </div>

                {/* PANEL DERECHO: ACCIÓN */}
                <div className="p-10 md:w-7/12 bg-white flex flex-col justify-center items-center text-center">
                    <div className="mb-8">
                        <div className="w-20 h-20 bg-red-50 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                            <CreditCard size={40} />
                        </div>
                        <h3 className="text-2xl font-bold text-stone-900">Finalizar Reserva</h3>
                        <p className="text-stone-500 text-sm mt-2 max-w-[250px]">Paga de forma segura con tarjetas de crédito, PSE o efectivo.</p>
                    </div>

                    <button
                        onClick={handleBoldPayment}
                        disabled={!isScriptLoaded}
                        className={`w-full py-5 rounded-2xl font-bold text-lg transition-all shadow-lg flex items-center justify-center gap-3 ${isScriptLoaded
                            ? 'bg-red-600 text-white hover:bg-red-700 hover:shadow-red-200'
                            : 'bg-stone-200 text-stone-400 cursor-not-allowed'
                            }`}
                    >
                        {!isScriptLoaded ? (
                            <> <Loader2 className="animate-spin" /> Cargando Pasarela... </>
                        ) : (
                            'Pagar ahora con Bold'
                        )}
                    </button>

                    <button onClick={onBack} className="mt-8 text-stone-400 hover:text-stone-900 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                        <ArrowLeftCircle size={16} /> Volver a edición
                    </button>
                </div>
            </div>
        </div>
    );
}