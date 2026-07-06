import Link from "next/link"
import { Shield, Zap, Clock, Star, MessageCircle, ChevronRight, ShieldCheck, Trophy, CreditCard, ShoppingCart } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import FaqAccordion from "@/components/faq-accordion"

import { getProducts } from "@/lib/komerza"

const MOCK_PRODUCTS = [
  { id: "mock-1", name: "Flux Rust", category: "RUST", description: "Highly optimized external cheat for Rust featuring highly customizable Aimbot, full Visuals/ESP, and customizable misc features.", price: 7.99, rating: 4.9, imageUrl: null as string | null },
  { id: "mock-2", name: "Flux FN", category: "FORTNITE", description: "Premium Fortnite external software. Undetected aim assistance, visual layouts, and hardware safety layers.", price: 5.99, rating: 5.0, imageUrl: null as string | null },
  { id: "mock-3", name: "Flux CS2", category: "CS2", description: "Undetected CS2 software with humanized aimbot, silent aim, and detailed ESP configurations.", price: 4.99, rating: 4.8, imageUrl: null as string | null }
];

export default async function Home() {

  let liveProducts = null;
  try {
    liveProducts = await getProducts();
  } catch (e) {
    console.error("Failed to load live products", e);
  }

  const productsToDisplay = (liveProducts && liveProducts.length > 0)
    ? liveProducts.slice(0, 3).map((p: any) => ({
      id: p.id,
      name: p.name,
      category: "PREMIUM", // Komerza doesn't have category at root, so defaulting or using meta
      description: p.description || "Premium product.",
      price: p.variants && p.variants.length > 0
        ? Math.min(...p.variants.map((v: any) => v.cost || v.price || 0)).toFixed(2)
        : p.price || p.cost || "0.00",
      rating: 5.0, // Mock rating since Komerza might not have a simple rating field
      imageUrl: p.imageUrl
    }))
    : MOCK_PRODUCTS;

  return (
    <div className="min-h-screen text-white bg-[#050505] overflow-hidden">
      <Header />
      <main className="relative">
        {/* Decorative background glows */}
        <div className="glow-orb pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 h-[600px] w-[600px] rounded-full opacity-50 blur-[150px] z-0" />
        <div className="glow-orb pointer-events-none absolute top-[900px] right-0 h-[400px] w-[400px] rounded-full opacity-30 blur-[120px] z-0" />

        {/* Hero Section */}
        <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 z-10">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-4xl mx-auto text-center space-y-8">


              <h1 className="text-5xl sm:text-7xl font-black tracking-tight leading-[1.1] max-w-4xl mx-auto uppercase">
                The Go-To Store For
                <br />
                <span className="text-[#d30101] relative inline-block hero-display">
                  Premium Cheats
                  <svg className="absolute -bottom-2 sm:-bottom-4 left-0 w-full text-red-500 opacity-90" viewBox="0 0 300 20" preserveAspectRatio="none">
                    <path d="M10 10 Q150 0 290 10" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" className="sketch-underline" vectorEffect="non-scaling-stroke" />
                  </svg>
                </span>
              </h1>

              <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed mt-6">
                Discover a large variety of high-quality private game hacks made by experienced developers. Enjoy fair pricing and attentive customer support.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
                <Link href="/store">
                  <button className="btn-red-gradient rounded-md text-white font-bold px-10 py-5 flex items-center gap-2 uppercase tracking-wide text-sm w-full sm:w-auto justify-center">
                    Check Catalog
                  </button>
                </Link>

                <a href="#" target="_blank" rel="noopener noreferrer">
                  <button className="rounded-md border border-white/10 bg-white/5 hover:bg-white/10 text-white font-bold px-10 py-5 flex items-center gap-2 uppercase tracking-wide text-sm w-full sm:w-auto justify-center transition-colors">
                    Our Discord
                  </button>
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-2xl mx-auto pt-16 text-center border-t border-white/5 mt-12">
                <div className="flex flex-col items-center justify-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-white">100%</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider">Undetected</div>
                  </div>
                </div>
                <div className="flex flex-col items-center justify-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-white">Instant</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider">Delivery</div>
                  </div>
                </div>
                <div className="hidden md:flex flex-col items-center justify-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-white">24/7</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider">Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Store Section */}
        <section className="py-24 z-10 relative bg-[#050505] border-t border-white/5 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-red-500/5 blur-[120px] rounded-full pointer-events-none" />
          <div className="container mx-auto px-4 sm:px-6 relative z-10">
            <div className="text-center mb-16">
              <span className="text-xs font-black text-red-500 uppercase tracking-widest block mb-2">Our Catalog</span>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight uppercase">
                Featured Products
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {productsToDisplay.map((product: any) => (
                <Link 
                  href="/store" 
                  key={product.id} 
                  className="group relative rounded-3xl overflow-hidden cursor-pointer bg-[#050505] border border-white/5 hover:border-red-500/40 transition-all duration-500 aspect-video flex flex-col shadow-2xl hover:shadow-[0_0_40px_rgba(211,1,1,0.15)] transform hover:-translate-y-2"
                >
                  {/* Inner Glow on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500 z-10" />
                  <div className="absolute inset-0 bg-red-500/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                  
                  {/* Image Container */}
                  {product.imageUrl ? (
                    <img src={product.imageUrl} alt={product.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out z-0" />
                  ) : (
                    <div className="absolute inset-0 bg-[url('https://blastaim.com/_next/static/media/grid.pattern.svg')] opacity-20 group-hover:scale-110 transition-transform duration-1000 ease-out z-0" />
                  )}
                  
                  {/* Content Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-end p-8 z-20">
                     {/* This container slides up on hover */}
                     <div className="transform translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out flex flex-col gap-3">
                       <div className="flex items-center justify-between">
                         <span className="text-xs font-black text-red-500 uppercase tracking-widest bg-red-500/10 px-3 py-1 rounded-full border border-red-500/20 backdrop-blur-md">
                           {product.category}
                         </span>
                         <span className="text-sm font-black text-white bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 shadow-xl">
                           Starts at ${product.price}
                         </span>
                       </div>
                       <h3 className="text-2xl font-black text-white uppercase tracking-tight drop-shadow-lg">{product.name}</h3>
                     </div>
                     
                     {/* Default Fallback Title (Fades out on hover) */}
                     {!product.imageUrl && (
                       <div className="absolute inset-0 flex items-center justify-center group-hover:opacity-0 transition-opacity duration-500 p-6 text-center">
                         <span className="font-black text-white/40 uppercase tracking-widest text-2xl">{product.name}</span>
                       </div>
                     )}
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-16 text-center">
              <Link href="/store">
                <button className="btn-red-gradient rounded-md text-white font-bold px-8 py-4 flex items-center gap-2 uppercase tracking-wide text-sm mx-auto justify-center">
                  View Full Catalog <ChevronRight className="w-4 h-4" />
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 z-10 relative bg-[#050505] border-t border-white/5 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-red-500/5 blur-[120px] rounded-full pointer-events-none" />
          <div className="container mx-auto px-4 sm:px-6 relative z-10">
            <div className="text-center mb-16">
              <span className="text-xs font-black text-red-500 uppercase tracking-widest block mb-2">Knowledge Base</span>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight uppercase">
                Frequently Asked Questions
              </h2>
            </div>

            <FaqAccordion
              faqs={[
                { question: "Is everything easy to set up?", answer: "Yes. All our products feature detailed onboarding guides. Setups take less than 5 minutes, and our 24/7 staff is available if you need help." },
                { question: "What payment methods do you accept?", answer: "We accept Credit/Debit Cards (Visa, Mastercard, AMEX), Cash App Pay, Apple Pay, and Cryptocurrencies (BTC, LTC, ETH)." },
                { question: "Will I get banned?", answer: "We design all products with strict security standards. However, since game modifications carry risks, we recommend using a backup account and following safety guides." },
                { question: "Are updates released quickly after patches?", answer: "Yes. Our team monitors game updates instantly. Software updates are typically rolled out within 2-24 hours after a game patch, free of charge." }
              ]}
            />
          </div>
        </section>

      </main>

      <Footer />
    </div>
  )
}
