import { Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import logoImage from "figma:asset/fc00481037f3342c5d001234eddb09f722fafa7c.png";

export function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger page load animation
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToContact = () => {
    document.getElementById("cta-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Multiple Background Images with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 grid grid-cols-2 gap-1">
          <img
            src="https://images.unsplash.com/photo-1740389702840-47f59e6f232e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBoYWlyJTIwZXh0ZW5zaW9ucyUyMGJsYWNrJTIwd29tYW58ZW58MXx8fHwxNzY1NzUwNDAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Luxury hair styling"
            className="w-full h-full object-cover"
          />
          <img
            src="https://images.unsplash.com/photo-1668875437664-6d53123d3341?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjBhZnJpY2FuJTIwd29tYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjU3NTA0MDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Beautiful portrait"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-[#7A904A]/60 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      {/* Floating Accent Elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-[#FFD700]/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#7A904A]/10 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        {/* Logo */}
        <div className={`mb-8 transition-all duration-1000 ease-out ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <img src={logoImage} alt="SLO Logo" className="h-24 w-auto mx-auto drop-shadow-2xl" />
        </div>

       

        <h1 className={`text-white mb-6 max-w-3xl mx-auto drop-shadow-2xl transition-all duration-1200 ease-out delay-400 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}>
          Luxury Hair Styling,
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#FFC107] to-[#FFD700]">
            From the Comfort of Your Home
          </span>
        </h1>

        <p className={`text-stone-100 max-w-2xl mx-auto mb-10 text-lg sm:text-xl drop-shadow-lg transition-all duration-1000 ease-out delay-600 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          Experience premium hair care delivered by trained professionals. 
          No overpriced salons. No stress. Just beautiful results in your space.
        </p>

        <div className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-1000 ease-out delay-800 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <button
            onClick={scrollToContact}
            className="px-10 py-5 bg-gradient-to-r from-[#FFD700] to-[#FFC107] text-[#7A904A] rounded-full hover:from-[#FFC107] hover:to-[#FFD700] shadow-2xl slo-button-hover font-semibold"
          >
            Book Your Appointment
          </button>
          
        </div>

        {/* Enhanced Trust Badges */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 text-white/90">
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20">
            <div className="w-2 h-2 bg-[#FFD700] rounded-full animate-pulse" />
            <span>Registered Business</span>
          </div>
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20">
            <div className="w-2 h-2 bg-[#FFD700] rounded-full animate-pulse" />
            <span>Uniformed Professionals</span>
          </div>
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20">
            <div className="w-2 h-2 bg-[#FFD700] rounded-full animate-pulse" />
            <span>Sanitized Tools</span>
          </div>
        </div>
      </div>
    </section>
  );
}