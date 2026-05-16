"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { projects } from "@/data/portfolio";

const categories = ["All", "Art", "Graphic Design", "Photography", "Videography", "Video Editing"];

const categoryColors: Record<string, string> = {
  Art: "#c0392b",
  "Graphic Design": "#c0392b",
  Photography: "#c0392b",
  Videography: "#c0392b",
  "Video Editing": "#c0392b",
};

export default function ProjectsSection() {
  const [active, setActive] = useState("All");
  const [visible, setVisible] = useState(projects);
  const [openCard, setOpenCard] = useState<number | null>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const filtered =
      active === "All" ? projects : projects.filter((p) => p.category === active);
    setVisible(filtered);
  }, [active]);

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
      { threshold: 0.05 }
    );
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="projects" className="relative py-24 bg-black overflow-hidden">
      {/* Background */}
      <div className="absolute left-0 bottom-0 w-1/3 h-1/2 opacity-5"
        style={{ background: "radial-gradient(ellipse at left, #7c0000, transparent)" }} />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-px" style={{ background: '#c0392b' }} />
          <span className="font-mono text-xs tracking-[0.4em] uppercase" style={{ color: '#c0392b' }}>02 / Projects</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <h2 className="font-display text-6xl md:text-8xl text-white tracking-wider leading-none">
            RECAP PROJECT
            <br />
          </h2>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-1.5 text-xs font-mono tracking-widest uppercase rounded-full border transition-all duration-200 ${
                  active === cat
                    ? "bg-[#c0392b] border-[#c0392b] text-white"
                    : "border-white/10 text-text-secondary hover:border-[#c0392b] hover:text-[#c0392b]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div ref={ref} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {visible.map((project, i) => (
            <div
              key={project.id}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter') setOpenCard(openCard === project.id ? null : project.id); }}
              onClick={() => setOpenCard(openCard === project.id ? null : project.id)}
              className="project-card group relative overflow-hidden rounded-sm bg-[#050505] cursor-pointer"
              style={{
                gridRow: i === 0 || i === 3 ? "span 2" : "span 1",
                aspectRatio: i === 0 || i === 3 ? "auto" : "1",
                minHeight: i === 0 || i === 3 ? "300px" : "150px",
              }}
            >
              {/* Image */}
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(135deg, ${categoryColors[project.category] || "#222"}22 0%, #000 100%)`,
                }}
              >
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center p-4">
                      <div
                        className="w-10 h-10 rounded mx-auto mb-2 flex items-center justify-center text-xs font-display"
                        style={{ background: `${categoryColors[project.category] || "#444"}33`, color: categoryColors[project.category] || "#fff" }}
                      >
                        {project.category.slice(0, 2).toUpperCase()}
                      </div>
                      <p className="text-text-muted text-[10px] font-mono">No image</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Overlay on hover */}
              <div
                className={`absolute inset-0 transition-opacity duration-300 flex flex-col p-4 ${openCard === project.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                style={{ background: 'rgba(0,0,0,0.8)' }}
              >
                <div className="text-xs font-mono tracking-widest uppercase mb-1" style={{ color: categoryColors[project.category] || '#c0392b' }}>
                  {project.category}
                </div>
                <h3 className="font-display text-lg text-white tracking-wide leading-tight mb-2">
                  {project.title}
                </h3>
                {/* Scrollable description and tags */}
                <div className="flex-1 overflow-y-auto min-h-0 mb-3">
                  <p className="text-text-secondary text-xs leading-relaxed mb-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 bg-white/5 border border-white/10 text-text-muted text-[10px] font-mono rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                {/* View button fixed at bottom */}
                <div className="mt-2">
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setLightbox(project.image || ''); }}
                    className="text-xs font-mono text-[#c0392b] hover:underline disabled:opacity-50"
                    disabled={!project.image}
                  >
                    {project.image ? 'View' : 'No image'}
                  </button>
                </div>
              </div>

              {/* Year badge */}
              <div className="absolute top-2 right-2 px-2 py-0.5 text-text-muted text-[10px] font-mono rounded" style={{ background: 'rgba(0,0,0,0.7)' }}>
                {project.year}
              </div>
            </div>
          ))}
        </div>

        {/* View more */}
        <div className="text-center mt-12">
          <button className="group px-8 py-3 border border-white/10 text-text-secondary text-sm font-mono tracking-widest uppercase hover:border-[#c0392b] hover:text-[#c0392b] transition-all duration-200">
            View All Work
            <span className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
          </button>
        </div>
        {/* Lightbox modal */}
        {lightbox && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6" onClick={() => setLightbox(null)}>
            <div className="relative w-full max-w-4xl h-[80vh]">
              <Image src={lightbox} alt="project" fill className="object-contain" sizes="100vw" />
              <button type="button" onClick={() => setLightbox(null)} className="absolute top-4 right-4 text-white bg-black/40 px-3 py-1 rounded">Close</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
