import Hero from "@/components/Hero";
import About from "@/components/About";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import ProjectsSection from "@/components/ProjectsSection";
import Terminal from "@/components/Terminal";
import ContactSection from "@/components/ContactSection";
import WhyHireSection from "@/components/WhyHireSection";
import ForceTopOnLoad from "@/components/ForceTopOnLoad";
import CertificationsSection from "@/components/CertificationsSection";
import FAQSection from "@/components/FAQSection";
import ScrollFrameBackground from "@/components/ScrollFrameBackground";
import LeetCodeSection from "@/components/LeetCodeSection";

export default function HomePage() {
  return (
    <>
      <ForceTopOnLoad />

      {/* Fixed scroll-driven frame animation — behind everything */}
      <ScrollFrameBackground />

      {/* All sections rendered above the fixed background */}
      <div style={{ position: "relative", zIndex: 2 }}>
        <Hero />
        <WhyHireSection />
        <About />
        <ExperienceTimeline />
        <ProjectsSection />
        <CertificationsSection />
        <LeetCodeSection />
        <FAQSection />
        <Terminal />
        <ContactSection />
      </div>
    </>
  );
}
