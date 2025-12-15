import { Heart, Shield, Sparkles } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import uniformImage from "figma:asset/5916ec462108af08fd43e3ff7302f330dfce0b54.png";

export function AboutSection() {
  const { isVisible: contentVisible, ref: contentRef } = useScrollReveal();
  const { isVisible: imageVisible, ref: imageRef } = useScrollReveal();
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-[#7A904A] to-[#6B8E23] relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFD700]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FFD700]/5 rounded-full blur-3xl" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Grid */}
          <div 
            ref={imageRef}
            className={`relative slo-reveal ${imageVisible ? 'visible' : ''}`}
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://static01.nyt.com/images/2016/01/03/travel/03DOMINICAN1/03DOMINICAN1-jumbo.jpg?quality=75&auto=webp"
                  alt="Wellness and care"
                  className="rounded-2xl shadow-2xl w-full h-48 object-cover border-4 border-white/20"
                />
                <img
                  src="https://cdn.shopify.com/s/files/1/0777/2341/files/ConvertOut-Resized-Copy_of_Single_Room_2048x2048.jpg?v=1711398265"
                  alt="SLO Professional in uniform"
                  className="rounded-2xl shadow-2xl w-full h-64 object-cover border-4 border-[#FFD700]/50"
                />
              </div>
              <div className="space-y-4 mt-8">
                <img
                  src="https://i.pinimg.com/736x/d2/be/5c/d2be5c92251717c78d8304b791fe72f0.jpg"
                  alt="Luxury lifestyle"
                  className="rounded-2xl shadow-2xl w-full h-64 object-cover border-4 border-white/20"
                />
                <img
                  src="https://beccahairandbeauty.co.uk/wp-content/uploads/2021/06/becca-hair-salon.jpg"
                  alt="Beauty salon luxury"
                  className="rounded-2xl shadow-2xl w-full h-48 object-cover border-4 border-white/20"
                />
              </div>
            </div>
            {/* Glow Effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-[#FFD700]/20 to-[#FFC107]/20 rounded-3xl blur-2xl -z-10" />
          </div>

          {/* Content */}
          <div 
            ref={contentRef}
            className={`slo-reveal ${contentVisible ? 'visible' : ''}`}
          >
            <div className="inline-block px-6 py-3 bg-gradient-to-r from-[#FFD700]/20 to-[#FFC107]/20 backdrop-blur-sm rounded-full mb-6 border border-[#FFD700]/30">
              <span className="text-[#FFD700]">About SLO</span>
            </div>

            <h2 className="text-white mb-6">
              More Than Hair Styling—
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] to-[#FFC107]">
                It's Self-Care
              </span>
            </h2>

            <p className="text-white/90 mb-6 text-lg">
              SLO is a registered self-care and wellness brand dedicated to bringing professional 
              hair styling services directly to your home. We believe that luxury and convenience 
              shouldn't be mutually exclusive.
            </p>

            <p className="text-white/90 mb-8 text-lg">
              Founded on the principles of trust, professionalism, and accessibility, we're here 
              to redefine what premium hair care looks like—without the premium price tag or 
              the hassle of traditional salons.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4 bg-white/10 backdrop-blur-sm p-5 rounded-xl border border-white/20">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#FFD700] to-[#FFC107] rounded-xl flex items-center justify-center shadow-lg shadow-[#FFD700]/50">
                  <Shield className="w-6 h-6 text-[#7A904A]" />
                </div>
                <div>
                  <h3 className="text-white mb-1">Registered & Professional</h3>
                  <p className="text-white/80">
                    We're a legitimate, registered business with structured processes and trained professionals.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white/10 backdrop-blur-sm p-5 rounded-xl border border-white/20">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#FFD700] to-[#FFC107] rounded-xl flex items-center justify-center shadow-lg shadow-[#FFD700]/50">
                  <Heart className="w-6 h-6 text-[#7A904A]" />
                </div>
                <div>
                  <h3 className="text-white mb-1">Built on Trust</h3>
                  <p className="text-white/80">
                    Your safety and comfort are our top priorities. Every detail is designed with you in mind.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white/10 backdrop-blur-sm p-5 rounded-xl border border-white/20">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#FFD700] to-[#FFC107] rounded-xl flex items-center justify-center shadow-lg shadow-[#FFD700]/50">
                  <Sparkles className="w-6 h-6 text-[#7A904A]" />
                </div>
                <div>
                  <h3 className="text-white mb-1">Quality First</h3>
                  <p className="text-white/80">
                    We bring salon-quality results to your doorstep, with the care and attention you deserve.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}