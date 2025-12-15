import { Scissors, Sparkles, Package, Heart } from "lucide-react";
import { useScrollReveal, useStaggeredReveal } from "../hooks/useScrollReveal";

const services = [
  {
    icon: Scissors,
    title: "Professional Hairstyling",
    description: "From everyday styles to special occasions, our trained stylists deliver beautiful results tailored to your preferences.",
    features: ["Custom styling", "Event preparation", "Consultations included"],
  },
  {
    icon: Sparkles,
    title: "Braids & Protective Styles",
    description: "Expert braiding and protective styling for healthy hair maintenance. Beautiful, long-lasting results.",
    features: ["Box braids", "Cornrows", "Twists & locs"],
  },
  {
    icon: Package,
    title: "Extension Services",
    description: "We source and procure quality hair extensions for you, then expertly install them in your home.",
    features: ["Quality sourcing", "Professional installation", "Aftercare guidance"],
  },
  {
    icon: Heart,
    title: "Wellness Experience",
    description: "More than just hair—enjoy a calm, professional service that prioritizes your comfort and self-care.",
    features: ["Relaxing atmosphere", "Professional care", "Personalized attention"],
  },
];

export function ServicesSection() {
  const { isVisible: headerVisible, ref: headerRef } = useScrollReveal();
  const { visibleItems, ref: cardsRef } = useStaggeredReveal(services.length);

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-stone-50 via-[#F5F5DC]/30 to-stone-50 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#7A904A]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#FFD700]/10 rounded-full blur-3xl" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div 
          ref={headerRef}
          className={`text-center mb-16 slo-reveal ${headerVisible ? 'visible' : ''}`}
        >
          <div className="inline-block px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full mb-6 border border-[#7A904A]/30 shadow-lg">
            <span className="text-[#7A904A]">Our Services</span>
          </div>

          <h2 className="text-stone-900 mb-6">
            Everything You Need
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7A904A] to-[#6B8E23]">
              Delivered to Your Door
            </span>
          </h2>

          <p className="text-stone-600 max-w-2xl mx-auto text-lg">
            Professional hair care services designed for busy, quality-conscious individuals 
            who value convenience without compromise.
          </p>
        </div>

        <div ref={cardsRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`group bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 border border-[#7A904A]/20 hover:border-[#FFD700] relative overflow-hidden hover:-translate-y-2 slo-reveal slo-button-hover ${
                  visibleItems[index] ? 'visible' : ''
                }`}
              >
                {/* Gradient Background Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#7A904A]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#7A904A] to-[#6B8E23] rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-[#7A904A]/50 group-hover:scale-110 transition-transform duration-500">
                    <Icon className="w-8 h-8 text-[#FFD700]" />
                  </div>

                  <h3 className="text-stone-900 mb-3">{service.title}</h3>

                  <p className="text-stone-600 mb-4">
                    {service.description}
                  </p>

                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-stone-600 text-sm">
                        <div className="w-2 h-2 bg-gradient-to-r from-[#FFD700] to-[#FFC107] rounded-full flex-shrink-0 group-hover:animate-pulse" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}