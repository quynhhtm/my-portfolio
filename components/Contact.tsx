"use client";

import Link from "next/link";
import { personalInfo } from "@/lib/projects";
import { useLanguage } from "@/lib/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="px-6 py-20 max-w-5xl mx-auto border-t border-[#2a2a3a]">
      <div className="flex items-center gap-4 mb-10">
        <span className="font-mono text-[10px] text-[#6b6b8a] tracking-[4px]">{t.contact.sectionTitle}</span>
        <span className="flex-1 h-px bg-[#2a2a3a]" />
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <h2 className="text-3xl font-extrabold mb-2">{t.contact.heading}</h2>
          <p className="font-mono text-sm text-[#6b6b8a]">
            <span className="text-[#00ff94]">// </span>{t.contact.sub}
          </p>
          <div className="mt-4 space-y-1">
            <Link href={`mailto:${personalInfo.email}`} className="block font-mono text-sm text-[#00ff94] hover:underline">
              {personalInfo.email}
            </Link>
            <p className="font-mono text-sm text-[#6b6b8a]">{personalInfo.phone}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link href={personalInfo.github} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#111118] border border-[#2a2a3a] text-white font-mono text-xs px-4 py-2.5 rounded hover:border-[#6b6b8a] transition-colors">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            GitHub
          </Link>
          <Link href={`mailto:${personalInfo.email}`}
            className="flex items-center gap-2 bg-[#00ff94]/5 border border-[#00ff94]/30 text-[#00ff94] font-mono text-xs px-4 py-2.5 rounded hover:bg-[#00ff94]/10 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Email
          </Link>
        </div>
      </div>

      <div className="mt-16 pt-8 border-t border-[#2a2a3a] flex flex-col md:flex-row justify-between items-center gap-2">
        <p className="font-mono text-xs text-[#6b6b8a]">© {new Date().getFullYear()} Trinh Manh Quynh</p>
        <p className="font-mono text-xs text-[#6b6b8a]">
          {t.contact.builtWith} <span className="text-[#00ff94]">Next.js 15</span> · {t.contact.deployedOn} <span className="text-[#00ff94]">Vercel</span>
        </p>
      </div>
    </section>
  );
}
