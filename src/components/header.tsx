import Link from "next/link"
import { Menu } from "lucide-react"

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/5">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <img 
            src="/logo.png" 
            alt="FLUX" 
            className="w-8 h-8 object-contain"
            // If the image fails to load (before user adds it), it will fall back to alt text
          />
          <span className="text-xl font-black tracking-tight text-white group-hover:text-red-400 transition-colors">FLUX</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-medium text-white hover:text-red-400 transition-colors">Home</Link>
          <Link href="/store" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Store</Link>
          <Link href="/status" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Status</Link>
          <Link href="/reviews" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Reviews</Link>
          <Link href="/help" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Help Center</Link>
        </nav>

        <div className="flex items-center gap-4">
          <button className="hidden md:flex items-center justify-center h-10 px-6 rounded-md text-sm font-bold bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
            Sign In
          </button>
          <button className="md:hidden text-gray-400 hover:text-white">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  )
}
