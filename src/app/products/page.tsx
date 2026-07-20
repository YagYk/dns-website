"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { categories, WHATSAPP_NUMBER, Product } from "@/data/mock";
import { supabase } from "@/lib/supabase";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import dynamic from "next/dynamic";

const PDFCatalogButton = dynamic(() => import("@/components/PDFCatalog"), { ssr: false });

function ProductsContent() {
  const searchParams = useSearchParams();
  const currentCategorySlug = searchParams.get("category") || "all";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [productsList, setProductsList] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('active', true)
        .order('category', { ascending: true })
        .order('name', { ascending: true });
      
      if (data) {
        setProductsList(data as Product[]);
      }
      setLoading(false);
    }
    fetchProducts();
  }, []);

  // Filter products based on category + search
  const filteredProducts = useMemo(() => {
    let products = currentCategorySlug === "all"
      ? productsList
      : productsList.filter(p => p.category === currentCategorySlug);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      products = products.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q)) ||
        (p.tags && p.tags.some(tag => tag.toLowerCase().includes(q)))
      );
    }
    return products;
  }, [currentCategorySlug, searchQuery, productsList]);

  const currentCategoryName = currentCategorySlug === "all"
    ? "All Products"
    : categories.find(c => c.slug === currentCategorySlug)?.name || "Unknown Category";

  // Toggle product selection for bulk inquiry
  const toggleSelect = (id: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const clearSelection = () => setSelectedIds(new Set());

  // Generate bulk WhatsApp message
  const getBulkWhatsAppLink = () => {
    const selected = productsList.filter(p => selectedIds.has(p.id));
    const lines = selected.map((p, i) => `${i + 1}. ${p.name} (${p.unit})`).join("\n");
    const message = `Hi, I'm interested in the following products. Please share today's wholesale prices:\n\n${lines}\n\nPlease send me a quote.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header with Search */}
      <div className="bg-surface border-b border-border py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight mb-3">
              Wholesale Catalog
            </h1>
            <p className="text-text-muted text-sm sm:text-base max-w-2xl mx-auto mb-4">
              Browse our complete range. Select multiple products to send a bulk inquiry on WhatsApp.
            </p>
            {/* Download PDF Button */}
            <div className="flex justify-center mb-4">
              <PDFCatalogButton products={productsList} />
            </div>
          </div>
          
          {/* Search Bar */}
          <div className="max-w-xl mx-auto relative">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-light pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search products, brands, categories..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-border bg-white focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all text-sm font-medium placeholder:text-text-light shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-text-light hover:text-primary transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Sidebar / Filters */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="sticky top-28 bg-white border border-border rounded-xl p-5 shadow-sm">
              <h2 className="font-bold text-primary text-lg mb-4 pb-4 border-b border-border">Categories</h2>
              
              <nav className="flex flex-col gap-1.5">
                <Link 
                  href="/products?category=all"
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${currentCategorySlug === "all" ? "bg-primary text-white" : "text-text-muted hover:bg-surface hover:text-primary"}`}
                >
                  All Products
                </Link>
                {categories.map(category => (
                  <Link 
                    key={category.id}
                    href={`/products?category=${category.slug}`}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex justify-between items-center ${currentCategorySlug === category.slug ? "bg-primary text-white" : "text-text-muted hover:bg-surface hover:text-primary"}`}
                  >
                    <span>{category.name}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${currentCategorySlug === category.slug ? "bg-white/20 text-white" : "bg-surface text-text-light"}`}>
                      {category.productCount}
                    </span>
                  </Link>
                ))}
              </nav>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-1 w-full">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-primary">{currentCategoryName}</h2>
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-text-muted">{loading ? "Loading..." : `${filteredProducts.length} Results`}</span>
                {selectedIds.size > 0 && (
                  <button onClick={clearSelection} className="text-xs font-bold text-text-muted hover:text-primary underline transition-colors">
                    Clear ({selectedIds.size})
                  </button>
                )}
              </div>
            </div>

            {loading ? (
              <div className="py-20 text-center">
                <div className="inline-block animate-spin w-10 h-10 border-4 border-accent border-t-transparent rounded-full mb-4"></div>
                <p className="text-text-muted font-medium">Loading live inventory from database...</p>
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                {filteredProducts.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={{...product, imageUrl: (product as any).image_url || product.imageUrl}}
                    selectable
                    selected={selectedIds.has(product.id)}
                    onToggle={toggleSelect}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white border border-border border-dashed rounded-2xl py-20 text-center px-4">
                <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4 text-border">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-primary mb-2">No Products Found</h3>
                <p className="text-text-muted text-sm max-w-sm mx-auto">
                  {searchQuery 
                    ? `No products match "${searchQuery}". Try a different search term.` 
                    : `We are currently updating our catalog for ${currentCategoryName}. Please check back later.`
                  }
                </p>
                {searchQuery ? (
                  <button onClick={() => setSearchQuery("")} className="inline-block mt-6 text-accent font-bold hover:underline">
                    Clear Search
                  </button>
                ) : (
                  <Link href="/products" className="inline-block mt-6 text-accent font-bold hover:underline">
                    View All Products
                  </Link>
                )}
              </div>
            )}
          </main>
          
        </div>
      </div>

      {/* Floating Bulk Inquiry Bar */}
      {selectedIds.size > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-primary border-t border-primary-light shadow-2xl animate-slide-in-left">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-white text-sm font-medium">
              <span className="font-extrabold text-accent text-lg">{selectedIds.size}</span> product{selectedIds.size > 1 ? "s" : ""} selected for bulk inquiry
            </div>
            <div className="flex gap-3">
              <button
                onClick={clearSelection}
                className="px-5 py-2.5 rounded-lg text-sm font-bold text-white/70 hover:text-white border border-white/20 hover:border-white/50 transition-colors"
              >
                Clear All
              </button>
              <a
                href={getBulkWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-lg shadow-[#25D366]/30 transition-all active:scale-95"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Send Bulk Inquiry
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 border-accent border-t-transparent rounded-full"></div></div>}>
      <ProductsContent />
    </Suspense>
  );
}
