import { createFileRoute } from "@tanstack/react-router";

import { AllProjects } from "@/components/portfolio/AllProjects";
import { Hero } from "@/components/portfolio/Hero";
import { Navbar } from "@/components/portfolio/Navbar";
import {
  About,
  Contact,
  Education,
  FeaturedProjects,
  Footer,
  ResumeSection,
  Skills,
} from "@/components/portfolio/Sections";

const title = "Mahir Ahamed Rohan — Aspiring Full-Stack Developer";
const description =
  "Mahir Ahamed Rohan builds modern web applications and Flutter mobile experiences. See projects, skills, resume and contact details.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <FeaturedProjects />
        <AllProjects />
        <ResumeSection />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
