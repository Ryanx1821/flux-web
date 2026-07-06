import Header from "@/components/header"
import Footer from "@/components/footer"
import FaqAccordion from "@/components/faq-accordion"
import { MessageSquare, Mail, FileText } from "lucide-react"

export const metadata = {
  title: "Help Center - Flux",
  description: "Get support and find answers to frequently asked questions.",
}

export default function HelpPage() {
  const faqs = [
    { question: "How do I download the loader?", answer: "After purchasing, you will receive an email with your license key and a download link for the Flux Loader. You can also find this link in your Komerza order confirmation." },
    { question: "Is everything easy to set up?", answer: "Yes. All our products feature detailed onboarding guides. Setups take less than 5 minutes, and our 24/7 staff is available if you need help." },
    { question: "What payment methods do you accept?", answer: "We accept Credit/Debit Cards (Visa, Mastercard, AMEX), Cash App Pay, Apple Pay, and Cryptocurrencies (BTC, LTC, ETH)." },
    { question: "Will I get banned?", answer: "We design all products with strict security standards using ring0 drivers. However, since game modifications always carry inherent risks, we recommend using a secondary account." },
    { question: "Are updates released quickly after patches?", answer: "Yes. Our team monitors game updates instantly. Software updates are typically rolled out within 2-24 hours after a game patch, free of charge." },
    { question: "Can I share my account or license key?", answer: "No. License keys are Hardware ID (HWID) locked. Sharing keys or accounts will result in an automatic permanent ban from our services." },
  ];

  return (
    <div className="min-h-screen text-white bg-[#050505] overflow-hidden">
      <Header />

      <main className="relative pt-32 pb-24 z-10">
        <div className="glow-orb pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 h-[400px] w-[400px] rounded-full opacity-30 blur-[150px] z-0" />

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="text-xs font-black text-red-500 uppercase tracking-widest block mb-2">Support</span>
            <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight uppercase">
              Help Center
            </h1>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Need assistance? Browse our knowledge base or reach out to our dedicated support team.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 max-w-md mx-auto mb-20">
            <div className="group relative rounded-3xl p-8 text-center bg-[#050505] border border-white/5 hover:border-red-500/40 transition-all duration-500 shadow-2xl hover:shadow-[0_0_40px_rgba(211,1,1,0.15)] transform hover:-translate-y-2 cursor-pointer overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 pointer-events-none" />
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-red-500/10 flex items-center justify-center mx-auto mb-6 border border-red-500/20 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 shadow-lg shadow-red-500/10">
                  <MessageSquare className="w-8 h-8 text-red-500" />
                </div>
                <h3 className="text-xl font-black text-white mb-3 uppercase tracking-wide">Discord Support</h3>
                <p className="text-sm text-gray-400 mb-6 font-medium">Open a ticket in our Discord server for the fastest response.</p>
                <a href="https://discord.gg/fluxcheats" className="text-red-400 text-sm font-black uppercase tracking-widest group-hover:text-red-300 transition-colors">Join Discord →</a>
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-black text-white uppercase tracking-tight mb-8 text-center">Frequently Asked Questions</h2>
            <FaqAccordion faqs={faqs} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
