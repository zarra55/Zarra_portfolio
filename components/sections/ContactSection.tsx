"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { personal } from "@/data/portfolio";

const socialIcons: Record<string, string> = {
  linkedin: "in",
  instagram: "IG",
  tiktok: "TK",
  youtube: "YT",
};

const socialColors: Record<string, string> = {
  linkedin: "#c0392b",
  instagram: "#c0392b",
  tiktok: "#c0392b",
  youtube: "#c0392b",
};

const socialLinks: Record<string, string> = {
  instagram: "https://instagram.com/",
  tiktok: "https://tiktok.com/@",
  youtube: "https://youtube.com/@",
};

function getSocialHref(platform: string, username: string) {
  if (!username) return "#";
  if (platform === "linkedin") {
    // Accept only full URL for LinkedIn; if user omitted protocol, prepend https://
    return username.startsWith("http://") || username.startsWith("https://")
      ? username
      : `https://${username}`;
  }
  return `${socialLinks[platform] || "#"}${username}`;
}

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [showSocials, setShowSocials] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
        }
      },
      { threshold: 0.1 }
    );
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="contact" className="relative py-24 bg-black overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at bottom, #000 0%, #050810 100%)" }} />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(192,57,43,0.12), transparent)' }} />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex items-center gap-4 mb-16">
          <div className="w-12 h-px" style={{ background: '#c0392b' }} />
          <span className="font-mono text-xs tracking-[0.4em] uppercase" style={{ color: '#c0392b' }}>03 / Contact</span>
        </div>

        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Contact info */}
          <div>
            <h2 className="font-display text-5xl md:text-7xl text-white tracking-wider leading-tight mb-4">
              CONTACT
              <br />
              <span className="text-white/30">ME</span>
            </h2>

            <p className="text-text-secondary text-sm mb-10 max-w-xs leading-relaxed">
              Tertarik untuk berkolaborasi? Jangan ragu untuk menghubungi aku.
            </p>

            {/* Profile card */}
            <div className="flex items-center gap-4 mb-10 p-4 bg-bg-card rounded border" style={{ borderColor: 'rgba(192,57,43,0.08)' }}>
              <div
                className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #000, #070707)", border: '2px solid rgba(192,57,43,0.12)' }}
              >
                <Image src="/image/Logo_zarra.png" alt="Logo Zarra" width={64} height={64} className="object-contain" />
              </div>
              <div>
                <p className="font-display text-xl text-white tracking-wider">{personal.name.toUpperCase()}</p>
                <p className="text-text-secondary text-xs font-mono">{personal.location}</p>
              </div>
            </div>

            {/* Social links */}
            <div className="space-y-3">
              <div className="md:hidden">
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setShowSocials(!showSocials); }}
                  className="px-4 py-2 border border-white/10 rounded text-sm text-white"
                >
                  {showSocials ? 'Hide socials' : 'Show socials'}
                </button>
              </div>

              <div className={`${showSocials ? 'block' : 'hidden'} md:block space-y-3`}> 
                {Object.entries(personal.socials).map(([platform, username]) => (
                  <a
                    key={platform}
                    href={getSocialHref(platform, username)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 p-3 bg-bg-card/50 border border-white/5 rounded hover:border-white/20 transition-all duration-200 animated-underline"
                  >
                    <div
                      className="w-8 h-8 rounded flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{
                        background: `${socialColors[platform] || "#444"}22`,
                        color: socialColors[platform] || "#fff",
                      }}
                    >
                      {socialIcons[platform] || platform.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="max-w-[60%] md:max-w-none">
                      <p className="text-text-secondary text-xs font-mono uppercase tracking-widest">{platform}</p>
                      <p className="text-white text-sm hidden md:block break-all">
                        {platform === 'linkedin' ? username.replace(/^https?:\/\//, '') : `@${username}`}
                      </p>
                    </div>
                    <span className="ml-auto text-text-muted text-xs opacity-0 group-hover:opacity-100 transition-opacity font-mono">
                      VISIT →
                    </span>
                  </a>
                ))}

                {/* Email */}
                <a
                  href={`mailto:${personal.email}`}
                  className="group flex items-center gap-4 p-3 rounded transition-all duration-200"
                  style={{ background: 'rgba(192,57,43,0.06)', border: '1px solid rgba(192,57,43,0.12)' }}
                >
                  <div className="w-8 h-8 rounded flex items-center justify-center text-xs font-bold flex-shrink-0" style={{ background: 'rgba(192,57,43,0.12)', color: '#c0392b' }}>
                    @
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-widest" style={{ color: 'rgba(192,57,43,0.7)' }}>Email</p>
                    <p className="text-white text-sm">{personal.email}</p>
                  </div>
                  <span className="ml-auto text-xs opacity-0 group-hover:opacity-100 transition-opacity font-mono" style={{ color: '#c0392b' }}>
                    SEND →
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Thank You big text */}
          <div className="flex flex-col items-center justify-center text-center py-12">
            <div
              className="font-display text-[clamp(4rem,10vw,8rem)] leading-none text-white/10 tracking-wider mb-2"
              style={{ WebkitTextStroke: "1px rgba(255,255,255,0.1)" }}
            >
              THANK
            </div>
            <div className="font-display text-[clamp(3rem,8vw,6rem)] leading-none text-white tracking-wider text-glow-red mb-2">
              YOU
            </div>
          

            {/* Decorative element */}
            <div className="mt-8 flex items-center gap-4">
              <div className="w-12 h-px bg-white/10" />
              <span className="font-mono text-xs text-text-muted tracking-widest">PORTFOLIO</span>
              <div className="w-12 h-px bg-white/10" />
            </div>

            <p className="mt-6 text-text-muted text-xs font-mono tracking-widest">
              Made with love by Zarra · {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="mt-16 pt-6 border-t border-white/5 max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-text-muted text-xs font-mono">
          © 2025 {personal.name} — All rights reserved
        </p>
        <p className="text-text-muted text-xs font-mono">
          Built with Next.js · Tailwind CSS · Vercel
        </p>
      </div>
    </section>
  );
}
