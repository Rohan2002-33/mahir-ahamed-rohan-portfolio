import { ArrowRight, Download } from "lucide-react";

import portrait from "@/assets/mahir-portrait.jpg.asset.json";
import { site } from "@/lib/site-config";

import { GithubIcon, LinkedinIcon } from "./icons";

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-10 pb-20 sm:px-8 sm:pt-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16 lg:pt-24 lg:pb-28">
        <div className="min-w-0">
          <p
            className="animate-fade-up text-sm font-medium tracking-[0.18em] text-primary uppercase"
            style={delay(0)}
          >
            Hello, I'm
          </p>
          <h1
            id="hero-title"
            className="animate-fade-up mt-4 text-4xl leading-[1.05] font-bold text-balance sm:text-5xl lg:text-6xl"
            style={delay(80)}
          >
            {site.name}
          </h1>
          <p
            className="animate-fade-up font-display mt-4 text-xl font-semibold sm:text-2xl lg:text-3xl"
            style={delay(160)}
          >
            <span className="text-gradient-brand">{site.headline}</span>
          </p>
          <p
            className="animate-fade-up mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={delay(240)}
          >
            {site.tagline}
          </p>

          <ul
            aria-label="Core technologies"
            className="animate-fade-up mt-7 flex flex-wrap gap-2"
            style={delay(320)}
          >
            {site.heroBadges.map((badge) => (
              <li
                key={badge}
                className="rounded-full border bg-card px-3.5 py-1.5 text-sm font-medium text-foreground"
              >
                {badge}
              </li>
            ))}
          </ul>

          <div className="animate-fade-up mt-9 flex flex-wrap items-center gap-3" style={delay(400)}>
            <a
              href="#featured"
              className="group bg-gradient-brand shadow-glow inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-hidden"
            >
              View Projects
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={site.resume.path}
              download={site.resume.fileName}
              className="inline-flex h-12 items-center gap-2 rounded-full border bg-card px-6 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:border-primary/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
            >
              <Download className="size-4" />
              Download Resume
            </a>
            <div className="flex items-center gap-2 sm:ml-2">
              <a
                href={site.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="inline-flex size-12 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
              >
                <GithubIcon className="size-5" />
              </a>
              <a
                href={site.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="inline-flex size-12 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
              >
                <LinkedinIcon className="size-5" />
              </a>
            </div>
          </div>
        </div>

        <div
          className="animate-fade-up relative order-first mx-auto w-full max-w-[15rem] sm:max-w-[18rem] lg:order-last lg:mr-0 lg:max-w-[24rem]"
          style={delay(200)}
        >
          <div
            aria-hidden="true"
            className="bg-gradient-brand absolute inset-6 -z-10 rounded-full opacity-25 blur-3xl"
          />
          <div className="bg-gradient-brand shadow-glow rounded-[1.75rem] p-[2px] lg:rounded-[2.25rem]">
            <div className="overflow-hidden rounded-[calc(1.75rem-2px)] bg-card lg:rounded-[calc(2.25rem-2px)]">
              <img
                src={portrait.url}
                alt={`Portrait of ${site.name}`}
                width={1086}
                height={1448}
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-[50%_12%]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
