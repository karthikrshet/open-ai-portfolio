import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/600.css";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";
import RecruiterChatWidget from "@/components/RecruiterChatWidget";
import { profile } from "@/data/profile";
import { faqs } from "@/data/faq";

export const metadata: Metadata = {
  metadataBase: new URL("https://karthikrajeshshet.vercel.app"),
  title: {
    default: `${profile.name} — AI Engineer, Founder & Product Builder`,
    template: `%s — ${profile.name}`,
  },
  description: profile.summary,
  keywords: [
    "Karthik Rajesh Shet",
    "AI Engineer",
    "Software Engineer",
    "Full Stack Developer",
    "AI Builder",
    "Founder",
    "CodeMyFYP",
    "System Design",
    "Multi-Agent Systems",
  ],
  authors: [{ name: profile.name, url: profile.links.website }],
  openGraph: {
    title: `${profile.name} — AI Engineer, Founder & Product Builder`,
    description: profile.subheadline,
    url: profile.links.website,
    siteName: profile.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — AI Engineer, Founder & Product Builder`,
    description: profile.subheadline,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const personSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.titles,
    url: profile.links.website,
    sameAs: [profile.links.github, profile.links.linkedin, profile.links.codemyfyp],
    description: profile.summary,
  });

  const faqSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  });

  return (
    <html lang="en">
      <body>
        {/* Disable scroll restoration — safe, does NOT touch html element style */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if('scrollRestoration'in history){history.scrollRestoration='manual';}window.scrollTo(0,0);`,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personSchema }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchema }} />
        <Navbar />
        <CommandPalette />
        <main className="min-h-screen pt-16">{children}</main>
        <Footer />
        <RecruiterChatWidget />
      </body>
    </html>
  );
}