import { Menu, X } from "lucide-react";
import { useState } from "react";
import logoImage from "figma:asset/fc00481037f3342c5d001234eddb09f722fafa7c.png";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <img src={logoImage} alt="SLO Logo" className="h-10 w-auto" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection("about")} className="text-stone-700 hover:text-[#7A904A] transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection("services")} className="text-stone-700 hover:text-[#7A904A] transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection("gallery")} className="text-stone-700 hover:text-[#7A904A] transition-colors">
              Gallery
            </button>
            <button onClick={() => scrollToSection("how-it-works")} className="text-stone-700 hover:text-[#7A904A] transition-colors">
              How It Works
            </button>
            <button 
              onClick={() => scrollToSection("cta-section")}
              className="px-6 py-3 bg-gradient-to-r from-[#7A904A] to-[#6B8E23] text-white rounded-full slo-button-hover"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-stone-700 hover:text-[#7A904A] transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-3 border-t border-stone-200">
            <button onClick={() => scrollToSection("about")} className="block w-full text-left px-4 py-2 text-stone-700 hover:bg-stone-50 rounded-lg">
              About
            </button>
            <button onClick={() => scrollToSection("services")} className="block w-full text-left px-4 py-2 text-stone-700 hover:bg-stone-50 rounded-lg">
              Services
            </button>
            <button onClick={() => scrollToSection("gallery")} className="block w-full text-left px-4 py-2 text-stone-700 hover:bg-stone-50 rounded-lg">
              Gallery
            </button>
            <button onClick={() => scrollToSection("how-it-works")} className="block w-full text-left px-4 py-2 text-stone-700 hover:bg-stone-50 rounded-lg">
              How It Works
            </button>
            <button 
              onClick={() => scrollToSection("cta-section")}
              className="block w-full px-4 py-3 bg-gradient-to-r from-[#7A904A] to-[#6B8E23] text-white rounded-lg text-center"
            >
              Book Now
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
