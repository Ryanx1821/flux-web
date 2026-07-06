import Header from "@/components/header"
import Footer from "@/components/footer"
import { CheckCircle2, AlertCircle, XCircle } from "lucide-react"
import { getProducts } from "@/lib/komerza"

export const metadata = {
  title: "System Status - Flux",
  description: "Check the operational status of our software.",
}

export default async function StatusPage() {
  let liveProducts: any[] = [];
  try {
    liveProducts = (await getProducts()) ?? [];
  } catch (e) {
    console.error("Failed to load products for status page", e);
  }

  const statuses = liveProducts.length > 0 
    ? liveProducts.map(p => {
        const isOutOfStock = p.variants?.every((v: any) => v.stockMode !== 1 && v.stock <= 0);
        return {
          id: p.id,
          name: p.name,
          status: isOutOfStock ? 'updating' : 'operational',
          lastUpdated: isOutOfStock ? 'Updating for new patch...' : 'Updated recently'
        };
      })
    : [];

  return (
    <div className="min-h-screen text-white bg-[#050505] overflow-hidden">
      <Header />

      <main className="relative pt-32 pb-24 z-10">
        <div className="glow-orb pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 h-[400px] w-[400px] rounded-full opacity-30 blur-[150px] z-0" />
        
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="text-xs font-black text-red-500 uppercase tracking-widest block mb-2">Live Monitor</span>
            <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight uppercase">
              System Status
            </h1>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Real-time updates on software compatibility, detection status, and ongoing maintenance.
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-[#0a0a0a] border border-white/5 rounded-2xl overflow-hidden shadow-2xl shadow-red-500/5">
            <div className="p-6 border-b border-white/5 bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-lg font-bold text-white uppercase tracking-wide">All Systems Nominal</span>
              </div>
            </div>
            
            <div className="divide-y divide-white/5">
              {statuses.length > 0 ? statuses.map((item, idx) => (
                <div key={item.id || idx} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/[0.01] transition-colors">
                  <div>
                    <h3 className="text-lg font-black text-white mb-1 uppercase tracking-wider">{item.name}</h3>
                    <p className="text-sm text-gray-500 font-medium">{item.lastUpdated}</p>
                  </div>
                  
                  <div>
                    {item.status === 'operational' && (
                      <div className="flex items-center gap-2 text-green-400 bg-green-400/10 border border-green-400/20 px-4 py-2 rounded-full text-sm font-black uppercase tracking-widest shadow-lg shadow-green-500/10">
                        <CheckCircle2 className="w-4 h-4" /> Undetected
                      </div>
                    )}
                    {item.status === 'updating' && (
                      <div className="flex items-center gap-2 text-yellow-400 bg-yellow-400/10 border border-yellow-400/20 px-4 py-2 rounded-full text-sm font-black uppercase tracking-widest shadow-lg shadow-yellow-500/10">
                        <AlertCircle className="w-4 h-4" /> Updating
                      </div>
                    )}
                    {item.status === 'testing' && (
                      <div className="flex items-center gap-2 text-red-400 bg-red-400/10 border border-red-400/20 px-4 py-2 rounded-full text-sm font-black uppercase tracking-widest shadow-lg shadow-red-500/10">
                        <XCircle className="w-4 h-4" /> Testing
                      </div>
                    )}
                  </div>
                </div>
              )) : (
                <div className="p-12 text-center text-gray-500 font-bold uppercase tracking-widest">
                  No products available
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
