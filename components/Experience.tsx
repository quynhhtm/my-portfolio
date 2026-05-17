"use client";

import { experiences, education } from "@/lib/projects";
import { useLanguage } from "@/lib/LanguageContext";

export default function Experience() {
  const { t } = useLanguage();
  const exp = experiences[0];
  const expT = t.experience_data;
  const eduT = t.education_data;

  return (
    <section id="experience" className="px-6 py-20 max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-10">
        <span className="font-mono text-[10px] text-[#6b6b8a] tracking-[4px]">{t.experience.sectionTitle}</span>
        <span className="flex-1 h-px bg-[#2a2a3a]" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Work Experience */}
        <div>
          <p className="font-mono text-[10px] text-[#00ff94] tracking-widest mb-6">{t.experience.workTitle}</p>
          <div className="bg-[#1a1a24] border border-[#2a2a3a] rounded-xl p-6">
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-bold text-sm">{exp.company}</h3>
              <span className="font-mono text-[10px] text-[#6b6b8a] whitespace-nowrap ml-3">{exp.period}</span>
            </div>
            <p className="font-mono text-xs text-[#00ff94]/80 mb-3">{expT.role}</p>

            <p className="font-mono text-[10px] text-[#6b6b8a] mb-1 tracking-wider uppercase">
              {t.experience.project}: {exp.project}
            </p>
            <p className="font-mono text-xs text-[#6b6b8a] leading-relaxed mb-4">{expT.projectDesc}</p>

            <ul className="space-y-1.5 mb-4">
              {expT.responsibilities.map((r: string, j: number) => (
                <li key={j} className="flex gap-2 font-mono text-xs text-[#6b6b8a]">
                  <span className="text-[#00ff94] mt-0.5">›</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#2a2a3a]">
              {exp.tags.map((tag) => (
                <span key={tag} className="font-mono text-[10px] text-[#85b7eb]/90 bg-[#0066ff]/8 border border-[#0066ff]/20 px-2 py-0.5 rounded">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Education */}
        <div>
          <p className="font-mono text-[10px] text-[#00ff94] tracking-widest mb-6">{t.experience.eduTitle}</p>
          <div className="bg-[#1a1a24] border border-[#2a2a3a] rounded-xl p-6">
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-bold text-sm leading-snug max-w-[200px]">{education.school}</h3>
              <span className="font-mono text-[10px] text-[#6b6b8a] whitespace-nowrap ml-3">{education.period}</span>
            </div>
            <p className="font-mono text-xs text-[#00ff94]/80 mb-4">{eduT.major}</p>
            <div className="bg-[#111118] border border-[#2a2a3a] rounded-lg p-4 mt-4">
              <p className="font-mono text-[10px] text-[#6b6b8a] tracking-widest mb-1">GPA</p>
              <p className="text-3xl font-extrabold text-[#00ff94]">{education.gpa.split(" /")[0]}</p>
              <p className="font-mono text-[10px] text-[#6b6b8a] mt-1">{t.experience.gpaLabel}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
