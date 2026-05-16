"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { personal } from "@/data/portfolio";

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    requestAnimationFrame(() => {
      el.style.transition = "opacity 1s ease, transform 1s ease";
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    });
  }, []);

  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden scanline-container bg-black"
    >
      {/* Background layers */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #000 0%, #070707 100%)' }} />

      {/* Red diagonal accent - moved behind content and narrowed */}
      <div
        className="absolute left-0 top-0 w-1/4 h-full opacity-10 pointer-events-none -z-10"
        style={{
          background: "linear-gradient(135deg, #7c0000 0%, transparent 70%)",
        }}
      />

      {/* Blue accent right */}
      <div
        className="absolute right-0 bottom-0 w-1/3 h-1/2 opacity-10 pointer-events-none"
        style={{
          background: "linear-gradient(315deg, #7c0000 0%, transparent 60%)",
        }}
      />

      {/* Grid lines overlay */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Floating photo removed to avoid layout overlap on smaller screens */}

      {/* Main content */}
      <div ref={ref} className="relative z-20 text-center px-4 sm:px-6 max-w-4xl mx-auto w-full">
        {/* Tag line above */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 mb-5 sm:mb-6">
          <div className="w-8 h-px" style={{ background: '#c0392b' }} />
          <span className="text-[10px] sm:text-xs tracking-[0.28em] sm:tracking-[0.4em] uppercase font-mono text-center" style={{ color: '#c0392b' }}>
            {personal.tagline}
          </span>
          <div className="w-8 h-px" style={{ background: '#c0392b' }} />
        </div>

        {/* Big title */}
        <h1 className="font-display text-[clamp(3.2rem,15vw,6rem)] sm:text-[clamp(4rem,16vw,7.5rem)] leading-none tracking-wider text-white mb-2 break-words px-2">PORTFOLIO</h1>


        {/* Role badge */}
        <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 border rounded mb-8 sm:mb-10 max-w-full" style={{ borderColor: 'rgba(192,57,43,0.15)', background: 'rgba(0,0,0,0.35)' }}>
          <div className="w-1.5 h-1.5 bg-[#c0392b] rounded-full animate-pulse" />
          <span className="text-[10px] sm:text-sm tracking-[0.22em] sm:tracking-[0.3em] uppercase text-center" style={{ color: '#c0392b' }}>
            {personal.role}
          </span>
        </div>

        {/* CTA buttons - styled like game menu */}
        <div className="flex flex-col md:flex-row items-center gap-3 mt-6 sm:mt-8 w-full px-2 sm:px-0">
          {[
            { label: "START", href: "#about", primary: true },
            { label: "PROJECTS", href: "#projects", primary: false },
            { label: "CONTACT", href: "#contact", primary: false },
          ].map((btn) => (
            <button
              key={btn.label}
              onClick={() =>
                document.querySelector(btn.href)?.scrollIntoView({ behavior: "smooth" })
              }
              className={`group relative w-full sm:w-auto max-w-[18rem] px-6 sm:px-8 md:px-12 py-3 font-display text-lg sm:text-2xl tracking-[0.22em] sm:tracking-[0.3em] transition-all duration-200 ${
                btn.primary
                    ? "text-white border border-[#7c0000]/30 hover:border-[#c0392b] hover:text-white"
                      : "text-text-secondary border border-transparent hover:text-white hover:border-[#c0392b]"
              }`}
            >
              {btn.primary && (
                <span className="absolute left-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              )}
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 hover:text-text-secondary transition-colors"
      >
        <span className="text-xs tracking-widest font-mono" style={{ color: '#c0392b' }}>SCROLL</span>
        <div className="w-px h-8" style={{ background: 'linear-gradient(180deg,#c0392b,#000)' }} />
      </button>

      {/* Bottom info strip */}
      <div className="absolute bottom-8 right-8 text-right hidden md:block">
        <p className="text-text-muted text-xs font-mono tracking-widest">{personal.location}</p>
        <p className="text-text-muted text-xs font-mono tracking-widest mt-1">© 2026</p>
      </div>
    </section>
  );
}
