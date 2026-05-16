"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { personal, skills, education, experience } from "@/data/portfolio";

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          obs.disconnect();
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
  return ref;
}

const softwareColors: Record<string, string> = {
  Lr: "#31A8FF",
  Canva: "#00ffd0",
  Fi: "#A259FF",
  Cc: "#00B2FF",
  Ip: "#FFD700",
};

export default function AboutSection() {
  const col1 = useReveal();
  const col2 = useReveal();
  const [expandedBio, setExpandedBio] = useState(false);

  return (
    <section id="about" className="relative py-24 bg-black overflow-hidden">
      {/* Background accent */}
      <div className="absolute right-0 top-0 w-1/2 h-full opacity-5"
        style={{ background: "radial-gradient(ellipse at right, #7c0000, transparent)" }} />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-16">
          <div className="w-12 h-px" style={{ background: '#c0392b' }} />
          <span className="font-mono text-xs tracking-[0.4em] uppercase" style={{ color: '#c0392b' }}>01 / About</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Photo + name */}
          <div ref={col1}>
            {/* Name */}
            <p className="font-mono text-xs tracking-[0.3em] text-text-secondary uppercase mb-2">
              Hello, I am
            </p>
            <h2 className="font-display text-3xl md:text-5xl lg:text-6xl text-white tracking-wider leading-none mb-8 break-words" style={{ textShadow: '0 0 12px rgba(192,57,43,0.14)' }}>
              {personal.name.toUpperCase()}
            </h2>

            {/* Photo */}
            <div className="relative w-full max-w-sm">
                <div
                className="relative aspect-[3/4] bg-gradient-to-b from-black/10 to-bg-primary rounded-sm overflow-hidden border border-white/10"
                style={{ boxShadow: "8px 8px 0 rgba(192,57,43,0.08)" }}
              >
                <Image src="/image/ZarraFoto.jpg" alt="Zarra Foto" fill sizes="(min-width:1024px) 320px, (min-width:640px) 280px, 100vw" className="object-cover" />
                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-6 h-6" style={{ borderTopWidth: 2, borderLeftWidth: 2, borderTopColor: '#c0392b', borderLeftColor: '#c0392b' }} />
                <div className="absolute bottom-0 right-0 w-6 h-6" style={{ borderBottomWidth: 2, borderRightWidth: 2, borderBottomColor: '#c0392b', borderRightColor: '#c0392b' }} />
              </div>

              {/* Floating label */}
              <div className="absolute -bottom-4 -right-4 px-4 py-2 text-white text-xs font-mono tracking-widest" style={{ background: '#c0392b' }}>
                CREATIVE
              </div>
            </div>
          </div>

          {/* Right: Info */}
          <div ref={col2} className="space-y-10">
            {/* Bio */}
            <div>
              <h3 className="font-display text-3xl tracking-widest text-white mb-4">ABOUT ME</h3>
              <div>
                <p className="hidden md:block text-text-secondary leading-relaxed text-sm">{personal.bio}</p>
                <p className="block md:hidden text-text-secondary leading-relaxed text-sm">
                  {expandedBio ? personal.bio : `${personal.bio.slice(0,160)}...`}
                </p>
                <button
                  className="mt-3 text-xs font-mono text-[#c0392b] md:hidden"
                  onClick={() => setExpandedBio(!expandedBio)}
                >
                  {expandedBio ? 'Show less' : 'Read more'}
                </button>
              </div>
            </div>

            {/* Software Skills */}
            <div>
              <h3 className="font-display text-2xl tracking-widest text-white mb-5">SOFTWARE SKILLS</h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <div
                    key={skill.name}
                    title={skill.name}
                    className="group relative w-12 h-12 rounded flex items-center justify-center font-bold text-sm cursor-default transition-transform hover:scale-110 border border-white/10"
                    style={{
                      background: `${softwareColors[skill.icon] || "#444"}22`,
                      borderColor: `${softwareColors[skill.icon] || "#444"}44`,
                    }}
                  >
                    <span style={{ color: softwareColors[skill.icon] || "#fff" }}>
                      {skill.icon}
                    </span>
                    {/* Tooltip */}
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-bg-primary border border-white/10 px-2 py-1 rounded text-xs text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      {skill.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Experience grid */}
            <div className="grid sm:grid-cols-2 gap-8">
              {/* Education */}
              <div>
                <h3 className="font-display text-xl tracking-widest text-white mb-4">EDUCATION</h3>
                <div className="space-y-3">
                  {education.map((edu, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: '#c0392b' }} />
                      <div>
                        <p className="text-text-muted text-xs font-mono">{edu.period}</p>
                        <p className="text-text-primary text-sm font-medium">{edu.school}</p>
                        <p className="text-text-secondary text-xs">{edu.major}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div>
                <h3 className="font-display text-xl tracking-widest text-white mb-4">EXPERIENCE</h3>
                <div className="space-y-3">
                  {experience.map((exp, i) => (
                    <div key={i}>
                      <p className="text-text-muted text-xs font-mono">{exp.period}</p>
                      <p className="text-text-primary text-sm font-medium">{exp.role}</p>
                      <p className="text-text-secondary text-xs">{exp.place}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Language */}
            <div>
              <h3 className="font-display text-xl tracking-widest text-white mb-4">LANGUAGE</h3>
              <div className="space-y-2">
                {[
                  { lang: "Indonesia", pct: 85 },
                  { lang: "Java", pct: 65 },
                  { lang: "English", pct: 75 },
                  { lang: "Chinese", pct: 45 },
                  { lang: "Spanyol", pct: 49 },
                  { lang: "Korean", pct: 40 },
                  { lang: "Sign Language", pct: 30 },
                ].map((l) => (
                  <div key={l.lang} className="flex items-center gap-3">
                    <span className="text-text-secondary text-xs font-mono w-20">{l.lang}</span>
                    <div className="flex-1 h-px bg-white/10">
                      <div className="h-px transition-all duration-1000" style={{ width: `${l.pct}%`, background: '#c0392b' }} />
                    </div>
                    <span className="text-text-muted text-xs font-mono w-8 text-right">{l.pct}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
