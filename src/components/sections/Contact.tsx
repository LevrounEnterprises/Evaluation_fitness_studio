import { Phone, Mail, MapPin, Clock, Instagram, ArrowRight } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    title: "Enquiries",
    detail: "+91 95144 05144",
    link: "tel:+919514405144",
  },
  {
    icon: Mail,
    title: "Email Us",
    detail: "info@evolutionsfitnessclub.com",
    link: "mailto:info@evolutionsfitnessclub.com",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-48 bg-[#020617] border-t border-white/5 bg-grid">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          {/* Contact Details */}
          <div>
            <span className="text-primary text-[11px] font-black tracking-[0.6em] uppercase mb-8 block reveal fade-up">Acquisition</span>
            <h2 className="text-6xl md:text-[8rem] font-black text-white mb-16 reveal fade-up stagger-1 uppercase tracking-tight leading-none">
              BEGIN YOUR <br />
              <span className="text-primary italic">LEGACY</span>
            </h2>

            <div className="space-y-12 mb-20">
              {contactInfo.map((info, index) => (
                <a
                  key={info.title}
                  href={info.link}
                  className={`flex items-center space-x-12 group reveal fade-up stagger-${index + 2}`}
                >
                  <div className="w-px h-16 bg-white/10 group-hover:bg-primary transition-all duration-700" />
                  <div>
                    <h3 className="text-gray-600 text-[10px] font-black tracking-[0.4em] uppercase mb-3">{info.title}</h3>
                    <p className="text-white text-2xl md:text-3xl font-black group-hover:text-primary transition-colors tracking-tight tabular-nums">{info.detail}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="flex items-center space-x-10 reveal fade-in stagger-4">
              <a 
                href="https://instagram.com/evolutionsfitness" 
                target="_blank"
                className="group flex items-center space-x-4 px-6 py-3 rounded-full border border-white/5 hover:border-primary transition-all"
              >
                <Instagram size={18} className="text-gray-500 group-hover:text-primary transition-colors" />
                <span className="text-gray-500 text-[10px] font-black tracking-[0.3em] uppercase group-hover:text-white transition-colors">Instagram</span>
              </a>
            </div>
          </div>

          {/* Luxury Action Container */}
          <div className="relative aspect-square lg:aspect-[4/5] rounded-[3rem] overflow-hidden border border-white/5 reveal fade-in stagger-3 glass-card bg-grid group">
             <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
             <div className="absolute inset-0 flex flex-col items-center justify-center p-12 md:p-24 text-center">
               <MapPin className="text-primary/10 mb-10 group-hover:text-primary group-hover:scale-110 transition-all duration-700" size={80} strokeWidth={0.5} />
               <h3 className="text-3xl md:text-4xl font-black text-white mb-6 uppercase tracking-tight italic">Saibaba Colony</h3>
               <p className="text-gray-500 text-sm uppercase tracking-widest mb-12 max-w-xs font-bold leading-loose">
                 272 B VKS Complex, NSR Road, Coimbatore. <br />
                 Exclusive Gated Access.
               </p>
               <a 
                 href="https://maps.google.com/?q=Evolutions+Fitness+Club+Coimbatore" 
                 target="_blank"
                 className="btn-premium flex items-center space-x-4"
               >
                 <span>Aquire Directions</span>
                 <ArrowRight size={16} />
               </a>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
