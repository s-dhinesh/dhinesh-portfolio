import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { Resume } from "@/components/portfolio/Resume";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { Backdrop } from "@/components/portfolio/Backdrop";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dhinesh S — Frontend Developer | Portfolio" },
      { name: "description", content: "Frontend developer with 4+ years of experience and backend knowledge. Explore Angular applications, PicsFixKit, Become A Skiller and independent projects." },
      { property: "og:title", content: "Dhinesh S — Frontend Developer" },
      { property: "og:description", content: "4+ years building responsive Angular applications and browser-based tools." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://s-dhinesh-portfolio.netlify.app/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://s-dhinesh-portfolio.netlify.app/" }],
  }),
  component: Portfolio,
});

function Portfolio() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <Backdrop />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
