import Header from "@/components/header"
import Footer from "@/components/footer"
import { Star } from "lucide-react"

const ALL_REVIEWS = [
  { name: "Exel", initial: "E", time: "3w ago", text: "Best support I've ever received. Been using for weeks, zero issues. Highly recommend.", rating: 5 },
  { name: "beatboxing_duck", initial: "b", time: "3w ago", text: "Fast support, best in the game. Still going strong, no bans.", rating: 5 },
  { name: "Kaspar", initial: "K", time: "3w ago", text: "Very good support. Product's been running clean, no problems at all.", rating: 5 },
  { name: "houtexans92", initial: "h", time: "3w ago", text: "Legit seller — fully recommend buying from this guy. Been using it for a while now with zero bans.", rating: 5 },
  { name: "Lakai", initial: "L", time: "3w ago", text: "Super fast support and the product works great. No bans, no drama. W.", rating: 5 },
  { name: "GhostProtocol", initial: "G", time: "1m ago", text: "Aimbot is highly configurable and very smooth. Doesn't snap awkwardly like others.", rating: 5 },
  { name: "Viper23", initial: "V", time: "1m ago", text: "Been looking for a reliable provider for months. Flux is exactly what I needed.", rating: 5 },
  { name: "Shadow_x", initial: "S", time: "2m ago", text: "ESP is very clean and doesn't clutter the screen. Performance drop is unnoticeable.", rating: 4 },
  { name: "Omega", initial: "O", time: "2m ago", text: "Got the Spoofer and it worked instantly. Cleared my previous HWID flag without issues.", rating: 5 }
];

export const metadata = {
  title: "Customer Reviews - Flux",
  description: "Read testimonials from our satisfied customers.",
}

export default function ReviewsPage() {
  return (
    <div className="min-h-screen text-white bg-[#050505] overflow-hidden">
      <Header />

      <main className="relative pt-32 pb-24 z-10">
        <div className="glow-orb pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 h-[400px] w-[400px] rounded-full opacity-30 blur-[150px] z-0" />
        
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="text-xs font-black text-red-500 uppercase tracking-widest block mb-2">Testimonials</span>
            <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight uppercase">
              Customer Reviews
            </h1>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Don't just take our word for it. See what thousands of satisfied customers have to say about our products and support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {ALL_REVIEWS.map((rev, i) => (
              <div key={i} className="group relative rounded-3xl overflow-hidden cursor-default bg-[#050505] border border-white/5 hover:border-red-500/40 transition-all duration-500 flex flex-col shadow-2xl hover:shadow-[0_0_40px_rgba(211,1,1,0.15)] transform hover:-translate-y-2 p-8">
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 pointer-events-none" />
                
                <div className="relative z-10 flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-red-500/10 flex items-center justify-center text-base font-bold text-red-500 border border-red-500/20">
                      {rev.initial}
                    </div>
                    <div>
                      <div className="text-white font-bold text-sm">{rev.name}</div>
                      <div className="text-gray-500 text-xs">{rev.time}</div>
                    </div>
                  </div>
                </div>
                <div className="relative z-10 flex gap-1 mb-4">
                  {[...Array(5)].map((_, idx) => (
                    <Star 
                      key={idx} 
                      className={`w-4 h-4 drop-shadow-[0_0_8px_rgba(239,68,68,0.5)] ${idx < rev.rating ? 'text-red-500 fill-red-500' : 'text-[#1a1a1a] fill-[#1a1a1a]'}`} 
                    />
                  ))}
                </div>
                <p className="relative z-10 text-gray-300 text-sm leading-relaxed font-medium">"{rev.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
