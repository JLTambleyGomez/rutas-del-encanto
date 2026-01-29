'use client';

import { useState, useEffect } from 'react';
import { Heart, TreeDeciduous, Dog, ShieldCheck, Loader2, ArrowRight } from 'lucide-react';
import { toast } from 'react-toastify';

export default function DonationSection() {
    const [amount, setAmount] = useState<number>(50000);
    const [isScriptLoaded, setIsScriptLoaded] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const script = document.createElement('script');
        script.src = 'https://checkout.bold.co/library/boldPaymentButton.js';
        script.async = true;
        script.onload = () => setIsScriptLoaded(true);
        document.body.appendChild(script);
        return () => {
            if (document.body.contains(script)) document.body.removeChild(script);
        };
    }, []);

    const handleDonation = async () => {
        if (!window.BoldCheckout || isLoading) return;
        setIsLoading(true);

        const orderId = `DON-${Date.now()}`;
        const strAmount = amount.toString();

        try {
            const res = await fetch('/api/bold/sign', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ orderId, amount: strAmount, currency: 'COP' }),
            });
            
            const { signature } = await res.json();

            const checkout = new window.BoldCheckout({
                orderId,
                currency: 'COP',
                amount: strAmount,
                apiKey: process.env.NEXT_PUBLIC_BOLD_API_KEY,
                integritySignature: signature,
                description: "Palo Sangre Conservation Donation - Îkü Reserve",
                onResponse: (response: any) => {
                    if (response.status === 'approved') {
                        toast.success("Thank you! Your contribution will protect life in the Amazon.");
                    }
                    setIsLoading(false);
                }
            });
            checkout.open();
        } catch (error) {
            toast.error("Error connecting to the payment gateway");
            setIsLoading(false);
        }
    };

    return (
        <section className="py-20 px-6 bg-[#0a0f0a] relative">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                
                {/* CAUSE INFO */}
                <div className="space-y-6">
                    <div className="flex items-center gap-2 text-lime-400 font-bold text-sm tracking-widest uppercase">
                        <Heart size={16} fill="currentColor" /> Active Conservation
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
                        Adopt a <span className="text-lime-500">Palo Sangre</span>
                    </h2>
                    <p className="text-slate-400 text-lg leading-relaxed">
                        The **Palo Sangre** is a treasure of our jungle, threatened by illegal logging. 
                        Your donation funds forest patrols, reforestation of native species, 
                        and the sanctuary for rescued animals that find a new beginning at **Îkü**.
                        1 USD = 4000COP approximately
                    </p>

                    <div className="flex flex-col gap-4">
                        <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                            <TreeDeciduous className="text-lime-500 mt-1" />
                            <div>
                                <h4 className="font-bold text-white">Forest Surveillance</h4>
                                <p className="text-sm text-slate-400">Protecting hectares of primary forest against logging.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                            <Dog className="text-lime-500 mt-1" />
                            <div>
                                <h4 className="font-bold text-white">Wildlife Rescue</h4>
                                <p className="text-sm text-slate-400">Medical care and safe release of local species.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PAYMENT INTERFACE */}
                <div className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-2xl shadow-lime-900/20">
                    <div className="text-center mb-8">
                        <span className="text-stone-400 text-xs font-bold uppercase tracking-widest">Select an amount</span>
                    </div>

                    <div className="grid grid-cols-3 gap-3 mb-6">
                        {[20000, 50000, 100000].map((v) => (
                            <button
                                key={v}
                                onClick={() => setAmount(v)}
                                className={`py-4 rounded-xl font-bold transition-all border-2 ${amount === v 
                                    ? 'bg-lime-500 border-lime-500 text-white shadow-lg shadow-lime-100' 
                                    : 'border-stone-100 text-stone-500 hover:border-lime-200'}`}
                            >
                                ${v / 1000}k
                            </button>
                        ))}
                    </div>

                    <div className="relative mb-6">
                        <input 
                            type="number" 
                            value={amount}
                            onChange={(e) => setAmount(Number(e.target.value))}
                            className="w-full bg-stone-50 border-2 border-stone-100 rounded-2xl py-5 px-6 text-2xl font-black text-stone-900 focus:border-lime-500 transition-all outline-none"
                            placeholder="Custom amount..."
                        />
                        <span className="absolute right-6 top-1/2 -translate-y-1/2 font-bold text-stone-400">COP</span>
                    </div>

                    <button
                        onClick={handleDonation}
                        disabled={!isScriptLoaded || isLoading}
                        className="w-full py-5 rounded-2xl bg-stone-900 text-white font-black text-lg hover:bg-lime-600 transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50 group"
                    >
                        {isLoading ? <Loader2 className="animate-spin" /> : <>Donate with Bold <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" /></>}
                    </button>

                    <div className="mt-6 flex items-center justify-center gap-2 text-stone-400 text-[10px] font-bold uppercase tracking-widest">
                        <ShieldCheck size={14} className="text-lime-600" /> 100% Secure Transaction
                    </div>
                </div>

            </div>
        </section>
    );
}