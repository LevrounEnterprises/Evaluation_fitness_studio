"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Instagram, Phone } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 px-6 py-4",
        isScrolled
          ? "bg-[#020617]/95 backdrop-blur-xl py-3 border-b border-white/5 shadow-2xl"
          : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-2 group">
          <span className="text-2xl font-black tracking-tighter text-white font-montserrat uppercase group-hover:scale-105 transition-transform">
            EVOLUTIONS<span className="text-primary italic">.</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-primary transition-all hover:-translate-y-0.5"
            >
              {link.name}
            </Link>
          ))}
          <a
            href="tel:+919514405144"
            className="btn-premium !py-2.5 !px-8 shadow-primary/20"
          >
            Join Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white transition-transform active:scale-90"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#020617]/98 backdrop-blur-2xl border-b border-white/5 md:hidden animate-in fade-in slide-in-from-top-4">
          <div className="flex flex-col p-10 space-y-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm font-black uppercase tracking-[0.3em] text-gray-300 text-center"
              >
                {link.name}
              </Link>
            ))}
            <a
              href="tel:+919514405144"
              className="btn-premium text-center"
            >
              Join Now
            </a>
            <div className="pt-6 flex items-center justify-center space-x-10 border-t border-white/5">
              <a href="https://instagram.com/evolutionsfitness" target="_blank" className="text-gray-500 hover:text-primary transition-colors">
                <Instagram size={24} strokeWidth={1.5} />
              </a>
              <a href="tel:+919514405144" className="text-gray-500 hover:text-primary transition-colors">
                <Phone size={24} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
