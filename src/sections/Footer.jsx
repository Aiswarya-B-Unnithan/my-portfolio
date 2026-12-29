import { Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import { navLinks, site } from "../config/site";

const year = new Date().getFullYear();

const serviceLinks = [
  "Full-Stack Web Applications",
  "Backend & API Development",
  "Database Development",
  "Deployment & Implementation",
];

export default function Footer() {
  return (
    <footer className="bg-ink-950 pt-16 pb-8">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#home" className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-lg bg-accent-500 font-display text-sm font-bold text-white">
                A
              </span>
              <span className="font-mono text-sm font-medium tracking-tight text-white">
                {site.brandName}
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-300">
              Full-stack developer building complete web applications — backend systems, APIs,
              databases, and production deployment — for businesses in Tanzania and beyond.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="grid size-9 place-items-center rounded-lg border border-white/10 text-ink-300 transition-colors hover:border-accent-500/50 hover:text-accent-400"
              >
                <GithubIcon className="size-4" />
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="grid size-9 place-items-center rounded-lg border border-white/10 text-ink-300 transition-colors hover:border-accent-500/50 hover:text-accent-400"
              >
                <LinkedinIcon className="size-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer">
            <h3 className="font-mono text-[11px] font-medium tracking-[0.2em] text-ink-400 uppercase">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ink-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div>
            <h3 className="font-mono text-[11px] font-medium tracking-[0.2em] text-ink-400 uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-ink-300 transition-colors hover:text-white"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-mono text-[11px] font-medium tracking-[0.2em] text-ink-400 uppercase">
              Contact
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2.5 text-sm text-ink-300 transition-colors hover:text-white"
                >
                  <Mail className="size-4 shrink-0 text-accent-400" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-ink-300">
                <MapPin className="size-4 shrink-0 text-accent-400" aria-hidden="true" />
                {site.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-8 sm:flex-row">
          <p className="text-xs text-ink-400">
            &copy; {year} {site.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-ink-400">
            Built with React, Tailwind CSS &amp; deployed on Vercel
          </p>
        </div>
      </div>
    </footer>
  );
}
