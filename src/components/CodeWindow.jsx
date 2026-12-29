import { Database, Server, GitBranch, CheckCircle2 } from "lucide-react";

const codeLines = [
  [
    { t: "// server.js — production API", c: "text-ink-400 italic" },
  ],
  [
    { t: "import", c: "text-accent-400" },
    { t: " express ", c: "text-ink-200" },
    { t: "from", c: "text-accent-400" },
    { t: ' "express"', c: "text-emerald-300" },
    { t: ";", c: "text-ink-300" },
  ],
  [
    { t: "import", c: "text-accent-400" },
    { t: " mongoose ", c: "text-ink-200" },
    { t: "from", c: "text-accent-400" },
    { t: ' "mongoose"', c: "text-emerald-300" },
    { t: ";", c: "text-ink-300" },
  ],
  [{ t: "" }],
  [
    { t: "const", c: "text-accent-400" },
    { t: " app ", c: "text-ink-200" },
    { t: "=", c: "text-ink-300" },
    { t: " express", c: "text-sky-300" },
    { t: "();", c: "text-ink-300" },
  ],
  [{ t: "" }],
  [
    { t: "app.", c: "text-ink-200" },
    { t: "get", c: "text-sky-300" },
    { t: "(", c: "text-ink-300" },
    { t: '"/api/tours"', c: "text-emerald-300" },
    { t: ", ", c: "text-ink-300" },
    { t: "async", c: "text-accent-400" },
    { t: " (req, res) ", c: "text-ink-200" },
    { t: "=>", c: "text-accent-400" },
    { t: " {", c: "text-ink-300" },
  ],
  [
    { t: "  const", c: "text-accent-400" },
    { t: " tours ", c: "text-ink-200" },
    { t: "=", c: "text-ink-300" },
    { t: " await", c: "text-accent-400" },
    { t: " Tour.", c: "text-ink-200" },
    { t: "find", c: "text-sky-300" },
    { t: "();", c: "text-ink-300" },
  ],
  [
    { t: "  res.", c: "text-ink-200" },
    { t: "json", c: "text-sky-300" },
    { t: "({ data: tours });", c: "text-ink-200" },
  ],
  [{ t: "});", c: "text-ink-300" }],
];

const badges = [
  { icon: Server, label: "Express REST API", className: "-left-3 top-16 sm:-left-8" },
  { icon: Database, label: "MongoDB connected", className: "-right-3 top-36 sm:-right-8" },
  { icon: GitBranch, label: "CI / Git workflow", className: "-left-3 bottom-16 sm:-left-8" },
];

/**
 * Custom development-themed visual for the hero: a stylised code
 * editor window with floating capability badges and a deploy status
 * strip — no stock imagery.
 */
export default function CodeWindow() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="rounded-2xl border border-white/10 bg-ink-850 shadow-card-lg">
        {/* Window chrome */}
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 rounded-md bg-white/5 px-2.5 py-1 font-mono text-[11px] text-ink-300">
            server.js
          </span>
        </div>

        {/* Code body */}
        <div className="overflow-x-auto p-5 font-mono text-[12.5px] leading-6">
          {codeLines.map((line, i) => (
            <div key={i} className="flex">
              <span className="w-7 shrink-0 text-right text-ink-600 select-none">{i + 1}</span>
              <span className="pl-4 whitespace-pre">
                {line.map((seg, j) => (
                  <span key={j} className={seg.c ?? "text-ink-200"}>
                    {seg.t}
                  </span>
                ))}
              </span>
            </div>
          ))}
        </div>

        {/* Deploy status strip */}
        <div className="flex items-center gap-2 rounded-b-2xl border-t border-white/10 bg-ink-900/80 px-4 py-3">
          <CheckCircle2 className="size-4 text-emerald-400" aria-hidden="true" />
          <span className="font-mono text-[11px] text-ink-300">
            build&nbsp;✓&nbsp;&nbsp;tests&nbsp;✓&nbsp;&nbsp;deployed to production&nbsp;✓
          </span>
        </div>
      </div>

      {/* Floating badges */}
      {badges.map(({ icon: Icon, label, className }) => (
        <div
          key={label}
          className={`absolute hidden items-center gap-2 rounded-lg border border-white/10 bg-ink-800/90 px-3 py-2 shadow-card backdrop-blur-sm sm:flex ${className}`}
        >
          <Icon className="size-4 text-accent-400" aria-hidden="true" />
          <span className="text-xs font-medium text-ink-200">{label}</span>
        </div>
      ))}
    </div>
  );
}
