import StructuredData from "../components/StructuredData";
import { pageMetadata, profile, siteUrl } from "../lib/site";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import SkillsTable from "../components/SkillsTable";
import ProjectsRail from "../components/ProjectsRail";
import Timeline from "../components/Timeline";
import Achievements from "../components/Achievements";
import Contact from "../components/Contact";
import SmoothScroll from "../components/SmoothScroll";
import { achievements } from "../data/achievements";

const title = "Satyam Kumar — Software Engineer | Backend & AI";
export const metadata = pageMetadata("/", title, profile.description);

export default function Home() {
  return (
    <>
      <StructuredData data={{
        "@type": "ProfilePage", name: title, url: `${siteUrl}/`, mainEntity: profile,
      }} />
      <SmoothScroll />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <ProjectsRail />
        <About />
        <Timeline />
        <SkillsTable />
        <Achievements metrics={achievements} />
        <Contact />
      </main>
    </>
  );
}
