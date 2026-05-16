"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { personal } from "@/data/portfolio";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (label: string, href: string) => {
    setActive(label);
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/90 backdrop-blur-md border-b"
          : "bg-transparent"
      }`}
      style={scrolled ? { borderColor: 'rgba(192,57,43,0.06)' } : undefined}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNav("Home", "#hero")}
          className="flex items-center gap-3 transition-opacity"
          aria-label="Home"
        >
          <div className="relative w-10 h-10">
            <Image src="/image/Logo_zarra.png" alt="Logo Zarra" fill sizes="40px" className="object-contain" />
          </div>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNav(link.label, link.href)}
              className={`px-4 py-2 text-sm font-body tracking-widest uppercase transition-all duration-200 rounded ${
                active === link.label
                  ? "bg-[#c0392b] text-white"
                  : "text-text-secondary hover:text-[#c0392b]"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* CTA */}
        <a
          href={`mailto:${personal.email}`}
          className="hidden md:block px-4 py-2 text-xs tracking-widest uppercase border border-white/10 text-white hover:border-[#c0392b] hover:text-[#c0392b] transition-all duration-200 rounded"
        >
          Hire Me
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-0.5 bg-white transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-5 h-0.5 bg-white transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-white transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden px-6 py-4 flex flex-col gap-2" style={{ background: 'rgba(0,0,0,0.95)', borderTop: '1px solid rgba(192,57,43,0.06)' }}>
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNav(link.label, link.href)}
              className={`text-left px-4 py-3 text-sm tracking-widest uppercase rounded transition-all ${
                active === link.label
                  ? "text-palette-red-bright bg-palette-red/10"
                  : "text-text-secondary hover:text-white"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
