import { ABOUT_LONG, FOUNDED_YEAR, FOUNDER_NAME, YEARS_IN_BUSINESS, BUSINESS_NAME, BUSINESS_TAGLINE } from "@/data/mock";
import Image from "next/image";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-primary text-white py-16 sm:py-24 relative overflow-hidden">
        {/* Subtle background textures */}
        <div className="absolute inset-0 bg-dot-pattern opacity-10" />
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/5 rounded-full blur-[100px]" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-accent font-bold text-xs uppercase tracking-widest mb-6">
            Our Story
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
            About {BUSINESS_NAME}
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto font-medium">
            {BUSINESS_TAGLINE}
          </p>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Text */}
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-primary mb-6">
              A Legacy of Quality Since {FOUNDED_YEAR}
            </h2>
            
            <div className="prose prose-lg prose-p:text-text-muted prose-p:leading-relaxed max-w-none">
              {ABOUT_LONG.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-8 mt-8 border-t border-border flex items-center gap-6">
              <div className="flex flex-col">
                <span className="text-4xl font-extrabold text-accent">{YEARS_IN_BUSINESS}</span>
                <span className="text-sm font-bold text-text-light uppercase tracking-wider mt-1">Years of Trust</span>
              </div>
              <div className="w-px h-12 bg-border"></div>
              <div className="flex flex-col">
                <span className="text-lg font-extrabold text-primary">{FOUNDER_NAME}</span>
                <span className="text-sm font-bold text-text-light uppercase tracking-wider mt-1">Founder</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual/Stats */}
          <div className="relative">
            {/* Main Visual Box */}
            <div className="aspect-[4/3] bg-surface border border-border rounded-2xl flex items-center justify-center p-8 relative overflow-hidden shadow-sm">
              <div className="absolute inset-0 bg-dot-pattern opacity-40"></div>
              <div className="relative z-10 w-full max-w-[300px] aspect-square flex items-center justify-center">
                <Image src="/logo.png" alt="DNS Logo" fill className="object-contain drop-shadow-xl" />
              </div>
            </div>
            
            {/* Floating stats card */}
            <div className="absolute -bottom-6 -left-6 sm:-left-10 bg-white border border-border p-6 rounded-xl shadow-lg flex items-center gap-4 animate-fade-in">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div>
                <div className="text-xs font-bold text-text-light uppercase tracking-wider mb-1">Serving</div>
                <div className="text-lg font-extrabold text-primary leading-none">Pan India Retailers</div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Why Choose Us Section */}
      <WhyChooseUs />
    </div>
  );
}
