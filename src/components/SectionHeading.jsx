import Reveal from "./Reveal";

/**
 * Consistent section header: small eyebrow label + display heading
 * + optional supporting paragraph.
 */
export default function SectionHeading({ eyebrow, title, description, dark = false, align = "left" }) {
  const alignCls = align === "center" ? "mx-auto text-center items-center" : "text-left items-start";
  return (
    <Reveal className={`flex max-w-2xl flex-col gap-4 ${alignCls}`}>
      <span
        className={`font-mono text-xs font-medium tracking-[0.22em] uppercase ${
          dark ? "text-accent-400" : "text-accent-600"
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl ${
          dark ? "text-white" : "text-ink-900"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`text-base leading-relaxed ${dark ? "text-ink-300" : "text-ink-600"}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
