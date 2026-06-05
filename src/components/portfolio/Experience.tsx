import { motion } from "framer-motion";
import { Briefcase, CheckCircle2 } from "lucide-react";
import { experience } from "@/lib/portfolio-data";
import { Section } from "./primitives";

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Internship & professional work">
      <div className="space-y-6">
        {experience.map((x, i) => (
          <motion.div
            key={x.company}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.55, delay: i * 0.05 }}
            className="glass rounded-3xl p-6 shadow-soft md:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-brand text-brand-foreground shadow-glow">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-lg font-semibold">{x.role}</div>
                  <div className="text-sm text-muted-foreground">{x.company}</div>
                </div>
              </div>
              <div className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">{x.year}</div>
            </div>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {x.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-foreground/90">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
