import Link from 'next/link';
import { Heart, TreeDeciduous, ArrowLeft } from 'lucide-react';

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-[#0a0f0a] flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-lime-500/10 blur-[120px] rounded-full" />

      <div className="max-w-2xl w-full text-center space-y-8 relative z-10 animate-in fade-in zoom-in duration-700">
        <div className="w-24 h-24 bg-lime-500/20 text-lime-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-lime-500/30">
          <Heart size={48} fill="currentColor" />
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-tight">
          YOU ARE A <br />
          <span className="text-lime-500 italic">JUNGLE GUARDIAN</span>
        </h1>

        <p className="text-slate-400 text-lg md:text-xl leading-relaxed">
          Your donation has been successfully processed. Thanks to you, we can continue 
          protecting the **Palo Sangre** trees and providing sanctuary for the 
          wildlife of the Amazon.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
          <div className="p-6 rounded-3xl bg-white/5 border border-white/10 text-left">
            <TreeDeciduous className="text-lime-500 mb-2" />
            <h3 className="text-white font-bold">Tree Planted</h3>
            <p className="text-sm text-slate-500 text-balance">Your contribution helps us reforest native species.</p>
          </div>
          <div className="p-6 rounded-3xl bg-white/5 border border-white/10 text-left">
            <Heart size={20} className="text-lime-500 mb-2" />
            <h3 className="text-white font-bold">Wildlife Saved</h3>
            <p className="text-sm text-slate-500 text-balance">Direct support for rescued animals in the reserve.</p>
          </div>
        </div>

        <div className="pt-10">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-white font-bold hover:text-lime-400 transition-colors uppercase tracking-widest text-sm"
          >
            <ArrowLeft size={18} /> Back to the Sanctuary
          </Link>
        </div>
      </div>
    </main>
  );
}