import { motion } from "framer-motion";
import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import { projects } from "@/lib/portfolio-data";
import { Section } from "./primitives";

const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

export function Projects() {
  const [filter, setFilter] = useState("All");
  const list = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <Section id="projects" eyebrow="Featured Projects" title="Things I've built" subtitle="A selection of projects across AI, full-stack, and productivity.">
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
              filter === c ? "bg-gradient-brand text-brand-foreground shadow-glow" : "border border-border bg-card hover:bg-accent"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <motion.article
            key={p.title}
            layout
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="group glass relative flex flex-col overflow-hidden rounded-3xl p-6 shadow-soft transition-transform hover:-translate-y-1"
          >
            <div className="relative mb-5 aspect-video overflow-hidden rounded-2xl bg-gradient-brand">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.35),transparent_60%)]" />
              <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold tracking-tight text-brand-foreground/90">
                {p.title.split(" ").map((w) => w[0]).join("").slice(0, 3)}
              </div>
            </div>
            <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-brand">{p.category}</div>
            <h3 className="text-lg font-semibold">{p.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {p.stack.map((t) => (
                <span key={t} className="rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">{t}</span>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {p.features.map((f) => (
                <div key={f} className="rounded-lg border border-border px-2.5 py-1.5 text-xs text-muted-foreground">• {f}</div>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
              {p.github && (
                <a href={p.github} target="_blank" rel="noreferrer" aria-label="View source" className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground">
                  <Github className="h-4 w-4" /> Code
                </a>
              )}
              {p.live && (
                <a href={p.live} target="_blank" rel="noreferrer" aria-label="Live demo" className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground">
                  <ExternalLink className="h-4 w-4" /> Live
                </a>
              )}
              {p.year && <span className="ml-auto text-xs text-muted-foreground">{p.year}</span>}
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
