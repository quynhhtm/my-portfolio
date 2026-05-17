"use client";

import { skills } from "@/lib/projects";
import { useLanguage } from "@/lib/LanguageContext";

const categoryColor: Record<string, string> = {
  languages: "border-[#00ff94]/30 text-[#00ff94] bg-[#00ff94]/5",
  frameworks: "border-[#0066ff]/30 text-[#85b7eb] bg-[#0066ff]/5",
  databases: "border-[#a855f7]/30 text-[#c084fc] bg-[#a855f7]/5",
  testing: "border-[#f59e0b]/30 text-[#fbbf24] bg-[#f59e0b]/5",
};

export default function Skills() {
  const { t } = useLanguage();
  const categories = ["languages", "frameworks", "databases", "testing"] as const;

  return (
    <section id="skills" className="px-6 py-20 max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-10">
        <span className="font-mono text-[10px] text-[#6b6b8a] tracking-[4px]">{t.skills.sectionTitle}</span>
        <span className="flex-1 h-px bg-[#2a2a3a]" />
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        {categories.map((cat) => (
          <div key={cat} className="bg-[#1a1a24] border border-[#2a2a3a] rounded-lg p-5">
            <p className="font-mono text-[10px] text-[#6b6b8a] tracking-widest mb-4 uppercase">
              {t.skills.categories[cat]}
            </p>
            <div className="flex flex-wrap gap-2">
              {skills.filter((s) => s.category === cat).map((skill) => (
                <span key={skill.name} className={`font-mono text-xs px-3 py-1.5 rounded border transition-colors ${categoryColor[cat]}`}>
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
