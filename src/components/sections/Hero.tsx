import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-grid">
      {/* Background Image & Overlays */}
      <div className="absolute inset-0 z-0 opacity-60">
        <Image
          src="/images/hero_gym_dark_luxury_1776103937369.png"
          alt="Elite Fitness Environment"
          fill
          className="object-cover grayscale-[40%]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/80 via-transparent to-[#020617]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#020617_100%)]" />
      </div>

      {/* Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <div className="reveal fade-up">
          <span className="inline-block text-primary font-black tracking-[0.5em] uppercase mb-8 text-[10px] md:text-xs stagger-1 bg-primary/10 px-4 py-1.5 rounded-full border border-primary/20">
            Coimbatore&apos;s Premiere Fitness Suite
          </span>
          <h1 className="text-6xl md:text-[9rem] font-black text-white mb-10 tracking-[ -0.05em] leading-[0.85] stagger-2 uppercase">
            BEYOND <br />
            <span className="text-primary italic">LIMITS</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-2xl max-w-2xl mx-auto mb-16 font-medium tracking-tight stagger-3 leading-relaxed opacity-80">
            Experience the evolution of elite performance. We combine cutting-edge science with the ultimate luxury training environment.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 stagger-4">
            <a
              href="#contact"
              className="btn-premium min-w-[280px]"
            >
              Start Free Trial
            </a>
            <a
              href="#services"
              className="px-14 py-5 border-[1px] border-white/10 text-white font-black text-[10px] uppercase tracking-[0.3em] rounded-lg hover:bg-white/5 transition-all hover:border-white/30"
            >
              The Suite
            </a>
          </div>
        </div>
      </div>

      {/* Modern Scroll Indicator */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 reveal fade-in stagger-5 opacity-40">
        <div className="flex flex-col items-center gap-4">
          <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
        </div>
      </div>
    </section>
  );
}
