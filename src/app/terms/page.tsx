import Header from "@/components/header"
import Footer from "@/components/footer"
import { getStoreDetails } from "@/lib/komerza"

export const metadata = {
  title: "Terms of Service - Flux",
  description: "Terms and conditions for using Flux products and services.",
}

export default async function TermsPage() {
  const store = await getStoreDetails();
  
  return (
    <div className="min-h-screen text-white bg-[#050505] overflow-hidden">
      <Header />

      <main className="relative pt-32 pb-24 z-10">
        <div className="glow-orb pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 h-[400px] w-[400px] rounded-full opacity-30 blur-[150px] z-0" />
        
        <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-4xl">
          <div className="mb-12">
            <span className="text-xs font-black text-red-500 uppercase tracking-widest block mb-2">Legal</span>
            <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight uppercase">
              Terms of Service
            </h1>
            <p className="text-gray-400 mt-4">Last Updated: July 2026</p>
          </div>

          {(store?.termsOfServiceUrl || store?.refundPolicyUrl) && (
            <div className="mb-12 flex flex-wrap gap-4 bg-red-500/5 border border-red-500/10 p-6 rounded-2xl">
              <div className="w-full mb-2">
                <span className="text-sm font-bold text-white uppercase tracking-widest">Official Store Policies</span>
                <p className="text-xs text-gray-400 mt-1">View the official policies for our storefront below:</p>
              </div>
              {store?.termsOfServiceUrl && (
                <a href={store.termsOfServiceUrl} target="_blank" rel="noopener noreferrer" className="bg-[#0a0a0a] border border-white/10 hover:border-red-500/50 text-white px-6 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-colors shadow-lg">
                  View Official Terms →
                </a>
              )}
              {store?.refundPolicyUrl && (
                <a href={store.refundPolicyUrl} target="_blank" rel="noopener noreferrer" className="bg-[#0a0a0a] border border-white/10 hover:border-red-500/50 text-white px-6 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-colors shadow-lg">
                  View Refund Policy →
                </a>
              )}
            </div>
          )}

          <div className="prose prose-invert prose-red max-w-none space-y-8">
            <section className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 shadow-xl">
              <h2 className="text-2xl font-black text-white uppercase tracking-wide mb-4">1. Agreement to Terms</h2>
              <p className="text-gray-300 leading-relaxed font-medium">
                By purchasing, downloading, or using any software or services provided by Flux, you agree to be bound by these Terms of Service. If you do not agree to these terms, you may not access or use our services.
              </p>
            </section>

            <section className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 shadow-xl">
              <h2 className="text-2xl font-black text-white uppercase tracking-wide mb-4">2. Digital Product License</h2>
              <p className="text-gray-300 leading-relaxed font-medium mb-4">
                We grant you a personal, non-exclusive, non-transferable license to use our software for your own personal use. This license is tied strictly to your Hardware ID (HWID).
              </p>
              <ul className="list-disc pl-5 text-gray-400 space-y-2">
                <li>You may not share, resell, or distribute your license key.</li>
                <li>You may not attempt to reverse engineer, crack, or modify the software.</li>
                <li>Violation of these rules will result in an immediate and permanent ban without refund.</li>
              </ul>
            </section>

            <section className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 shadow-xl">
              <h2 className="text-2xl font-black text-white uppercase tracking-wide mb-4">3. Risk & Liability</h2>
              <p className="text-gray-300 leading-relaxed font-medium mb-4">
                Use of our software involves interacting with third-party games and anti-cheat systems. While we implement strict security measures to remain undetected, we cannot guarantee total immunity from account bans or suspensions.
              </p>
              <p className="text-gray-300 leading-relaxed font-medium">
                Flux and its developers are not responsible for any damage, account bans, hardware bans, or loss of digital assets resulting from the use of our software. You use our products entirely at your own risk.
              </p>
            </section>

            <section className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 shadow-xl">
              <h2 className="text-2xl font-black text-white uppercase tracking-wide mb-4">4. Refund Policy</h2>
              <p className="text-gray-300 leading-relaxed font-medium mb-4">
                Due to the nature of our digital, non-tangible products and instant delivery, all sales are final. We do not offer refunds, returns, or exchanges under any circumstances once a license key has been delivered.
              </p>
              <p className="text-gray-300 leading-relaxed font-medium text-red-400">
                Attempting to chargeback or dispute a payment will result in the immediate termination of all licenses and a permanent blacklist from our services.
              </p>
            </section>

            <section className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 shadow-xl">
              <h2 className="text-2xl font-black text-white uppercase tracking-wide mb-4">5. Service Availability</h2>
              <p className="text-gray-300 leading-relaxed font-medium">
                We reserve the right to pause, update, or discontinue any product at any time for security or maintenance reasons. Downtime to update the software for a game patch is standard and no compensation is provided for standard downtime.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
