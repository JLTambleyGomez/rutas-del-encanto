import { Metadata } from 'next';
import { siteUrl } from "@/lib/seo";
export const metadata: Metadata = {
    title: 'Terms and Conditions | Îkü Amazon Reserve',
    description: 'Legal terms, cancellation policies, and safety regulations for your stay at Îkü Amazon Reserve.',
};

const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
        {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": siteUrl
        },
        {
            "@type": "ListItem",
            "position": 2,
            "name": "Terms and Conditions",
            "item": `${siteUrl}/terms`
        }
    ]
};

export default function TermsPage() {
    return (
        <main className="min-h-screen bg-zinc-950 text-white pt-32 pb-20 px-6">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
            />

            <div className="max-w-3xl mx-auto prose prose-invert prose-lime">
                <h1 className="text-4xl font-bold mb-8 text-lime-400">Terms & Conditions</h1>

                <p className="text-stone-400 mb-8">
                    Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>

                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-white mb-4">1. Booking and Payments</h2>
                    <p className="text-slate-300">
                        By booking a stay at Îkü Amazon Reserve, you agree to pay the total amount specified during the checkout process.
                        Payments are processed securely via Bold or PayPal. Your reservation is only confirmed once the payment is successfully processed.
                    </p>
                </section>

                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-white mb-4">2. Cancellation Policy</h2>
                    <ul className="text-slate-300 space-y-2">
                        <li>• Cancellations made 15 days or more before check-in: 100% refund.</li>
                        <li>• Cancellations made between 7 and 14 days before check-in: 50% refund.</li>
                        <li>• Cancellations made less than 7 days before check-in: No refund.</li>
                        <li>• No-shows will be charged the full amount of the reservation.</li>
                    </ul>
                </section>

                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-white mb-4">3. Nature and Safety Risks</h2>
                    <p className="text-slate-300">
                        Îkü Reserve is located in a remote jungle environment. By visiting, guests acknowledge the inherent risks of nature, including wildlife encounters and weather-related changes.
                        Guests are responsible for having their own travel insurance and required vaccinations (Yellow Fever is highly recommended).
                    </p>
                </section>

                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-white mb-4">4. Guest Conduct</h2>
                    <p className="text-slate-300">
                        We respect the Tikuna indigenous community and the ecosystem. Any behavior that harms the environment,
                        local culture, or other guests will result in immediate eviction without refund.
                    </p>
                </section>

                <section className="mb-10 text-center pt-10 border-t border-white/10">
                    <p className="text-stone-500 text-sm">
                        Questions about our terms? Contact us at <span className="text-lime-400">reservas@reservaiku.com</span>
                    </p>
                </section>
            </div>
        </main>
    );
}