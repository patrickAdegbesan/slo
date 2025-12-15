import { MessageCircle, Package, UserCheck, Sparkles } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Choose Your Style",
    description: "Browse our services and reach out via WhatsApp. Tell us what you're looking for, and we'll guide you through the options.",
  },
  {
    number: "02",
    icon: Package,
    title: "We Handle Extensions",
    description: "Need extensions? We'll procure high-quality hair products for you. No stress, no searching—we take care of everything.",
  },
  {
    number: "03",
    icon: UserCheck,
    title: "Professional Arrives",
    description: "A uniformed stylist arrives at your home with sanitized tools and everything needed for your service. Safe, clean, organized.",
  },
  {
    number: "04",
    icon: Sparkles,
    title: "Enjoy Beautiful Results",
    description: "Relax while we work our magic. Leave feeling confident, refreshed, and beautiful—all from the comfort of home.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#7A904A]/10 rounded-full mb-6">
            <span className="text-[#7A904A]">Simple Process</span>
          </div>

          <h2 className="text-stone-900 mb-6">
            How It Works
          </h2>

          <p className="text-stone-600 max-w-2xl mx-auto text-lg">
            We've designed a simple, transparent process that removes all the uncertainty 
            and stress from getting professional hair care at home.
          </p>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-32 left-0 right-0 h-0.5 bg-gradient-to-r from-[#7A904A]/20 via-[#FFD700]/50 to-[#7A904A]/20" 
               style={{ top: '80px' }} />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative">
                  {/* Step Card */}
                  <div className="bg-gradient-to-br from-stone-50 to-[#F5F5DC]/20 rounded-2xl p-6 border border-[#7A904A]/20 hover:shadow-lg transition-shadow">
                    {/* Step Number */}
                    <div className="text-6xl font-light text-[#FFD700]/40 mb-4">
                      {step.number}
                    </div>

                    {/* Icon */}
                    <div className="w-14 h-14 bg-gradient-to-br from-[#7A904A] to-[#6B8E23] rounded-2xl flex items-center justify-center mb-4 shadow-md border border-[#FFD700]/30 shadow-[#7A904A]/30">
                      <Icon className="w-7 h-7 text-[#FFD700]" />
                    </div>

                    {/* Content */}
                    <h3 className="text-stone-900 mb-3">{step.title}</h3>
                    <p className="text-stone-600">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reassurance Message */}
        <div className="mt-16 bg-gradient-to-br from-[#7A904A] to-[#6B8E23] rounded-2xl p-8 border-4 border-[#FFD700]/30 text-center shadow-xl">
          <p className="text-white text-lg mb-2">
            <span className="text-[#FFD700]">No surprises. No confusion.</span> Just a simple, professional experience from start to finish.
          </p>
          <p className="text-white/90">
            Every step is designed to make you feel safe, informed, and cared for.
          </p>
        </div>
      </div>
    </section>
  );
}