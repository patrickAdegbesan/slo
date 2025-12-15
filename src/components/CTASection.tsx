import { MessageCircle, Calendar, Heart } from "lucide-react";

export function CTASection() {
  const handleWhatsAppClick = () => {
    const phoneNumber = "2438131879441"; // SLO Company number
    const message = encodeURIComponent("Hi! I'd like to book an appointment with SLO.");
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <section id="cta-section" className="py-32 bg-gradient-to-br from-[#6B8E23] via-[#7A904A] to-[#6B8E23] relative overflow-hidden">
      {/* Enhanced Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI0ZGRiIgc3Ryb2tlLXdpZHRoPSIuNSIgb3BhY2l0eT0iLjEiLz48L2c+PC9zdmc+')] opacity-30" />
      </div>
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-96 h-96 bg-[#FFD700] rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#FFD700] rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#FFC107] rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="mb-8 inline-block">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-[#FFD700] to-[#FFC107] rounded-full flex items-center justify-center shadow-2xl shadow-[#FFD700]/50 animate-pulse">
            <Heart className="w-10 h-10 text-[#7A904A]" />
          </div>
        </div>

        <h2 className="text-white mb-6">
          Ready to Experience
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#FFC107] to-[#FFD700]">
            Luxury at Home?
          </span>
        </h2>

        <p className="text-white/90 text-lg sm:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
          Join the growing community of women who are choosing convenience, 
          quality, and self-care with SLO. Your transformation is just a message away.
        </p>

        <button
          onClick={handleWhatsAppClick}
          className="inline-flex items-center gap-3 px-10 py-6 bg-gradient-to-r from-[#FFD700] to-[#FFC107] text-[#7A904A] rounded-full hover:from-[#FFC107] hover:to-[#FFD700] transition-all shadow-2xl hover:shadow-[#FFD700]/50 hover:scale-110 transform duration-300 group"
        >
          <div className="w-10 h-10 bg-[#7A904A] rounded-full flex items-center justify-center group-hover:rotate-12 transition-transform">
            <MessageCircle className="w-5 h-5 text-[#FFD700]" />
          </div>
          <span className="text-lg">Book Your Appointment on WhatsApp</span>
        </button>

        {/* Additional Info */}
        <div className="mt-16 flex flex-col sm:flex-row justify-center gap-6 sm:gap-12 text-white/90">
          <div className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20">
            <Calendar className="w-5 h-5 text-[#FFD700]" />
            <span>Flexible Scheduling</span>
          </div>
          <div className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20">
            <MessageCircle className="w-5 h-5 text-[#FFD700]" />
            <span>Quick Response Time</span>
          </div>
          <div className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20">
            <Heart className="w-5 h-5 text-[#FFD700]" />
            <span>Professional Service</span>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-16 pt-8 border-t border-white/20">
          <p className="text-white/80 text-sm mb-2">
            Have questions before booking? We're here to help.
          </p>
          <p className="text-white mb-6">
            WhatsApp: +243 813 187 9441
          </p>
          
          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-4 text-sm text-white/80">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#FFD700] rounded-full" />
              100% Secure
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#FFD700] rounded-full" />
              Verified Business
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#FFD700] rounded-full" />
              Professional Team
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}