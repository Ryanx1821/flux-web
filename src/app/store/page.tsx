import Link from "next/link"
import { Shield, Star, ShoppingCart } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { getProducts } from "@/lib/komerza"
import StoreCatalog from "@/components/store-catalog"

const MOCK_PRODUCTS = [
  { id: "mock-1", name: "Flux Rust", category: "RUST", description: "Highly optimized external cheat for Rust featuring highly customizable Aimbot, full Visuals/ESP, and customizable misc features.", price: 7.99, rating: 4.9, imageUrl: null as string | null, variants: [{ id: "var-1", name: "1 Day", price: 7.99 }] },
  { id: "mock-2", name: "Flux FN", category: "FORTNITE", description: "Premium Fortnite external software. Undetected aim assistance, visual layouts, and hardware safety layers.", price: 5.99, rating: 5.0, imageUrl: null as string | null, variants: [{ id: "var-2", name: "1 Day", price: 5.99 }] },
  { id: "mock-3", name: "Flux CS2", category: "CS2", description: "Undetected CS2 software with humanized aimbot, silent aim, and detailed ESP configurations.", price: 4.99, rating: 4.8, imageUrl: null as string | null, variants: [{ id: "var-3", name: "1 Day", price: 4.99 }] },
  { id: "mock-4", name: "Flux Apex", category: "APEX", description: "Advanced Apex Legends external with glow, aim assist, and recoil control.", price: 6.99, rating: 4.7, imageUrl: null as string | null, variants: [{ id: "var-4", name: "1 Day", price: 6.99 }] },
  { id: "mock-5", name: "Flux Val", category: "VALORANT", description: "Private build for Valorant. Color-based aimbot and triggerbot.", price: 9.99, rating: 4.9, imageUrl: null as string | null, variants: [{ id: "var-5", name: "1 Day", price: 9.99 }] },
  { id: "mock-6", name: "HWID Spoofer", category: "TOOLS", description: "One-click hardware ID spoofer to bypass bans across multiple anti-cheats.", price: 3.99, rating: 5.0, imageUrl: null as string | null, variants: [{ id: "var-6", name: "1 Day", price: 3.99 }] }
];

export const metadata = {
  title: "Store - Flux",
  description: "Browse our premium selection of game enhancements.",
}

export default async function StorePage() {
  let liveProducts = null;
  try {
    liveProducts = await getProducts();
  } catch (e) {
    console.error("Failed to load live products", e);
  }

  const productsToDisplay = (liveProducts && liveProducts.length > 0) 
    ? liveProducts.map((p: any) => {
        let cat = "OTHER";
        const n = p.name.toLowerCase();
        if (n.includes("rust")) cat = "RUST";
        else if (n.includes("fn") || n.includes("fortnite")) cat = "FORTNITE";
        else if (n.includes("cs2") || n.includes("counter")) cat = "CS2";
        else if (n.includes("apex")) cat = "APEX";
        else if (n.includes("val")) cat = "VALORANT";
        else if (n.includes("dbd") || n.includes("dead by daylight")) cat = "DBD";
        else if (n.includes("hell let loose") || n.includes("hll")) cat = "HLL";
        else if (n.includes("rainbow") || n.includes("r6") || n.includes("siege")) cat = "R6";
        else if (n.includes("spoofer") || n.includes("tool")) cat = "TOOLS";
        else {
          const parts = p.name.split(" ");
          cat = parts.length > 1 ? parts[1].toUpperCase() : p.name.toUpperCase();
        }

        return {
          id: p.id,
          name: p.name,
          category: cat,
          description: p.description || "Premium product.",
          price: p.variants && p.variants.length > 0
            ? Math.min(...p.variants.map((v: any) => v.cost || v.price || 0)).toFixed(2)
            : p.price || p.cost || "0.00",
          rating: 5.0,
          imageUrl: p.imageUrl,
          variants: p.variants
        };
      })
    : MOCK_PRODUCTS;

  return (
    <div className="min-h-screen text-white bg-[#050505] overflow-hidden">
      <Header />

      <main className="relative pt-32 pb-24 z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-red-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="glow-orb pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 h-[400px] w-[400px] rounded-full opacity-30 blur-[150px] z-0" />
        
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="text-xs font-black text-red-500 uppercase tracking-widest block mb-2">Our Store</span>
            <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight uppercase">
              Complete Catalog
            </h1>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Browse our full selection of premium software. Instant delivery and 24/7 support included with every purchase.
            </p>
          </div>

          <StoreCatalog products={productsToDisplay} />
        </div>
      </main>

      <Footer />
    </div>
  )
}
