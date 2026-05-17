"use client";

import Link from "next/link";
import type { Project } from "@/lib/projects";
import { useLanguage } from "@/lib/LanguageContext";

export default function ProjectCard({ project }: { project: Project }) {
  const { t } = useLanguage();
  const desc = t.projects_data[project.id as keyof typeof t.projects_data]?.description ?? project.description;

  return (
    <div className="group bg-[#1a1a24] border border-[#2a2a3a] rounded-xl p-6 hover:border-[#0066ff]/50 transition-all duration-200 hover:-translate-y-1 flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <div className="w-10 h-10 rounded-lg bg-[#111118] border border-[#2a2a3a] flex items-center justify-center text-xl">
          {project.icon}
        </div>
        <div className="flex gap-3">
          {project.github && (
            <Link href={project.github} target="_blank" rel="noopener noreferrer" className="text-[#6b6b8a] hover:text-white transition-colors" aria-label="GitHub/GitLab">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
            </Link>
          )}
        </div>
      </div>

      <h3 className="font-bold text-base mb-1 group-hover:text-[#00ff94] transition-colors">{project.title}</h3>
      <div className="flex items-center gap-3 mb-3">
        <span className="font-mono text-[10px] text-[#00ff94]/70">{project.role}</span>
        <span className="w-1 h-1 rounded-full bg-[#2a2a3a]" />
        <span className="font-mono text-[10px] text-[#6b6b8a]">{project.period}</span>
      </div>

      <p className="font-mono text-xs text-[#6b6b8a] leading-relaxed mb-4 flex-1">{desc}</p>

      <div className="flex items-center justify-between mt-auto pt-3 border-t border-[#2a2a3a]">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span key={tag} className="font-mono text-[10px] text-[#85b7eb]/90 bg-[#0066ff]/8 border border-[#0066ff]/20 px-2 py-0.5 rounded">
              {tag}
            </span>
          ))}
        </div>
        <span className="font-mono text-[10px] text-[#6b6b8a] whitespace-nowrap ml-3">
          {t.projects.teamSize}/{project.teamSize}
        </span>
      </div>
    </div>
  );
}
