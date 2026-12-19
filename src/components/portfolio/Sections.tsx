import { Download, ExternalLink, FileText, GraduationCap, Mail, MapPin } from "lucide-react";

import { activities, education, featuredProjects, site, skillGroups } from "@/lib/site-config";

import { GithubIcon, LinkedinIcon } from "./icons";
import { Section } from "./Section";

const chip = "rounded-full border bg-background px-3 py-1 text-xs font-medium text-muted-foreground";
const card =
  "rounded-2xl border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/50";

export function About() {
  return (
    <Section id="about" eyebrow="About" title="An early-career developer who learns by building">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {site.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="rounded-2xl border bg-card p-6">
          <h3 className="text-lg font-semibold">Professional interests</h3>
          <ul className="mt-4 space-y-3">
            {site.interests.map((interest) => (
              <li key={interest} className="flex items-center gap-3 text-sm text-foreground">
                <span aria-hidden="true" className="bg-gradient-brand size-1.5 rounded-full" />
                {interest}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Technologies I work with"
      description="Grouped by area, based on my coursework and project work."
      tinted
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.title} className={card}>
            <h3 className="text-lg font-semibold">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className={chip}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function FeaturedProjects() {
  return (
    <Section
      id="featured"
      eyebrow="Featured"
      title="Featured projects"
      description="A few projects I've built, described as they appear in my resume."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {featuredProjects.map((project) => (
          <article key={project.title} className={`${card} flex flex-col`}>
            <h3 className="text-xl font-semibold">{project.title}</h3>
            <ul aria-label="Technology stack" className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li key={tech} className={chip}>
                  {tech}
                </li>
              ))}
            </ul>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground">
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {project.note ? (
              <p className="mt-4 text-sm text-foreground">
                <span className="font-medium text-primary">Status: </span>
                {project.note}
              </p>
            ) : null}
            <div className="mt-auto pt-6">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
              >
                <GithubIcon className="size-4" />
                View repository
                <span className="sr-only">
                  {" "}
                  for {project.title} (opens in a new tab)
                </span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function ResumeSection() {
  const { resume } = site;
  return (
    <Section
      id="resume"
      eyebrow="Resume"
      title="My Resume"
      description="Explore my academic background, technical skills, projects, and professional development."
    >
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <a
          href={resume.path}
          target="_blank"
          rel="noreferrer"
          aria-label="View resume PDF (opens in a new tab)"
          className="group mx-auto block w-full max-w-sm rounded-2xl border bg-card p-7 transition duration-300 hover:-translate-y-1 hover:border-primary/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
        >
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <FileText className="size-4 text-primary" /> PDF · 1 page
            </span>
            <ExternalLink className="size-4 transition-colors group-hover:text-primary" />
          </div>
          <p className="font-display mt-6 text-xl font-semibold tracking-tight">{site.name}</p>
          <p className="mt-1 text-sm font-medium text-primary">{resume.designation}</p>
          <div className="bg-gradient-brand mt-5 h-px w-full opacity-60" />
          <ul className="mt-5 space-y-4">
            {resume.sections.map((section) => (
              <li key={section}>
                <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-foreground uppercase">
                  {section}
                </p>
                <div aria-hidden="true" className="mt-2 space-y-1.5">
                  <div className="h-1.5 w-full rounded-full bg-muted" />
                  <div className="h-1.5 w-4/5 rounded-full bg-muted" />
                </div>
              </li>
            ))}
          </ul>
        </a>

        <div>
          <h3 className="text-2xl font-semibold">{site.name}</h3>
          <p className="mt-1 text-base font-medium text-primary">{resume.designation}</p>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
            The file below is my original resume, unchanged. Open it in a new tab or save a copy.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={resume.path}
              download={resume.fileName}
              className="bg-gradient-brand shadow-glow inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-hidden"
            >
              <Download className="size-4" />
              Download Resume
            </a>
            <a
              href={resume.path}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border bg-card px-6 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:border-primary/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
            >
              <ExternalLink className="size-4" />
              View Resume
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Education & activities" tinted>
      <div className="grid gap-10 lg:grid-cols-2">
        <ol className="space-y-5">
          {education.map((item) => (
            <li key={item.school} className="flex gap-4 rounded-2xl border bg-card p-6">
              <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                <GraduationCap className="size-5" />
              </span>
              <div className="min-w-0">
                <h3 className="text-lg leading-snug font-semibold">{item.school}</h3>
                <p className="mt-1 text-sm text-foreground">{item.degree}</p>
                <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="rounded-2xl border bg-card p-6">
          <h3 className="text-lg font-semibold">Certifications & activities</h3>
          <ul className="mt-5 space-y-4">
            {activities.map((activity) => (
              <li key={activity} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                <span
                  aria-hidden="true"
                  className="bg-gradient-brand mt-2 size-1.5 shrink-0 rounded-full"
                />
                {activity}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

export function Contact() {
  const links = [
    { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: Mail, external: false },
    {
      label: "GitHub",
      value: `@${site.githubUsername}`,
      href: site.githubUrl,
      icon: GithubIcon,
      external: true,
    },
    {
      label: "LinkedIn",
      value: "Mahir Ahamed Rohan",
      href: site.linkedinUrl,
      icon: LinkedinIcon,
      external: true,
    },
  ];
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's get in touch"
      description="I'm looking for a junior developer opportunity where I can contribute and keep growing. The quickest way to reach me is by email."
    >
      <ul className="grid gap-5 md:grid-cols-3">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
              className={`${card} flex items-center gap-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden`}
            >
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                <link.icon className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-muted-foreground">{link.label}</span>
                <span className="block truncate font-medium text-foreground">{link.value}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-8 inline-flex items-center gap-2 text-sm text-muted-foreground">
        <MapPin className="size-4 text-primary" /> {site.location}
      </p>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="border-t py-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 text-sm text-muted-foreground sm:px-8">
        <p>© {site.name}</p>
        <a href="#top" className="transition-colors hover:text-foreground">
          Back to top
        </a>
      </div>
    </footer>
  );
}
