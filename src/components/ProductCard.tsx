import Image from "next/image";
import { Product, getWhatsAppLink } from "@/data/mock";
import { trackProductClick } from "@/lib/analytics";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

interface ProductCardProps {
  product: Product;
  selectable?: boolean;
  selected?: boolean;
  onToggle?: (id: string) => void;
}

export default function ProductCard({ product, selectable = false, selected = false, onToggle }: ProductCardProps) {
  const [showNotifyForm, setShowNotifyForm] = useState(false);
  const [notifyPhone, setNotifyPhone] = useState("");
  const [notifyStatus, setNotifyStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleNotifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifyPhone.trim()) return;

    setNotifyStatus("loading");

    const { error } = await supabase.from("restock_requests").insert({
      product_id: product.id,
      whatsapp_number: notifyPhone,
    });

    if (error) {
      console.error(error);
      setNotifyStatus("error");
    } else {
      setNotifyStatus("success");
      setTimeout(() => {
        setShowNotifyForm(false);
        setNotifyStatus("idle");
        setNotifyPhone("");
      }, 3000);
    }
  };

  return (
    <div className={`bg-white border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col group relative ${selected ? "border-accent ring-2 ring-accent/20" : "border-border hover:border-accent"}`}>
      
      {/* Selectable Checkbox */}
      {selectable && (
        <button
          type="button"
          onClick={() => onToggle?.(product.id)}
          className={`absolute top-3 left-3 z-30 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all ${selected ? "bg-accent border-accent text-white" : "bg-white border-border hover:border-accent"}`}
        >
          {selected && (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>
      )}

      {/* Product Image Area */}
      <div className="relative w-full aspect-[4/3] bg-surface flex items-center justify-center p-6 border-b border-border overflow-hidden">
        {/* Placeholder Icon */}
        <div className="absolute inset-0 flex items-center justify-center text-border group-hover:scale-110 transition-transform duration-500">
          <svg className="w-20 h-20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={0.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        
        {/* Actual Image */}
        {product.imageUrl && product.imageUrl !== "/placeholder-product.jpg" && (
          <div className="relative z-10 w-full h-full">
            <Image 
              src={product.imageUrl} 
              alt={product.name}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        )}

        {/* Brand Badge */}
        <div className="absolute top-3 right-3 z-20">
          <span className="bg-white/90 backdrop-blur-sm border border-border text-primary text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md shadow-sm">
            {product.brand}
          </span>
        </div>

        {/* Stock Badge */}
        <div className="absolute bottom-3 left-3 z-20">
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
      </div>

      {/* Product Info Area */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <h3 className="text-base font-bold text-primary mb-1.5 line-clamp-2 leading-tight group-hover:text-accent transition-colors">
          {product.name}
        </h3>

        <p className="text-text-muted text-xs leading-relaxed line-clamp-2 mb-3">
          {product.description}
        </p>
        
        {/* Specs Row */}
        <div className="flex flex-wrap gap-2 mb-4 text-[10px] font-bold uppercase tracking-wider">
          <span className="bg-surface text-text-muted px-2 py-1 rounded">{product.unit}</span>
          <span className="bg-surface text-text-muted px-2 py-1 rounded">HSN: {product.hsn || "N/A"}</span>
          <span className="bg-surface text-text-muted px-2 py-1 rounded">GST: {product.gst}%</span>
        </div>

        {/* CTA Button */}
        <div className="mt-auto pt-3 border-t border-border min-h-[50px] flex items-center justify-center">
          {product.stock > 0 ? (
            <a
              href={getWhatsAppLink(product.name, product.unit, false)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackProductClick(product.id, product.name)}
              className="w-full inline-flex items-center justify-center gap-2 border px-4 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 bg-[#25D366]/10 hover:bg-[#25D366] text-[#128C7E] hover:text-white border-[#25D366]/30 hover:border-[#25D366]"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Ask Price
            </a>
          ) : (
            <>
              {!showNotifyForm && notifyStatus === "idle" && (
                <button
                  type="button"
                  onClick={() => setShowNotifyForm(true)}
                  className="w-full inline-flex items-center justify-center gap-2 border px-4 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 bg-orange-50 hover:bg-orange-100 text-orange-600 border-orange-200 hover:border-orange-300"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                  Notify Me When Available
                </button>
              )}

              {showNotifyForm && (
                <form onSubmit={handleNotifySubmit} className="w-full flex gap-2 animate-fade-in">
                  <input 
                    type="text" 
                    placeholder="WhatsApp No." 
                    value={notifyPhone}
                    onChange={(e) => setNotifyPhone(e.target.value)}
                    required
                    className="flex-1 min-w-0 px-3 py-2 rounded-lg border border-border text-xs focus:outline-none focus:border-accent"
                  />
                  <button 
                    type="submit" 
                    disabled={notifyStatus === "loading"}
                    className="bg-primary hover:bg-primary-light text-white px-3 py-2 rounded-lg text-xs font-bold transition-colors disabled:opacity-50"
                  >
                    {notifyStatus === "loading" ? "..." : "Send"}
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setShowNotifyForm(false)}
                    className="text-text-muted hover:text-red-500 p-2"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </form>
              )}

              {notifyStatus === "success" && (
                <div className="w-full text-center text-green-600 font-bold text-sm py-2 animate-fade-in flex items-center justify-center gap-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  We'll message you!
                </div>
              )}
              
              {notifyStatus === "error" && (
                <div className="w-full text-center text-red-500 font-bold text-sm py-2 animate-fade-in">
                  Error saving number.
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
