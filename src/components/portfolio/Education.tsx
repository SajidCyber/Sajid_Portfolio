import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "@/lib/portfolio-data";
import { Section } from "./primitives";

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic journey" subtitle="A timeline of learning milestones.">
      <div className="relative">
        <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-brand/60 via-border to-transparent md:left-1/2" />
        <div className="space-y-8">
          {education.map((e, i) => (
            <motion.div
              key={e.school}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.05 }}
              className={`relative flex flex-col gap-4 md:flex-row md:items-center ${i % 2 ? "md:flex-row-reverse" : ""}`}
            >
              <div className="absolute left-4 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full bg-gradient-brand text-brand-foreground shadow-glow md:left-1/2">
                <GraduationCap className="h-4 w-4" />
              </div>
              <div className="md:w-1/2" />
              <div className={`glass ml-12 flex-1 rounded-2xl p-5 shadow-soft md:ml-0 ${i % 2 ? "md:mr-12" : "md:ml-12"}`}>
                <div className="text-xs font-medium uppercase tracking-wider text-brand">{e.years}</div>
                <div className="mt-1 text-lg font-semibold">{e.school}</div>
                <div className="text-sm text-muted-foreground">{e.degree}</div>
                <div className="mt-2 inline-block rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">{e.score}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
