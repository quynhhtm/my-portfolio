"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { personalInfo, education } from "@/lib/projects";
import { useLanguage } from "@/lib/LanguageContext";

function BlinkingCursor() {
  return <span className="inline-block w-[3px] h-[0.9em] bg-[#00ff94] ml-1 align-middle animate-[blink_1s_step-end_infinite]" />;
}

export default function Hero() {
  const [visible, setVisible] = useState(false);
  const { t } = useLanguage();
  useEffect(() => { setVisible(true); }, []);

  const anim = (delay: string) =>
    `transition-all duration-500 ${delay} ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`;

  return (
    <section id="about" className="min-h-screen flex flex-col justify-center px-6 pt-24 pb-16 max-w-5xl mx-auto">
      <div className={`inline-flex items-center gap-2 bg-[#1a1a24] border border-[#2a2a3a] rounded px-3 py-1.5 w-fit mb-6 ${anim("")}`}>
        <span className="w-2 h-2 rounded-full bg-[#00ff94]" />
        <span className="font-mono text-[11px] text-white/80 tracking-wide">
          {education.school} · {t.hero.badge} {education.gpa}
        </span>
      </div>

      <div className={`flex items-center gap-3 mb-4 ${anim("delay-100")}`}>
        <span className="w-6 h-px bg-[#00ff94]" />
        <span className="font-mono text-xs text-[#00ff94] tracking-[4px]">{t.hero.role}</span>
      </div>

      <h1 className={`text-5xl md:text-7xl font-extrabold leading-[1.05] tracking-tight mb-6 ${anim("delay-200")}`}>
        Trinh Manh<br />
        <span className="text-[#00ff94]">Quynh<BlinkingCursor /></span>
      </h1>

      <p className={`font-mono text-sm text-[#6b6b8a] max-w-xl leading-relaxed mb-8 ${anim("delay-300")}`}>
        <span className="text-[#00ff94]">// </span>{t.hero.bio}
      </p>

      <div className={`flex flex-wrap gap-4 mb-16 ${anim("delay-400")}`}>
        <Link href="#projects" className="bg-[#00ff94] text-black font-bold text-sm px-6 py-3 rounded hover:bg-[#00ff94]/90 transition-colors">
          {t.hero.viewProjects}
        </Link>
        <Link href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="bg-transparent text-white font-bold text-sm px-6 py-3 rounded border border-[#2a2a3a] hover:border-[#00ff94]/40 hover:text-[#00ff94] transition-colors">
          GitHub ↗
        </Link>
        <Link href={`mailto:${personalInfo.email}`} className="bg-transparent text-white font-bold text-sm px-6 py-3 rounded border border-[#2a2a3a] hover:border-[#00ff94]/40 hover:text-[#00ff94] transition-colors">
          {t.hero.contact}
        </Link>
      </div>

      <div className={`flex flex-wrap gap-12 pt-8 border-t border-[#2a2a3a] ${anim("delay-500")}`}>
        {(Object.entries(personalInfo.stats) as [keyof typeof t.hero.statLabels, string][]).map(([key, value]) => (
          <div key={key}>
            <span className="block text-3xl font-extrabold text-[#00ff94] leading-none">{value}</span>
            <span className="block font-mono text-[10px] text-[#6b6b8a] tracking-widest mt-1">
              {t.hero.statLabels[key]}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
