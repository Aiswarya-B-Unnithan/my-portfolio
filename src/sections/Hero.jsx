import { ArrowRight, MapPin } from "lucide-react";
import CodeWindow from "../components/CodeWindow";
import Reveal from "../components/Reveal";
import { site, techStack } from "../config/site";

export default function Hero() {
  return (
    <section
      id="home"
      className="bg-grid-dark relative overflow-hidden bg-ink-950 pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      {/* soft accent glow */}
      <div
        className="pointer-events-none absolute -top-40 right-0 size-[480px] rounded-full bg-accent-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-ink-200">
                <span className="size-1.5 rounded-full bg-accent-400" aria-hidden="true" />
                {site.role}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-300">
                <MapPin className="size-3.5 text-accent-400" aria-hidden="true" />
                {site.location}
              </span>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              Building complete web applications,{" "}
              <span className="text-accent-400">from backend architecture</span> to production
              deployment.
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-300 sm:text-lg">
              I&rsquo;m a Full-Stack Developer helping businesses and startups build reliable web
              applications, powerful backend systems, and practical digital solutions. From API
              development and database architecture to frontend integration and production
              deployment, I turn ideas into working software.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg bg-accent-500 px-6 py-3.5 text-sm font-semibold text-white shadow-card transition-all hover:bg-accent-400 hover:shadow-card-lg"
              >
                Let&rsquo;s Discuss Your Project
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3.5 text-sm font-semibold text-ink-200 transition-colors hover:border-white/30 hover:bg-white/5 hover:text-white"
              >
                Explore My Work
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-10 flex flex-wrap items-center gap-x-2 gap-y-2">
              <span className="mr-2 font-mono text-[11px] tracking-[0.18em] text-ink-400 uppercase">
                Stack
              </span>
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-ink-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="lg:justify-self-end lg:pl-6">
          <CodeWindow />
        </Reveal>
      </div>
    </section>
  );
}
