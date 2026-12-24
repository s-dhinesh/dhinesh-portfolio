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
      {
        name: "description",
        content:
          "Frontend developer with 4+ years of experience and backend knowledge. Explore Angular applications, PicsFixKit, Become A Skiller and independent projects.",
      },
      { property: "og:title", content: "Dhinesh S — Frontend Developer" },
      {
        property: "og:description",
        content: "4+ years building responsive Angular applications and browser-based tools.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://s-dhinesh-portfolio.netlify.app/" },
      // Absolute URL required: scrapers (WhatsApp, LinkedIn, Slack) do not
      // resolve relative paths, and width/height let them reserve the space
      // before the image finishes downloading.
      { property: "og:image", content: "https://s-dhinesh-portfolio.netlify.app/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Dhinesh S — Frontend Developer, Chennai. Angular, TypeScript, RxJS.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://s-dhinesh-portfolio.netlify.app/og-image.png" },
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
