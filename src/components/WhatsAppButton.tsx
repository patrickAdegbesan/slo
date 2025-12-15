import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  const handleClick = () => {
    // SLO Company WhatsApp number
    const phoneNumber = "2438131879441"; // Format: country code + number (no + or spaces)
    const message = encodeURIComponent("Hi! I'd like to book an appointment with SLO.");
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white px-6 py-4 rounded-full shadow-2xl hover:shadow-[#25D366]/50 hover:scale-105 transition-all duration-300 slo-breathing-pulse border-4 border-[#FFD700]"
      aria-label="Book via WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="hidden sm:inline">Book Now</span>
    </button>
  );
}