import { motion } from "framer-motion";
import { Code2, Github, ExternalLink } from "lucide-react";
import { profile } from "@/lib/portfolio-data";
import { Section, AnimatedCounter } from "./primitives";

export function CodingProfiles() {
  return (
    <Section id="coding" eyebrow="Coding Profiles" title="Where I solve & ship">
      <div className="grid gap-6 md:grid-cols-2">
        <motion.a
          href={profile.links.leetcode} target="_blank" rel="noreferrer"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="glass group relative overflow-hidden rounded-3xl p-7 shadow-soft transition-transform hover:-translate-y-1"
        >
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-brand opacity-30 blur-3xl" />
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-brand text-brand-foreground shadow-glow">
                <Code2 className="h-5 w-5" />
              </div>
              <div className="text-lg font-semibold">LeetCode</div>
            </div>
            <ExternalLink className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </div>
          <div className="relative mt-6 grid grid-cols-3 gap-4">
            <Stat label="Max Rating" value={<><AnimatedCounter value={1710} />+</>} />
            <Stat label="Percentile" value={<>Top <AnimatedCounter value={20} />%</>} />
            <Stat label="Rank" value={<AnimatedCounter value={1334885} />} />
          </div>
          <div className="relative mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-brand px-4 py-2 text-sm font-medium text-brand-foreground shadow-glow">
            View Profile <ExternalLink className="h-3.5 w-3.5" />
          </div>
        </motion.a>

        <motion.a
          href={profile.links.github} target="_blank" rel="noreferrer"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="glass group relative overflow-hidden rounded-3xl p-7 shadow-soft transition-transform hover:-translate-y-1"
        >
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-brand opacity-30 blur-3xl" />
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-brand text-brand-foreground shadow-glow">
                <Github className="h-5 w-5" />
              </div>
              <div className="text-lg font-semibold">GitHub</div>
            </div>
            <ExternalLink className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </div>
          <div className="relative mt-6 grid grid-cols-3 gap-4">
            <Stat label="Contributions" value={<><AnimatedCounter value={400} />+</>} />
            <Stat label="Projects" value={<><AnimatedCounter value={20} />+</>} />
            <Stat label="Open Source" value="Active" />
          </div>
          <div className="relative mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-brand px-4 py-2 text-sm font-medium text-brand-foreground shadow-glow">
            View Profile <ExternalLink className="h-3.5 w-3.5" />
          </div>
        </motion.a>
      </div>
    </Section>
  );
}

function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-card/60 p-3 text-center">
      <div className="text-xl font-bold text-gradient">{value}</div>
      <div className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}
