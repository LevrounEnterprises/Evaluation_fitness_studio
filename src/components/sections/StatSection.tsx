import { ShieldCheck, Trophy, Users, Star } from "lucide-react";

const stats = [
  { icon: ShieldCheck, title: "Lead Coaches", desc: "Performance Experts", value: "20+" },
  { icon: Trophy, title: "Elite Gear", desc: "Scientific Suite", value: "Premium" },
  { icon: Users, title: "Active Members", desc: "Exclusive Circle", value: "500+" },
  { icon: Star, title: "Highest Rating", desc: "Google Verified", value: "4.9" },
];

export default function StatSection() {
  return (
    <section className="py-24 bg-[#020617] border-y border-white/5 bg-grid relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-x-24">
          {stats.map((stat, index) => (
            <div
              key={stat.title}
              className={`group reveal fade-up stagger-${(index % 5) + 1}`}
            >
              <div className="flex items-center space-x-6 mb-6">
                <div className="w-10 h-10 bg-primary/5 rounded-lg flex items-center justify-center border border-primary/20 group-hover:bg-primary/20 transition-all duration-500">
                  <stat.icon className="text-primary/70 group-hover:text-primary transition-colors" size={18} strokeWidth={1.5} />
                </div>
                <div className="h-px flex-grow bg-gradient-to-r from-white/10 to-transparent" />
              </div>
              
              <h3 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tighter tabular-nums">{stat.value}</h3>
              <p className="text-primary text-[10px] font-black tracking-[0.3em] uppercase mb-1">{stat.title}</p>
              <p className="text-gray-600 text-[10px] font-bold uppercase tracking-widest">{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
