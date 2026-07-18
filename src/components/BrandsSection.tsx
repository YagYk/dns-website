import { brands } from "@/data/mock";

export default function BrandsSection() {
  if (brands.length === 0) return null; // Hidden until brands are added

  return (
    <section className="py-12 sm:py-16 bg-surface border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-text-muted text-sm font-semibold uppercase tracking-widest mb-8">
          Authorized Stockist & Dealer For
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          {brands.map((brand) => (
            <div
              key={brand}
              className="bg-white border border-border rounded-lg px-6 py-3 text-text-primary text-sm font-semibold shadow-sm hover:border-accent hover:text-accent transition-all duration-200 cursor-default"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
