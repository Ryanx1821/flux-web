import Header from "@/components/header"
import Footer from "@/components/footer"
import { getStoreDetails } from "@/lib/komerza"

export const metadata = {
  title: "Privacy Policy - Flux",
  description: "How we collect, use, and protect your data.",
}

export default async function PrivacyPage() {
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
              Privacy Policy
            </h1>
            <p className="text-gray-400 mt-4">Last Updated: July 2026</p>
          </div>

          {store?.privacyPolicyUrl && (
            <div className="mb-12 flex flex-wrap gap-4 bg-red-500/5 border border-red-500/10 p-6 rounded-2xl">
              <div className="w-full mb-2">
                <span className="text-sm font-bold text-white uppercase tracking-widest">Official Store Policy</span>
                <p className="text-xs text-gray-400 mt-1">View the official privacy policy for our storefront below:</p>
              </div>
              <a href={store.privacyPolicyUrl} target="_blank" rel="noopener noreferrer" className="bg-[#0a0a0a] border border-white/10 hover:border-red-500/50 text-white px-6 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-colors shadow-lg">
                View Official Privacy Policy →
              </a>
            </div>
          )}

          <div className="prose prose-invert prose-red max-w-none space-y-8">
            <section className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 shadow-xl">
              <h2 className="text-2xl font-black text-white uppercase tracking-wide mb-4">1. Information We Collect</h2>
              <p className="text-gray-300 leading-relaxed font-medium mb-4">
                When you interact with our website or use our software, we may collect the following types of information:
              </p>
              <ul className="list-disc pl-5 text-gray-400 space-y-2">
                <li><strong className="text-white">Account Information:</strong> Email address and Discord ID (if linked) used for authentication and support.</li>
                <li><strong className="text-white">Hardware Information:</strong> Your Hardware ID (HWID), IP address, and basic system specifications required for licensing our software and preventing fraud.</li>
                <li><strong className="text-white">Payment Information:</strong> We do not store full credit card details. Payments are processed securely via third-party processors.</li>
              </ul>
            </section>

            <section className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 shadow-xl">
              <h2 className="text-2xl font-black text-white uppercase tracking-wide mb-4">2. How We Use Your Data</h2>
              <p className="text-gray-300 leading-relaxed font-medium mb-4">
                The information we collect is strictly used for operational and security purposes:
              </p>
              <ul className="list-disc pl-5 text-gray-400 space-y-2">
                <li>To authenticate your software license securely and bind it to your unique hardware (HWID locking).</li>
                <li>To prevent fraud, chargebacks, and unauthorized sharing of software keys.</li>
                <li>To provide customer support and deliver important account or software updates.</li>
              </ul>
            </section>

            <section className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 shadow-xl">
              <h2 className="text-2xl font-black text-white uppercase tracking-wide mb-4">3. Data Sharing & Disclosure</h2>
              <p className="text-gray-300 leading-relaxed font-medium">
                We respect your privacy and <strong className="text-white font-black">will never sell, rent, or trade your personal information</strong> to any third parties. Data is only shared with trusted payment processors necessary to facilitate your transactions. In the event of a chargeback dispute, we may provide relevant IP and usage data to the payment processor.
              </p>
            </section>

            <section className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 shadow-xl">
              <h2 className="text-2xl font-black text-white uppercase tracking-wide mb-4">4. Data Security</h2>
              <p className="text-gray-300 leading-relaxed font-medium">
                We implement robust encryption and security protocols to protect your personal data and HWID records. All communications between the software loader and our servers are encrypted to ensure no data is intercepted.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
