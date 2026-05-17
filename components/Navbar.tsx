"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useLanguage } from "@/lib/LanguageContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { locale, t, toggleLocale } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#projects", label: t.nav.projects },
    { href: "#experience", label: t.nav.experience },
    { href: "#skills", label: t.nav.skills },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0a0a0f]/95 backdrop-blur-sm border-b border-[#2a2a3a]" : "bg-transparent"}`}
    >
      <nav className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="font-mono text-sm text-[#00ff94] tracking-widest hover:opacity-80 transition-opacity"
        >
          &lt;TMQ /&gt;
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-mono text-xs text-[#6b6b8a] tracking-widest hover:text-[#00ff94] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {/* Language toggle */}
          <button
            onClick={toggleLocale}
            className="flex items-center gap-1.5 font-mono text-xs border border-[#2a2a3a] rounded px-3 py-2 hover:border-[#00ff94]/40 transition-colors"
            aria-label="Toggle language"
          >
            <span
              className={locale === "vi" ? "text-[#00ff94]" : "text-[#6b6b8a]"}
            >
              VI
            </span>
            <span className="text-[#2a2a3a]">|</span>
            <span
              className={locale === "en" ? "text-[#00ff94]" : "text-[#6b6b8a]"}
            >
              EN
            </span>
          </button>
          <a
            href="/resume.pdf"
            download
            className="font-mono text-xs text-[#00ff94] border border-[#00ff94] px-4 py-2 rounded hover:bg-[#00ff94]/10 transition-colors"
          >
            {t.nav.resume}
          </a>
        </div>

        <div className="md:hidden flex items-center gap-3">
          {/* Mobile language toggle */}
          <button
            onClick={toggleLocale}
            className="flex items-center gap-1 font-mono text-xs border border-[#2a2a3a] rounded px-2.5 py-1.5 hover:border-[#00ff94]/40 transition-colors"
            aria-label="Toggle language"
          >
            <span
              className={locale === "vi" ? "text-[#00ff94]" : "text-[#6b6b8a]"}
            >
              VI
            </span>
            <span className="text-[#2a2a3a]">|</span>
            <span
              className={locale === "en" ? "text-[#00ff94]" : "text-[#6b6b8a]"}
            >
              EN
            </span>
          </button>
          <button
            className="text-[#6b6b8a] hover:text-[#00ff94] transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="md:hidden bg-[#111118] border-b border-[#2a2a3a] px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-mono text-sm text-[#6b6b8a] hover:text-[#00ff94] transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="/resume.pdf"
            download
            className="font-mono text-xs text-[#00ff94] border border-[#00ff94] px-4 py-2 rounded text-center hover:bg-[#00ff94]/10 transition-colors"
          >
            {t.nav.resume}
          </a>
        </div>
      )}
    </header>
  );
}
