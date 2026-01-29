import { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle, MapPin, ShieldCheck, Briefcase } from 'lucide-react';
import PaymentStatusView from "@/app/components/Reserva/PaymentSuccess";

export const metadata: Metadata = {
    title: 'Reservation Confirmed | Îkü Amazon Reserve',
    robots: 'noindex, nofollow', // 👈 Importante: Solo para clientes reales
};

export default async function SuccessPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
    const params = await searchParams;
    const status = params['bold-tx-status'] || 'failed';
    const orderId = params['bold-order-id'] || '';

    return (
        <main className="min-h-screen bg-zinc-950 text-white pt-32 pb-20 px-6">
            <div className="max-w-4xl mx-auto">

                {/* Reutilizamos tu vista de estado (ahora en inglés) */}
                <PaymentStatusView
                    status={status}
                    orderId={orderId}
                />

                {status === 'approved' && (
                    <div className="mt-16 animate-in fade-in slide-in-from-bottom-10 duration-1000">
                        <h2 className="text-3xl font-bold mb-8 text-center text-lime-400">
                            Your Amazon Travel Guide
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Instrucción 1: Packing List */}
                            <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
                                <Briefcase className="text-lime-400 mb-4" size={32} />
                                <h3 className="text-xl font-bold mb-3 text-white">What to pack?</h3>
                                <ul className="text-slate-400 space-y-2 text-sm">
                                    <li>• Light, long-sleeved clothes (protect from mosquitoes)</li>
                                    <li>• Waterproof boots or trekking shoes</li>
                                    <li>• Organic repellent & high-SPF sunscreen</li>
                                    <li>• Personal flashlight & power bank</li>
                                </ul>
                            </div>

                            {/* Instrucción 2: Health */}
                            <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
                                <ShieldCheck className="text-lime-400 mb-4" size={32} />
                                <h3 className="text-xl font-bold mb-3 text-white">Health & Safety</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">
                                    Yellow Fever vaccination is highly recommended. Please bring your certificate.
                                    Leticia is a safe town, and our staff will meet you at the airport.
                                </p>
                            </div>

                            {/* Instrucción 3: How to get there */}
                            <div className="p-8 bg-white/5 rounded-3xl border border-white/10 md:col-span-2">
                                <MapPin className="text-lime-400 mb-4" size={32} />
                                <h3 className="text-xl font-bold mb-3 text-white">Arrival at Leticia</h3>
                                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                                    Once you land at Vasquez Cobo Airport (LET), a private transport from <strong>Îkü Reserve</strong> will be waiting for you.
                                    The boat ride to the reserve takes approximately 25 minutes through the Amazon river.
                                </p>
                                <div className="inline-block px-4 py-2 bg-lime-500/20 text-lime-400 rounded-full text-xs font-bold uppercase tracking-widest">
                                    Let us know your flight number via WhatsApp
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 text-center">
                            <Link
                                href="https://wa.me/+573232213577"
                                className="inline-block bg-lime-500 hover:bg-lime-600 text-black font-bold py-4 px-10 rounded-full transition-all scale-105"
                            >
                                Chat with our Concierge on WhatsApp
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}