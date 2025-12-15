import { ShieldCheck, Shirt, Phone, Sparkles, Award, Clock } from "lucide-react";

const trustSignals = [
  {
    icon: ShieldCheck,
    title: "Registered Business",
    description: "We're a legitimate, registered company with proper documentation and business structure.",
  },
  {
    icon: Shirt,
    title: "Uniformed Stylists",
    description: "All professionals wear branded uniforms for easy identification and professionalism.",
  },
  {
    icon: Sparkles,
    title: "Sanitized Tools",
    description: "Every tool is cleaned and sanitized before each appointment. Your safety comes first.",
  },
  {
    icon: Phone,
    title: "Dedicated Work Phone",
    description: "Professional booking line for clear communication and appointment management.",
  },
  {
    icon: Award,
    title: "Trained Professionals",
    description: "Our stylists are experienced, skilled, and passionate about delivering quality results.",
  },
  {
    icon: Clock,
    title: "Structured Appointments",
    description: "Organized scheduling system ensures punctuality and respect for your time.",
  },
];

export function TrustSignalsSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-stone-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#7A904A]/10 rounded-full mb-6">
            <span className="text-[#7A904A]">Your Safety Matters</span>
          </div>

          <h2 className="text-stone-900 mb-6">
            Why You Can Trust SLO
          </h2>

          <p className="text-stone-600 max-w-2xl mx-auto text-lg">
            We understand that inviting someone into your home requires trust. 
            That's why we've built every aspect of our service around professionalism, 
            safety, and your peace of mind.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {trustSignals.map((signal, index) => {
            const Icon = signal.icon;
            return (
              <div
                key={index}
                className="flex items-start gap-4 p-6 bg-white rounded-xl border border-[#7A904A]/20 hover:border-[#FFD700] hover:shadow-md transition-all"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#7A904A] to-[#6B8E23] rounded-xl flex items-center justify-center">
                  <Icon className="w-6 h-6 text-[#FFD700]" />
                </div>
                <div>
                  <h3 className="text-stone-900 mb-2">{signal.title}</h3>
                  <p className="text-stone-600">{signal.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Customer Reassurance */}
        <div className="mt-16 bg-gradient-to-br from-[#7A904A] to-[#6B8E23] rounded-2xl p-8 sm:p-12 text-center text-white shadow-xl border-4 border-[#FFD700]/30">
          <ShieldCheck className="w-16 h-16 mx-auto mb-6 text-[#FFD700]" />
          <h3 className="mb-4 text-white">Your Comfort is Our Priority</h3>
          <p className="text-white/90 max-w-2xl mx-auto text-lg">
            We've thought through every detail to ensure you feel safe, respected, and valued. 
            From our professional appearance to our structured processes, everything is designed 
            to give you confidence in choosing SLO.
          </p>
        </div>
      </div>
    </section>
  );
}