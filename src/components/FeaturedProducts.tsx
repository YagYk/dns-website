import Link from "next/link";
import { sampleProducts, getWhatsAppLink } from "@/data/mock";

export default function FeaturedProducts() {
  // Show first 3 active products as "featured"
  const featured = sampleProducts.filter(p => p.active).slice(0, 3);

  if (featured.length === 0) return null;

  return (
    <section className="py-12 sm:py-20 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <span className="text-accent text-xs font-bold uppercase tracking-widest mb-2 block">Popular Items</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary tracking-tight">
              Featured Products
            </h2>
          </div>
          <Link href="/products" className="inline-flex items-center gap-1.5 text-accent font-bold hover:text-accent-hover transition-colors text-sm">
            View Full Catalog
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>

        {/* Featured Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {featured.map((product) => (
            <div
              key={product.id}
              className="group bg-white border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:border-accent transition-all duration-300"
            >
              {/* Image Area */}
              <div className="relative w-full aspect-[16/10] bg-surface flex items-center justify-center p-8 border-b border-border overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-border group-hover:scale-110 transition-transform duration-500">
                  <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={0.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                
                {/* Stock Badge */}
                <div className="absolute top-3 left-3 z-10">
                  {product.stock > 0 ? (
                    <span className="inline-flex items-center gap-1 bg-green-50 border border-green-200 text-green-700 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                      In Stock
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 bg-red-50 border border-red-200 text-red-600 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                      Out of Stock
                    </span>
                  )}
                </div>

                {/* Brand Badge */}
                <div className="absolute top-3 right-3 z-10">
                  <span className="bg-white/90 backdrop-blur-sm border border-border text-primary text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md shadow-sm">
                    {product.brand}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-5 sm:p-6">
                <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors leading-tight">
                  {product.name}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed line-clamp-2 mb-4">
                  {product.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5 text-[10px] font-bold uppercase tracking-wider">
                  <span className="bg-surface text-text-muted px-2 py-1 rounded">{product.unit}</span>
                  <span className="bg-surface text-text-muted px-2 py-1 rounded">GST: {product.gst}%</span>
                </div>

                <a
                  href={getWhatsAppLink(product.name, product.unit)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366]/10 hover:bg-[#25D366] text-[#128C7E] hover:text-white border border-[#25D366]/30 hover:border-[#25D366] px-4 py-3 rounded-xl text-sm font-bold transition-all duration-300"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Ask Price on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
