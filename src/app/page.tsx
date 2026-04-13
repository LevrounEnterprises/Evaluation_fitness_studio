"use client";

import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import StatSection from "@/components/sections/StatSection";
import Gallery from "@/components/sections/Gallery";
import Contact from "@/components/sections/Contact";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--background)] bg-grid">
      <Navbar />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Metric Suite */}
      <StatSection />
      
      {/* Enhanced Pro About Section */}
      <section id="about" className="py-24 md:py-48 bg-[#020617] overflow-hidden border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-24">
            <div className="lg:w-1/2 reveal slide-left">
              <span className="text-primary text-[10px] font-black tracking-[0.6em] uppercase mb-8 block stagger-1 italic">Est. 2017</span>
              <h2 className="text-5xl md:text-[8rem] font-black text-white mb-16 reveal fade-up stagger-2 uppercase tracking-tight leading-[0.85]">
                LIMITLESS <br />
                <span className="text-primary italic">PRECISION</span>
              </h2>
              <p className="text-gray-400 text-lg md:text-xl mb-12 leading-relaxed stagger-3 font-medium opacity-80">
                Evolutions is not a gym. It is an engineering chamber for the human body. We dispense with distractions and focus entirely on elite performance protocols.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 stagger-4">
                {[
                  "Biometric Analysis",
                  "Scientific Protocol",
                  "Industrial Suite",
                  "Elite Circle"
                ].map((item) => (
                  <div key={item} className="flex items-center space-x-4 glass-card p-6 group cursor-default">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full group-hover:scale-[3] transition-transform duration-500 shadow-[0_0_10px_rgba(74,222,128,0.5)]" />
                    <span className="text-white text-[11px] font-black uppercase tracking-[0.3em] font-montserrat">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="lg:w-1/2 relative h-[700px] w-full bg-[#020617] rounded-[3rem] overflow-hidden border border-white/5 reveal fade-in stagger-2 group">
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--primary)_0%,_transparent_100%)] opacity-5 transform group-hover:scale-110 transition-transform duration-[20s]" />
               <div className="absolute inset-0 flex flex-col items-center justify-center p-16">
                  <div className="text-center z-10 font-montserrat">
                    <p className="text-primary text-[14rem] font-black opacity-[0.03] select-none translate-y-24 tracking-tighter">PROTO</p>
                    <p className="text-white text-3xl font-black tracking-[0.5em] uppercase -mt-16 bg-black px-8 py-3 border border-primary/30 group-hover:border-primary transition-all duration-700">SPECIFICATION</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialty Suite */}
      <Services />
      
      {/* Visual Identity */}
      <Gallery />

      {/* Pro Call to Action */}
      <section className="py-48 md:py-72 bg-primary relative overflow-hidden group cursor-pointer" onClick={() => window.location.href = 'tel:+919514405144'}>
         <div className="absolute inset-0 bg-[#020617] translate-y-full group-hover:translate-y-0 transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]" />
         <div className="max-w-7xl mx-auto px-6 relative z-10 text-center reveal fade-up">
            <span className="text-[10px] font-black tracking-[0.6em] uppercase mb-10 block text-black group-hover:text-primary transition-colors duration-1000 italic">Immediate Consultation Available</span>
            <h2 className="text-6xl md:text-[10rem] font-black text-black group-hover:text-white transition-colors duration-1000 mb-16 leading-[0.8] tracking-tighter uppercase transition-all">
              AQUIRE <br />
              <span className="italic">ACCESS</span>
            </h2>
            <div className="inline-block px-20 py-6 bg-black text-white group-hover:bg-primary group-hover:text-black transition-all duration-1000 rounded-lg font-black text-[12px] tracking-[0.4em] uppercase border border-black group-hover:shadow-[0_0_50px_rgba(0,0,0,0.5)]">
               Register Private Consultation
            </div>
         </div>
      </section>

      {/* Acquisition Suite */}
      <Contact />
      
      <footer className="py-24 bg-[#020617] border-t border-white/5 text-center px-6 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <p className="text-gray-600 text-[10px] font-black tracking-[0.8em] uppercase mb-8">
          EVOLUTIONS FITNESS CLUB — WORLD CLASS SUITE
        </p>
        <p className="text-gray-800 text-[9px] tracking-[0.5em] uppercase leading-loose font-bold">
          272 B VKS Complex, NSR Road, Coimbatore. <br />
          Experience Curated Human Performance.
        </p>
      </footer>
      
      <WhatsAppButton />
    </main>
  );
}
