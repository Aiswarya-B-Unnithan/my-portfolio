import { Compass, CalendarDays, Map, MessageSquare, Clock3 } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

const projects = [
  {
    name: "Savanna Trails Tanzania",
    category: "Safari & Tourism Website",
    status: "Demo Project — In Progress",
    description:
      "A conceptual safari and tourism website demonstrating a modern digital platform for showcasing tour packages, destinations, itineraries, and customer enquiries.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
  },
];

/** Stylised browser mock used as the demo project's placeholder visual. */
function ProjectVisual() {
  return (
    <div
      className="relative overflow-hidden rounded-xl border border-white/10 bg-ink-850"
      aria-hidden="true"
    >
      {/* mock browser chrome */}
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="ml-2 flex-1 rounded-md bg-white/5 px-3 py-1 font-mono text-[10px] text-ink-400">
          savannatrails.example
        </span>
      </div>

      {/* mock page layout */}
      <div className="grid gap-3 p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Compass className="size-4 text-accent-400" />
            <span className="h-2 w-24 rounded-full bg-white/20" />
          </div>
          <div className="flex gap-1.5">
            <span className="h-2 w-10 rounded-full bg-white/10" />
            <span className="h-2 w-10 rounded-full bg-white/10" />
            <span className="h-2 w-14 rounded-full bg-accent-500/70" />
          </div>
        </div>
        <div className="mt-1 rounded-lg bg-gradient-to-br from-ink-700 to-ink-800 p-4">
          <span className="block h-2.5 w-3/5 rounded-full bg-white/25" />
          <span className="mt-2 block h-2 w-2/5 rounded-full bg-white/15" />
          <span className="mt-4 block h-6 w-20 rounded-md bg-accent-500/80" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[CalendarDays, Map, MessageSquare].map((Icon, i) => (
            <div
              key={i}
              className="flex flex-col gap-2 rounded-lg border border-white/10 bg-white/5 p-3"
            >
              <Icon className="size-4 text-accent-400/80" />
              <span className="h-2 w-full rounded-full bg-white/15" />
              <span className="h-2 w-2/3 rounded-full bg-white/10" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="border-y border-cream-200 bg-cream-100 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          description="I'm at the start of my freelance journey and currently building out my project portfolio. Below is a demo project in active development — more completed client work will be showcased here soon."
        />

        <div className="mt-14 space-y-6">
          {projects.map((project, i) => (
            <Reveal key={project.name} delay={i * 80}>
              <article className="grid overflow-hidden rounded-2xl border border-ink-800 bg-ink-900 shadow-card-lg lg:grid-cols-[0.9fr_1.1fr]">
                <div className="p-6 sm:p-8">
                  <ProjectVisual />
                </div>

                <div className="flex flex-col justify-center border-t border-white/10 p-6 sm:p-8 lg:border-t-0 lg:border-l">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-500/40 bg-accent-500/10 px-3 py-1 text-[11px] font-semibold text-accent-400">
                      <Clock3 className="size-3.5" aria-hidden="true" />
                      {project.status}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-ink-300">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-white">
                    {project.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-300">{project.description}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-ink-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <p className="mt-6 border-t border-white/10 pt-4 font-mono text-[11px] tracking-wide text-ink-400">
                    Conceptual demo — built to showcase a real-world tourism platform. Live preview
                    coming soon.
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
