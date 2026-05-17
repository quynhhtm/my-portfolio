"use client";

import { projects } from "@/lib/projects";
import ProjectCard from "./ProjectCard";
import { useLanguage } from "@/lib/LanguageContext";

export default function Projects() {
  const { t } = useLanguage();
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="projects" className="px-6 py-20 max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-10">
        <span className="font-mono text-[10px] text-[#6b6b8a] tracking-[4px]">{t.projects.sectionTitle}</span>
        <span className="flex-1 h-px bg-[#2a2a3a]" />
        <span className="font-mono text-[10px] text-[#6b6b8a]">{projects.length} {t.projects.total}</span>
      </div>
      <div className="grid md:grid-cols-3 gap-5">
        {featured.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
