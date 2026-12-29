import { Workflow, Server, Target, CloudUpload } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

const reasons = [
  {
    icon: Workflow,
    title: "End-to-end development capability",
    description:
      "One developer who can take your project from database schema to deployed application — no hand-offs lost between specialists.",
  },
  {
    icon: Server,
    title: "Strong backend engineering focus",
    description:
      "APIs, business logic, and data layers built properly — the parts of your application that determine whether it stays reliable under real use.",
  },
  {
    icon: Target,
    title: "Solutions tailored to business requirements",
    description:
      "I start from your actual problem — bookings, enquiries, operations, customers — and build the technology around it, not the other way round.",
  },
  {
    icon: CloudUpload,
    title: "Practical deployment and production implementation",
    description:
      "Your project doesn't end at 'it works on my machine'. I handle hosting, environments, and configuration so it's live and usable.",
  },
];

export default function WhyMe() {
  return (
    <section id="why-me" className="bg-cream-50 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why work with me"
          title="A practical partner for your next build"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, i) => (
            <Reveal key={reason.title} delay={i * 80}>
              <div className="flex h-full flex-col rounded-2xl border border-cream-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-lg">
                <span className="font-mono text-xs font-medium text-accent-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <reason.icon className="mt-4 size-7 text-ink-900" aria-hidden="true" />
                <h3 className="mt-4 font-display text-base font-semibold tracking-tight text-ink-900">
                  {reason.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">{reason.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
