import SiteNav from "../components/site-nav";
import Journey from "../components/journey/journey";
import ToolboxSection from "../components/toolbox-section";
import ProjectsSection from "../components/projects-section";
import WritingSection from "../components/writing-section";
import ContactSection from "../components/contact-section";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#projects">Skip to projects</a>
      <SiteNav />
      <main>
        <Journey />
        <ToolboxSection />
        <ProjectsSection />
        <WritingSection />
        <ContactSection />
      </main>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Fern Nichanun</span>
        <a href="#journey">Ride again from Bangkok</a>
      </footer>
    </>
  );
}
