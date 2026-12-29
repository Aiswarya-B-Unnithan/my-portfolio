import { useState } from "react";
import { Mail, MapPin, MessageCircle, Send, CheckCircle2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { site } from "../config/site";

const projectTypes = [
  "Business website",
  "Custom web application",
  "Backend / API development",
  "Database design",
  "Deployment & technical support",
  "Something else",
];

const initialForm = {
  name: "",
  email: "",
  business: "",
  projectType: "",
  description: "",
};

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Please enter your name.";
  if (!form.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!form.projectType) errors.projectType = "Please select a project type.";
  if (!form.description.trim()) {
    errors.description = "Please describe your project.";
  } else if (form.description.trim().length < 20) {
    errors.description = "Please add a little more detail (at least 20 characters).";
  }
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((errs) => ({ ...errs, [field]: undefined }));
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const lines = [
      "Hi! I'd like to discuss a project.",
      "",
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
    ];
    if (form.business.trim()) lines.push(`Business: ${form.business.trim()}`);
    lines.push(`Project type: ${form.projectType}`, "", "Project description:", form.description.trim());

    const url = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const inputCls = (field) =>
    `w-full rounded-lg border bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 transition-colors focus:outline-none focus:ring-2 ${
      errors[field]
        ? "border-red-400 focus:border-red-400 focus:ring-red-200"
        : "border-cream-300 focus:border-accent-500 focus:ring-accent-500/20"
    }`;

  return (
    <section id="contact" className="border-t border-cream-200 bg-cream-100 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Left: pitch + direct details */}
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Have a project in mind?"
              description="Let's discuss how a professional website, backend system, or custom web application could help your business."
            />

            <Reveal delay={140}>
              <ul className="mt-8 space-y-4">
                <li className="flex items-center gap-3.5">
                  <span className="grid size-10 place-items-center rounded-lg border border-cream-200 bg-white text-accent-600 shadow-card">
                    <Mail className="size-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium tracking-wide text-ink-400 uppercase">Email</p>
                    <a
                      href={`mailto:${site.email}`}
                      className="text-sm font-medium text-ink-900 hover:text-accent-600"
                    >
                      {site.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-3.5">
                  <span className="grid size-10 place-items-center rounded-lg border border-cream-200 bg-white text-accent-600 shadow-card">
                    <MapPin className="size-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium tracking-wide text-ink-400 uppercase">
                      Location
                    </p>
                    <p className="text-sm font-medium text-ink-900">{site.location}</p>
                  </div>
                </li>
              </ul>

              <div className="mt-8 flex items-center gap-3">
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="grid size-10 place-items-center rounded-lg border border-cream-200 bg-white text-ink-700 shadow-card transition-colors hover:border-accent-500/40 hover:text-accent-600"
                >
                  <GithubIcon className="size-4.5" />
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="grid size-10 place-items-center rounded-lg border border-cream-200 bg-white text-ink-700 shadow-card transition-colors hover:border-accent-500/40 hover:text-accent-600"
                >
                  <LinkedinIcon className="size-4.5" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right: enquiry form */}
          <Reveal delay={180}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-cream-200 bg-white p-6 shadow-card sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink-900">
                    Name <span className="text-accent-600">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Your name"
                    className={inputCls("name")}
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink-900">
                    Email <span className="text-accent-600">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="you@company.com"
                    className={inputCls("email")}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
                </div>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="business" className="mb-1.5 block text-sm font-medium text-ink-900">
                    Business name <span className="font-normal text-ink-400">(optional)</span>
                  </label>
                  <input
                    id="business"
                    type="text"
                    value={form.business}
                    onChange={update("business")}
                    placeholder="Your company or startup"
                    className={inputCls("business")}
                  />
                </div>

                <div>
                  <label
                    htmlFor="projectType"
                    className="mb-1.5 block text-sm font-medium text-ink-900"
                  >
                    Project type <span className="text-accent-600">*</span>
                  </label>
                  <select
                    id="projectType"
                    value={form.projectType}
                    onChange={update("projectType")}
                    className={`${inputCls("projectType")} ${form.projectType ? "" : "text-ink-400"}`}
                    aria-invalid={Boolean(errors.projectType)}
                  >
                    <option value="" disabled>
                      Select a project type
                    </option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type} className="text-ink-900">
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.projectType && (
                    <p className="mt-1.5 text-xs text-red-600">{errors.projectType}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="description"
                  className="mb-1.5 block text-sm font-medium text-ink-900"
                >
                  Project description <span className="text-accent-600">*</span>
                </label>
                <textarea
                  id="description"
                  rows={5}
                  value={form.description}
                  onChange={update("description")}
                  placeholder="Tell me about your project — what does your business need, and what should the software do?"
                  className={`${inputCls("description")} resize-y`}
                  aria-invalid={Boolean(errors.description)}
                />
                {errors.description && (
                  <p className="mt-1.5 text-xs text-red-600">{errors.description}</p>
                )}
              </div>

              <button
                type="submit"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent-500 px-6 py-3.5 text-sm font-semibold text-white shadow-card transition-colors hover:bg-accent-400"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Send Enquiry via WhatsApp
              </button>

              {sent && (
                <div
                  className="mt-4 flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3"
                  role="status"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <p className="text-sm text-emerald-800">
                    Your enquiry is ready — WhatsApp should have opened with your message prefilled.
                    If it didn&rsquo;t,{" "}
                    <button
                      type="submit"
                      className="font-semibold underline underline-offset-2 hover:text-emerald-900"
                    >
                      try again
                    </button>{" "}
                    or email me directly.
                  </p>
                </div>
              )}

              <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-ink-400">
                <Send className="size-3" aria-hidden="true" />
                Submitting opens WhatsApp with your details prefilled — nothing is stored on this
                site.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
