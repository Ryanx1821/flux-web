import Link from "next/link"
import { ShieldCheck } from "lucide-react"
import { getProducts } from "@/lib/komerza"

export default async function Footer() {
  let products = null;
  try {
    products = await getProducts();
  } catch (e) {
    console.error("Failed to load products for footer", e);
  }
  const productsToDisplay = products ? products.slice(0, 3) : [];

  return (
    <footer className="border-t border-white/5 bg-[#050505] py-12 mt-20 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-red-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <img
                src="/logo.png"
                alt="FLUX"
                className="w-8 h-8 object-contain"
              // Fallback text if the logo is missing
              />
              <span className="text-xl font-black tracking-tight text-white group-hover:text-red-400 transition-colors">FLUX</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium undetected software for your favorite games. Built by professionals, designed for excellence.
            </p>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">Products</h3>
            <ul className="space-y-2">
              {productsToDisplay.length > 0 ? (
                productsToDisplay.map((p: any) => (
                  <li key={p.id}>
                    <Link href="/store" className="text-gray-400 hover:text-red-400 text-sm">{p.name}</Link>
                  </li>
                ))
              ) : (
                <li><Link href="/store" className="text-gray-400 hover:text-red-400 text-sm">Store Catalog</Link></li>
              )}
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link href="/status" className="text-gray-400 hover:text-red-400 text-sm">Status Page</Link></li>
              <li><Link href="/help" className="text-gray-400 hover:text-red-400 text-sm">Help Center</Link></li>
              <li><a href="https://discord.gg/fluxcheats" className="text-gray-400 hover:text-red-400 text-sm">Discord Community</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><Link href="/terms" className="text-gray-400 hover:text-red-400 text-sm">Terms of Service</Link></li>
              <li><Link href="/privacy" className="text-gray-400 hover:text-red-400 text-sm">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Flux Software. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-gray-500 text-xs">
            <ShieldCheck className="w-4 h-4 text-red-500" />
            100% Secure Checkout
          </div>
        </div>
      </div>
    </footer>
  )
}
