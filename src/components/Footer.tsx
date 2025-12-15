import { Heart, Instagram, Facebook, Twitter } from "lucide-react";
import logoImage from "figma:asset/fc00481037f3342c5d001234eddb09f722fafa7c.png";

export function Footer() {
  return (
    <footer className="bg-[#2D2D2D] text-stone-300 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logoImage} alt="SLO Logo" className="h-10 w-auto" />
            </div>
            <p className="text-stone-400 text-sm">
              Premium hair styling delivered to your home. Professional, convenient, and affordable.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="hover:text-[#FFD700] transition-colors">About SLO</a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FFD700] transition-colors">Our Services</a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#FFD700] transition-colors">How It Works</a>
              </li>
              <li>
                <a href="#cta-section" className="hover:text-[#FFD700] transition-colors">Book Now</a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-stone-400">Professional Hairstyling</li>
              <li className="text-stone-400">Braids & Protective Styles</li>
              <li className="text-stone-400">Extension Services</li>
              <li className="text-stone-400">Wellness Experience</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white mb-4">Connect</h3>
            <div className="space-y-3">
              <p className="text-sm text-stone-400">
                WhatsApp: +243 813 187 9441
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-[#7A904A] rounded-full flex items-center justify-center hover:bg-[#FFD700] transition-colors">
                  <Instagram className="w-5 h-5 text-white" />
                </a>
                <a href="#" className="w-10 h-10 bg-[#7A904A] rounded-full flex items-center justify-center hover:bg-[#FFD700] transition-colors">
                  <Facebook className="w-5 h-5 text-white" />
                </a>
                <a href="#" className="w-10 h-10 bg-[#7A904A] rounded-full flex items-center justify-center hover:bg-[#FFD700] transition-colors">
                  <Twitter className="w-5 h-5 text-white" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-stone-700 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-stone-400">
          <p>© 2025 SLO. All rights reserved. Registered Business.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#FFD700] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#FFD700] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}