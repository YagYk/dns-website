import { BUSINESS_TAGLINE, getWhatsAppLink, FOUNDED_YEAR, SERVICE_AREA } from "@/data/mock";
import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative py-6 sm:py-12 lg:py-16 bg-surface overflow-hidden">
      {/* Subtle Background textures */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center">
          
          {/* Left Column - Text Content */}
          <div className="animate-slide-in-left max-w-2xl text-center lg:text-left order-last lg:order-first mt-4 lg:mt-0">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white border border-border rounded-full px-3 py-1.5 sm:px-4 sm:py-2 mb-4 sm:mb-8 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
              <span className="text-primary text-[10px] sm:text-sm font-bold tracking-wide uppercase">
                {SERVICE_AREA} Delivery
              </span>
              <span className="w-1 h-1 bg-border rounded-full mx-1" />
              <span className="text-text-muted text-[10px] sm:text-sm font-semibold uppercase">
                Since {FOUNDED_YEAR}
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-primary leading-[1.1] mb-4 sm:mb-6 tracking-tight">
              Wholesale <span className="text-accent">Finishing</span> <br className="hidden sm:block" />
              Materials.
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg md:text-xl text-text-muted leading-snug sm:leading-relaxed mb-8 font-medium px-2 sm:px-0">
              {BUSINESS_TAGLINE}. We supply premium lacquers, thinners, shellac, abrasives, adhesives, and sealers.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-light text-white px-4 py-3 sm:px-8 sm:py-4 rounded-lg sm:rounded-xl text-sm sm:text-base font-bold transition-all duration-300 shadow-sm active:scale-[0.98]"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-accent" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <span className="whitespace-nowrap">Latest Prices</span>
              </a>
              <Link
                href="/products"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-white border border-border text-primary hover:border-primary px-4 py-3 sm:px-8 sm:py-4 rounded-lg sm:rounded-xl text-sm sm:text-base font-bold transition-all duration-300 shadow-sm"
              >
                <span className="whitespace-nowrap">Categories</span>
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>

            {/* Trust indicators - hidden on mobile for cleaner look */}
            <div className="hidden sm:flex mt-10 flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 text-text-muted text-sm font-bold">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>GST Registered</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span>Wholesale & Retail</span>
              </div>
            </div>
          </div>

          {/* Visual Graphic - Hidden on Mobile to reduce redundancy and fix white-box clash */}
          <div className="hidden lg:flex relative items-center justify-center animate-fade-in order-first lg:order-last">
            <div className="relative z-10 w-full max-w-[450px] aspect-square flex items-center justify-center">
              <Image 
                src="/logo.png" 
                alt="DNS Logo" 
                fill 
                className="object-contain" 
                priority
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
