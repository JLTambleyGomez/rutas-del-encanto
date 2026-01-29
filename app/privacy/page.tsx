import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | Îkü Amazon Reserve',
  description: 'Learn how we protect your personal data and ensure secure transactions at Îkü Amazon Reserve.',
  robots: 'noindex, follow', // No queremos que compita en SEO, pero que Google la rastree para confianza
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white pt-32 pb-20 px-6">
      <div className="max-w-3xl mx-auto prose prose-invert prose-lime">
        <h1 className="text-4xl font-bold mb-8 text-lime-400">Privacy Policy</h1>
        
        <p className="text-stone-400 mb-8 italic">
          Your privacy is sacred to us, just like the jungle. 
          Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </p>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-white mb-4">1. Data Collection</h2>
          <p className="text-slate-300">
            We collect information you provide directly to us when booking a stay, such as your name, email address, phone number, and any flight details for your pickup in Leticia.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-white mb-4">2. Payment Security</h2>
          <p className="text-slate-300">
            We do not store your credit card information on our servers. All payments are processed through <strong>Bold</strong> or <strong>PayPal</strong>, which are PCI-DSS compliant. Your financial data is encrypted and handled only by these secure providers.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-white mb-4">3. Use of Information</h2>
          <p className="text-slate-300">
            The information we collect is used solely to:
          </p>
          <ul className="text-slate-300 space-y-2 mt-4">
            <li>• Confirm and manage your reservations.</li>
            <li>• Coordinate your transport from Leticia to the Reserve.</li>
            <li>• Send important updates about your stay or safety alerts.</li>
            <li>• Comply with Colombian tourism regulations.</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-white mb-4">4. Sharing with Third Parties</h2>
          <p className="text-slate-300">
            We do not sell or rent your personal data. We only share information with local transport providers (boat captains) and indigenous community guides strictly necessary for your logistics and safety.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-white mb-4">5. Your Rights</h2>
          <p className="text-slate-300">
            You have the right to access, correct, or delete your personal data at any time. To exercise these rights, please contact us at <strong>contacto@reservaiku.com</strong>.
          </p>
        </section>

        <div className="mt-16 p-8 bg-lime-500/5 rounded-3xl border border-lime-500/20 text-center">
          <p className="text-stone-400 text-sm">
            By using our website, you consent to our Privacy Policy. 
            Îkü Amazon Reserve is committed to protecting the biodiversity of the Amazon and the privacy of its guests.
          </p>
        </div>
      </div>
    </main>
  );
}