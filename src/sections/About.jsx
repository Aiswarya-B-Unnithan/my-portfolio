import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

const techGroups = [
  {
    title: "Frontend",
    items: ["React.js", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "REST API Development", "Authentication", "API Integration"],
  },
  {
    title: "Database",
    items: ["MongoDB", "Mongoose", "Database Modelling"],
  },
  {
    title: "Deployment & Tools",
    items: ["Git", "GitHub", "Vercel", "Render", "Environment Configuration", "Production Deployment"],
  },
];

export default function About() {
  return (
    <section id="about" className="bg-ink-950 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="About"
              title="Beyond frontend. Building the complete product."
              dark
            />
            <Reveal delay={120}>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-300">
                <p>
                  I&rsquo;m a Full-Stack Developer with a strong backend development focus. I build
                  complete web applications, develop REST APIs, design database structures,
                  integrate frontend and backend systems, and handle application deployment.
                </p>
                <p>
                  I work primarily with the MERN stack, including React, Node.js, Express.js, and
                  MongoDB.
                </p>
                <p>
                  My approach is to understand the actual problem, design a practical technical
                  solution, build reliable functionality, and deliver software that works in a
                  production environment.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={160}>
            <div className="grid gap-4 sm:grid-cols-2">
              {techGroups.map((group) => (
                <div
                  key={group.title}
                  className="rounded-xl border border-white/10 bg-ink-850 p-5"
                >
                  <h3 className="font-mono text-[11px] font-medium tracking-[0.2em] text-accent-400 uppercase">
                    {group.title}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-ink-200"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
