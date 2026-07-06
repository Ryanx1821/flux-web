"use client"

import { useState } from "react"
import { Shield, X } from "lucide-react"
import Script from "next/script"

export default function StoreCatalog({ products }: { products: any[] }) {
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null)
  const [activeCategory, setActiveCategory] = useState<string>("ALL")
  
  const categories = ["ALL", ...Array.from(new Set(products.map(p => p.category)))];

  const filteredProducts = activeCategory === "ALL" 
    ? products 
    : products.filter(p => p.category === activeCategory);
  
  const handleProductClick = (product: any) => {
    if (!product.variants || product.variants.length === 0) {
      alert("This product is currently unavailable.");
      return;
    }
    // If only one variant, skip the popup and open checkout immediately?
    // User requested: "click on product ask u in an pop which varient? then opens sdk"
    // We will just show the popup for variant selection.
    setSelectedProduct(product);
  }

  const handleVariantSelect = (variantId: string) => {
    if (!selectedProduct) return;

    const komerzaSdk = (window as any).Komerza || (window as any).KomerzaEmbed;
    if (komerzaSdk) {
      komerzaSdk.open({
        items: [{ productId: selectedProduct.id, variantId: variantId, quantity: 1 }],
        theme: "dark"
      });
      setSelectedProduct(null); // Close the variant selector
    } else {
      alert("Checkout system is currently unavailable. Please try again later.");
    }
  }

  return (
    <>
      <Script
        src="https://checkout.komerza.com/embed/embed.iife.js"
        strategy="lazyOnload"
      />

      <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
        <button
          onClick={() => setActiveCategory("ALL")}
          className={`px-8 py-3 rounded-full text-sm font-black uppercase tracking-widest transition-all duration-300 shadow-lg ${
            activeCategory === "ALL" 
              ? "bg-red-500 text-white shadow-red-500/25 border-transparent scale-105" 
              : "bg-[#0a0a0a] border-white/10 text-gray-400 hover:text-white hover:border-red-500/50 hover:bg-red-500/10 border"
          }`}
        >
          All Games
        </button>
        {categories.filter(c => c !== "ALL").map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-8 py-3 rounded-full text-sm font-black uppercase tracking-widest transition-all duration-300 shadow-lg ${
              activeCategory === cat 
                ? "bg-red-500 text-white shadow-red-500/25 border-transparent scale-105" 
                : "bg-[#0a0a0a] border-white/10 text-gray-400 hover:text-white hover:border-red-500/50 hover:bg-red-500/10 border"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {filteredProducts.length === 0 ? (
          <div className="col-span-full text-center py-32 text-gray-500 font-bold uppercase tracking-widest bg-[#0a0a0a] rounded-3xl border border-white/5">
            No products found for this category
          </div>
        ) : (
          filteredProducts.map((product) => (
            <div 
              key={product.id} 
              onClick={() => handleProductClick(product)}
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
            </div>
          ))
        )}
      </div>

      {/* Variant Selection Popup */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedProduct(null)} />
          <div className="relative bg-[#050505] border border-white/10 rounded-2xl w-full max-w-md overflow-hidden flex flex-col shadow-2xl p-6">
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-20 w-8 h-8 flex items-center justify-center rounded-full bg-black/50 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-black text-white uppercase tracking-wider mb-2">Select License</h3>
            <p className="text-gray-400 text-sm mb-6">Choose a duration for <span className="text-white font-bold">{selectedProduct.name}</span>.</p>
            
            <div className="space-y-3">
              {selectedProduct.variants.sort((a: any, b: any) => (a.order || 0) - (b.order || 0)).map((variant: any) => {
                const isOutOfStock = variant.stockMode !== 1 && variant.stock <= 0;
                return (
                  <button 
                    key={variant.id}
                    disabled={isOutOfStock}
                    onClick={() => handleVariantSelect(variant.id)}
                    className={`w-full text-left p-4 rounded-xl border flex items-center justify-between transition-all ${
                      isOutOfStock 
                        ? 'opacity-50 border-white/5 bg-white/5 cursor-not-allowed'
                        : 'border-white/10 bg-[#0a0a0a] hover:border-red-500/50 hover:bg-red-500/10 cursor-pointer group'
                    }`}
                  >
                    <div className="font-bold text-white">{variant.name}</div>
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-black text-red-400 group-hover:text-red-300 transition-colors">${variant.cost || variant.price}</span>
                      {isOutOfStock && <span className="text-xs text-red-400 font-bold uppercase tracking-wider">Out of Stock</span>}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
