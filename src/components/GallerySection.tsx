import { Sparkles } from "lucide-react";

// Import local images
import photo8_03 from "../assets/photo_8_2025-12-15_00-48-03.jpg";
import photo8_16 from "../assets/photo_8_2025-12-15_00-48-16.jpg";

const galleryImages = [
  {
    url: "https://images.unsplash.com/photo-1740389702840-47f59e6f232e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBoYWlyJTIwZXh0ZW5zaW9ucyUyMGJsYWNrJTIwd29tYW58ZW58MXx8fHwxNzY1NzUwNDAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Luxury hair extensions",
    size: "large"
  },
  {
    url: photo8_03,
    alt: "Professional braids",
    size: "medium"
  },
  {
    url: "https://i.pinimg.com/736x/2c/a7/da/2ca7da1c0f796fd49ff9718ab27af808.jpg",
    alt: "Beautiful portrait",
    size: "medium"
  },
  {
    url: "https://i.pinimg.com/736x/ea/2d/68/ea2d6898ce6bb98f0d20deddb326f3f8.jpg",
    alt: "Glamorous hairstyle",
    size: "large"
  },
  {
    url: photo8_16,
    alt: "Luxury lifestyle",
    size: "medium"
  },
  {
    url: "https://i.pinimg.com/1200x/89/f4/ba/89f4baf98069986a7b9c621fdd3b5df7.jpg",
    alt: "Professional braiding",
    size: "medium"
  },
];

export function GallerySection() {
  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-white to-stone-50 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-[#7A904A]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-[#FFD700]/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-[#7A904A]/10 rounded-full mb-6 border border-[#7A904A]/30">
            <Sparkles className="w-5 h-5 text-[#7A904A]" />
            <span className="text-[#7A904A]">Our Work</span>
          </div>

          <h2 className="text-stone-900 mb-6">
            Transformations That
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7A904A] to-[#6B8E23]">
              Speak for Themselves
            </span>
          </h2>

          <p className="text-stone-600 max-w-2xl mx-auto text-lg">
            See the artistry and care we bring to every appointment. 
            Your confidence is our masterpiece.
          </p>
        </div>

        {/* Masonry-style Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border-4 border-transparent hover:border-[#FFD700] ${
                image.size === "large" ? "md:row-span-2" : ""
              }`}
            >
              <img
                src={image.url}
                alt={image.alt}
                className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${
                  image.size === "large" ? "h-[400px] md:h-full" : "h-64"
                }`}
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#7A904A]/80 via-[#7A904A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FFD700]/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </div>
          ))}
        </div>

        {/* CTA Below Gallery */}
        <div className="mt-16 text-center">
          <button 
            onClick={() => document.getElementById("cta-section")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-block bg-gradient-to-r from-[#FFD700] to-[#FFC107] text-[#7A904A] px-8 py-4 rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Ready for Your Transformation?
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}