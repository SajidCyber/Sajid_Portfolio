import { createFileRoute } from "@tanstack/react-router";
import { ThemeProvider } from "@/lib/theme";
import { ParticleBackground } from "@/components/portfolio/ParticleBackground";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Education } from "@/components/portfolio/Education";
import { Skills } from "@/components/portfolio/Skills";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { Achievements } from "@/components/portfolio/Achievements";
import { CodingProfiles } from "@/components/portfolio/CodingProfiles";
import { Learning } from "@/components/portfolio/Learning";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sajid Mansuri — Software Engineer, AI & Full Stack Developer" },
      { name: "description", content: "Portfolio of Sajid Mansuri — Software Engineering student building AI, ML, and full-stack products. Projects, skills, achievements, and contact." },
      { property: "og:title", content: "Sajid Mansuri — Software Engineer & AI Developer" },
      { property: "og:description", content: "Portfolio showcasing projects in AI, ML, Agentic AI and full-stack development." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Sajid Mansuri",
        jobTitle: "Software Engineer",
        description: "Software Engineering student specializing in AI, ML, and Full Stack Development.",
        knowsAbout: ["Artificial Intelligence", "Machine Learning", "Agentic AI", "Full Stack Development", "Data Science"],
      }),
    }],
  }),
  component: Index,
});

function Index() {
  return (
    <ThemeProvider>
      <ParticleBackground />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <CodingProfiles />
        <Learning />
        <Contact />
      </main>
      <Footer />
    </ThemeProvider>
  );
}
