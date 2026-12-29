/**
 * Central place for personal details and external links.
 *
 * Personal information is read from VITE_* environment variables
 * (see .env.example). Set real values in .env.local for local dev
 * and in Vercel project settings for production. The fallback
 * values below are placeholders so the site still builds without
 * any env configuration.
 */
const env = import.meta.env;

export const site = {
  name: env.VITE_FULL_NAME || "Aiswarya B Unnithan",
  brandName: env.VITE_BRAND_NAME || "aiswarya.dev",
  role: env.VITE_ROLE || "Full-Stack Developer",
  tagline: "Backend-focused full-stack development",
  location: env.VITE_LOCATION || "Arusha, Tanzania",

  // Contact details — set real values via env vars
  email: env.VITE_EMAIL || "your.email@example.com",

  // WhatsApp number: digits only, international format without "+"
  // (e.g. 2557XXXXXXXX for Tanzania)
  whatsappNumber: env.VITE_WHATSAPP_NUMBER || "255700000000",

  github: env.VITE_GITHUB_URL || "https://github.com/Aiswarya-B-Unnithan",
  linkedin: env.VITE_LINKEDIN_URL || "https://www.linkedin.com/in/your-profile",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const techStack = ["React", "Node.js", "Express.js", "MongoDB", "REST APIs", "Tailwind CSS"];
