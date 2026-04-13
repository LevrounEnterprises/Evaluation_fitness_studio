import Image from "next/image";
import { Dumbbell, Users, Activity, Heart, ArrowUpRight } from "lucide-react";

const services = [
  {
    title: "Strength Lab",
    description: "Advanced biomechanics for progressive overload in a curated suite.",
    icon: Dumbbell,
    image: "/images/hero_gym_dark_luxury_1776103937369.png",
  },
  {
    title: "CrossFit Box",
    description: "High-intensity functional arena for peak metabolic conditioning.",
    icon: Activity,
    image: "/images/service_crossfit_premium_1776104121955.png",
  },
  {
    title: "Zumba Studio",
    description: "Dynamic movement and rhythmic fitness in an immersive environment.",
    icon: Users,
    image: "/images/service_zumba_luxury_1776104211066.png",
  },
  {
    title: "Elite Coaching",
    description: "Clinical precision in personal training tailored to your biology.",
    icon: Heart,
    image: "/images/service_training_premium_1776104495061.png",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-48 bg-[#020617] bg-grid">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-12">
          <div className="max-w-3xl">
            <span className="text-primary text-[11px] font-black tracking-[0.5em] uppercase mb-6 block reveal fade-up italic">Exclusive Disciplines</span>
            <h2 className="text-6xl md:text-[8rem] font-black text-white reveal fade-up stagger-1 uppercase tracking-[-0.04em] leading-[0.9]">
              THE <br />
              <span className="text-primary">CORE SUITE</span>
            </h2>
          </div>
          <p className="text-gray-500 text-lg max-w-sm reveal fade-up stagger-2 leading-relaxed font-medium">
            Every discipline is delivered through a lens of scientific precision and unparalleled luxury.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 border border-white/5 overflow-hidden rounded-[2rem]">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group relative h-[600px] bg-[#020617] overflow-hidden reveal fade-up stagger-${(index % 5) + 1}`}
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover transition-all duration-1000 grayscale group-hover:grayscale-0 group-hover:scale-105 opacity-20 group-hover:opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-90" />
              
              <div className="absolute inset-0 p-12 md:p-20 flex flex-col justify-end">
                <service.icon className="text-primary mb-8 transform group-hover:-translate-y-2 transition-transform duration-700" size={32} strokeWidth={1} />
                <h3 className="text-4xl md:text-5xl font-black text-white mb-6 uppercase tracking-tight">{service.title}</h3>
                <p className="text-gray-400 text-lg max-w-xs mb-10 opacity-70 group-hover:opacity-100 transition-opacity duration-700 font-medium">
                  {service.description}
                </p>
                
                <a href="#contact" className="flex items-center space-x-4 group/btn w-fit">
                   <span className="text-primary text-[10px] font-black uppercase tracking-[0.4em]">Inquire Details</span>
                   <div className="w-8 h-8 rounded-full border border-primary/30 flex items-center justify-center group-hover/btn:bg-primary group-hover/btn:text-black transition-all">
                      <ArrowUpRight size={14} />
                   </div>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
