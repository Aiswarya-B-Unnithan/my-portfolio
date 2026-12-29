import { Layers, ServerCog, Database, Rocket, Check } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

const services = [
  {
    icon: Layers,
    title: "Full-Stack Web Application Development",
    description:
      "End-to-end delivery of web applications your customers and team can rely on — from the interface they see to the systems behind it.",
    points: [
      "End-to-end web application development",
      "React frontend development",
      "Backend integration",
      "Authentication and authorization",
      "Responsive interfaces",
    ],
  },
  {
    icon: ServerCog,
    title: "Backend & API Development",
    description:
      "The engine room of your product: secure, well-structured server-side systems and APIs that power your business logic.",
    points: [
      "Node.js and Express.js development",
      "REST API architecture",
      "Authentication systems",
      "Third-party API integrations",
      "Server-side business logic",
    ],
  },
  {
    icon: Database,
    title: "Database Development & Management",
    description:
      "Data modelled around how your business actually works — structured, maintainable, and ready to grow with you.",
    points: [
      "MongoDB database design",
      "Mongoose integration",
      "Data modelling",
      "CRUD operations",
      "Database management",
    ],
  },
  {
    icon: Rocket,
    title: "Deployment & Technical Implementation",
    description:
      "Software only matters when it's live. I take projects from local machine to a working production environment.",
    points: [
      "Application deployment",
      "Frontend and backend hosting",
      "Environment configuration",
      "Production setup",
      "Domain and server configuration",
      "Deployment troubleshooting",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-cream-50 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Services"
          title="What I can build for your business"
          description="Whether you need a complete product built from scratch or a reliable backend behind an existing interface, I focus on solutions that work in the real world — not just in demos."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 80}>
              <article className="group flex h-full flex-col rounded-2xl border border-cream-200 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/30 hover:shadow-card-lg">
                <div className="flex size-12 items-center justify-center rounded-xl bg-ink-900 text-accent-400 transition-colors group-hover:bg-accent-500 group-hover:text-white">
                  <service.icon className="size-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-ink-900">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">{service.description}</p>
                <ul className="mt-5 space-y-2.5 border-t border-cream-200 pt-5">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-ink-800">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-accent-500"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
