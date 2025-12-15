import { DollarSign, Heart, TrendingDown } from "lucide-react";

export function PricingPhilosophySection() {
  return (
    <section className="py-20 bg-gradient-to-br from-white via-[#F5F5DC]/20 to-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-[#7A904A]/10 to-[#FFD700]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-[#7A904A]/5 to-transparent rounded-full blur-3xl" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <div className="inline-block px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full mb-6 border border-[#7A904A]/30 shadow-lg">
              <span className="text-[#7A904A]">Fair Pricing</span>
            </div>

            <h2 className="text-stone-900 mb-6">
              Quality Without the
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7A904A] to-[#6B8E23]">
                Premium Price Tag
              </span>
            </h2>

            <p className="text-stone-600 mb-6 text-lg">
              We started SLO because we were tired of seeing talented professionals 
              forced to charge outrageous prices just to keep the lights on in expensive salons.
            </p>

            <p className="text-stone-600 mb-8 text-lg">
              By coming to you, we eliminate salon overhead—and pass those savings directly 
              to you. You get the same luxury experience, the same quality results, without 
              the inflated costs.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-white to-[#7A904A]/5 rounded-2xl shadow-lg border border-[#7A904A]/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#7A904A] to-[#6B8E23] rounded-xl flex items-center justify-center border-4 border-white shadow-lg shadow-[#7A904A]/30">
                  <TrendingDown className="w-6 h-6 text-[#FFD700]" />
                </div>
                <div>
                  <h3 className="text-stone-900 mb-1">No Salon Markup</h3>
                  <p className="text-stone-600">
                    We don't have expensive rent or overhead. Our prices reflect the true value of professional work.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-white to-[#7A904A]/5 rounded-2xl shadow-lg border border-[#7A904A]/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#7A904A] to-[#6B8E23] rounded-xl flex items-center justify-center border-4 border-white shadow-lg shadow-[#7A904A]/30">
                  <Heart className="w-6 h-6 text-[#FFD700]" />
                </div>
                <div>
                  <h3 className="text-stone-900 mb-1">Transparent & Fair</h3>
                  <p className="text-stone-600">
                    Every price is discussed upfront during booking. No hidden fees, no surprises.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-white to-[#7A904A]/5 rounded-2xl shadow-lg border border-[#7A904A]/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#7A904A] to-[#6B8E23] rounded-xl flex items-center justify-center border-4 border-white shadow-lg shadow-[#7A904A]/30">
                  <DollarSign className="w-6 h-6 text-[#FFD700]" />
                </div>
                <div>
                  <h3 className="text-stone-900 mb-1">Flexible Options</h3>
                  <p className="text-stone-600">
                    Different styles, different needs, different prices. We'll find what works for your budget.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Image */}
          <div className="relative lg:order-first">
            <div className="absolute -inset-4 bg-gradient-to-r from-[#7A904A]/20 to-[#FFD700]/20 rounded-3xl blur-2xl" />
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1701796068999-c27721e036a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFpZHMlMjBoYWlyc3R5bGluZyUyMGFmcmljYW58ZW58MXx8fHwxNzY1NzQ5Njc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Professional braiding"
                className="rounded-3xl shadow-2xl w-full h-[500px] object-cover border-8 border-white"
              />
              {/* Overlay Badge */}
              <div className="absolute top-6 right-6 bg-gradient-to-br from-[#FFD700] to-[#FFC107] text-[#7A904A] px-6 py-3 rounded-2xl shadow-2xl shadow-[#FFD700]/50">
                <p className="text-sm">Premium Quality</p>
                <p className="text-xs opacity-90">Fair Prices</p>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Pricing CTA */}
        <div className="mt-12 bg-gradient-to-r from-[#FFD700] to-[#FFC107] rounded-3xl p-8 text-center border-4 border-white shadow-2xl shadow-[#FFD700]/30 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <p className="text-[#7A904A] text-lg mb-2 relative z-10">
            <span className="opacity-90">Ready to learn more?</span> Get in touch via WhatsApp and we'll discuss options tailored to your needs.
          </p>
          <p className="text-[#7A904A]/80 relative z-10">
            Every consultation is free, friendly, and pressure-free.
          </p>
        </div>
      </div>
    </section>
  );
}