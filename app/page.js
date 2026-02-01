import ContactSection from "@/components/ContactSection";
import EducationSection from "@/components/EducationSection";
import Footer from "@/components/Footer";
import GradientBackground from "@/components/GradientBackground";
import HeroSection from "@/components/HeroSection";
import MatrixBackground from "@/components/MatrixBackground";
import Navbar from "@/components/Navbar";
import ProjectsSection from "@/components/ProjectSection";
import SkillsSection from "@/components/SkillsSection";

const Page = () => {
  return (
    <div className="min-h-dvh bg-zinc-950 text-zinc-100 relative overflow-hidden">
      <GradientBackground />
      <MatrixBackground />
      <Navbar />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
        <HeroSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default Page();
