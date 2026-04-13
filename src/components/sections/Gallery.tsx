import Image from "next/image";

const images = [
  "/images/hero_gym_dark_luxury_1776103937369.png",
  "/images/service_crossfit_premium_1776104121955.png",
  "/images/service_zumba_luxury_1776104211066.png",
  "/images/service_training_premium_1776104495061.png",
  "/images/hero_gym_dark_luxury_1776103937369.png",
  "/images/service_crossfit_premium_1776104121955.png",
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 md:py-48 bg-[#020617] bg-grid">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <span className="text-primary text-[11px] font-black tracking-[0.5em] uppercase mb-6 block reveal fade-up italic">Visual Performance</span>
          <h2 className="text-5xl md:text-[8rem] font-black text-white reveal fade-up stagger-1 uppercase tracking-tighter leading-none">
            THE <span className="text-primary">GALLERY</span>
          </h2>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {images.map((src, index) => (
            <div
              key={index}
              className={`relative rounded-3xl overflow-hidden border border-white/5 group cursor-zoom-in reveal fade-in stagger-${(index % 5) + 1} glass-card`}
            >
              <Image
                src={src}
                alt={`Gallery Performance Plate ${index + 1}`}
                width={800}
                height={1000}
                className="w-full h-auto object-cover transition-all duration-1000 grayscale group-hover:grayscale-0 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-8 text-center">
                 <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-xl flex items-center justify-center text-white border border-white/20 transform translate-y-4 group-hover:translate-y-0 transition-all">
                    <span className="text-2xl font-light">+</span>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
