import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HomeSection from "@/components/Home";
import AboutSection from "@/components/About";
import ProjectsSection from "@/components/Projects";
import SkillsSection from "@/components/Skills";
import ExperienceSection from "@/components/Experience";
import EducationSection from "@/components/Education";
import ContactSection from "@/components/Contact";

export default function Home() {
  return (
    <div>
      <Header />
      <main className="flex flex-col items-center">
        <HomeSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
