import type { Metadata } from "next";
import { JetBrains_Mono, Syne } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { LanguageProvider } from "@/lib/LanguageContext";

const syne = Syne({ subsets: ["latin"], variable: "--font-syne", weight: ["400", "700", "800"] });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["400", "700"] });

export const metadata: Metadata = {
  title: "Trinh Manh Quynh — Software Engineer",
  description: "Portfolio of Trinh Manh Quynh — Software Engineer specializing in Next.js, NestJS, Spring Boot.",
  keywords: ["Next.js", "NestJS", "Spring Boot", "TypeScript", "Full-Stack", "Software Engineer"],
  authors: [{ name: "Trinh Manh Quynh" }],
  openGraph: {
    title: "Trinh Manh Quynh — Software Engineer",
    description: "Portfolio of Trinh Manh Quynh",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${syne.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-dark text-white antialiased">
        <LanguageProvider>
          <Navbar />
          <main>{children}</main>
        </LanguageProvider>
      </body>
    </html>
  );
}
