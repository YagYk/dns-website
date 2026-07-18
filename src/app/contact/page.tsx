import { 
  BUSINESS_ADDRESS, 
  BUSINESS_EMAIL, 
  BUSINESS_HOURS, 
  BUSINESS_OFF_DAY, 
  GOOGLE_MAPS_EMBED, 
  PHONE_NUMBERS,
  GSTIN
} from "@/data/mock";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-surface border-b border-border py-12 sm:py-20 text-center px-4">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary tracking-tight mb-4">
          Contact Us
        </h1>
        <p className="text-text-muted text-sm sm:text-base max-w-xl mx-auto font-medium">
          Have a question about our products or need a wholesale quote? Reach out to us via phone, email, or visit our store.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Contact Information Cards */}
          <div className="space-y-6 sm:space-y-8">
            <h2 className="text-2xl font-bold text-primary mb-6">Get in Touch</h2>
            
            {/* Phone Numbers */}
            <div className="bg-white border border-border p-6 rounded-2xl shadow-sm flex items-start gap-5">
              <div className="w-12 h-12 bg-surface rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-bold text-text-light uppercase tracking-wider mb-3">Phone & WhatsApp</h3>
                <div className="space-y-2">
                  {PHONE_NUMBERS.map((phone, idx) => (
                    <a 
                      key={idx}
                      href={`tel:${phone.raw}`}
                      className="block text-lg font-bold text-primary hover:text-accent transition-colors"
                    >
                      {phone.number} <span className="text-sm font-medium text-text-muted ml-2">({phone.label})</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Email & Address */}
            <div className="bg-white border border-border p-6 rounded-2xl shadow-sm flex items-start gap-5">
              <div className="w-12 h-12 bg-surface rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-bold text-text-light uppercase tracking-wider mb-2">Location & Email</h3>
                <p className="text-base font-bold text-primary mb-1">Store Address</p>
                <p className="text-text-muted leading-relaxed mb-4">{BUSINESS_ADDRESS}</p>
                
                <p className="text-base font-bold text-primary mb-1">Email</p>
                <a href={`mailto:${BUSINESS_EMAIL}`} className="text-text-muted hover:text-accent transition-colors">
                  {BUSINESS_EMAIL}
                </a>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-white border border-border p-6 rounded-2xl shadow-sm flex items-start gap-5">
              <div className="w-12 h-12 bg-surface rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-bold text-text-light uppercase tracking-wider mb-2">Business Hours</h3>
                <p className="text-base font-bold text-primary mb-1">{BUSINESS_HOURS}</p>
                <p className="text-red-500 font-semibold text-sm">{BUSINESS_OFF_DAY}</p>
              </div>
            </div>

            {/* GST Details */}
            <div className="mt-8 pt-6 border-t border-border flex items-center gap-3 text-text-muted text-sm font-medium">
              <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              GST Registered Business: <span className="font-bold text-primary">{GSTIN}</span>
            </div>
            
          </div>

          {/* Map Embed */}
          <div className="flex flex-col h-full min-h-[400px] lg:min-h-0 bg-white border border-border p-2 rounded-2xl shadow-sm">
            <div className="flex-1 w-full rounded-xl overflow-hidden relative">
              <iframe
                src={GOOGLE_MAPS_EMBED}
                width="100%"
                height="100%"
                style={{ border: 0, position: 'absolute', top: 0, left: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="DNS Location Map"
                className="w-full h-full"
              ></iframe>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
