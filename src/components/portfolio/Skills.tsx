import { motion } from "framer-motion";
import { skills } from "@/lib/portfolio-data";
import { Section } from "./primitives";

export function Skills() {
  return (
    <Section id="skills" eyebrow="Technical Skills" title="Tools I work with" subtitle="Interactive overview of my technical proficiency.">
      <div className="grid gap-6 md:grid-cols-2">
        {skills.map((g, gi) => (
          <motion.div
            key={g.group}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, delay: gi * 0.05 }}
            className="glass rounded-2xl p-6 shadow-soft"
          >
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-brand">{g.group}</h3>
            <div className="space-y-4">
              {g.items.map((s) => (
                <div key={s.name}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="font-medium">{s.name}</span>
                    <span className="text-muted-foreground">{s.level}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <motion.div
                      initial={{ width: 0 }} whileInView={{ width: `${s.level}%` }} viewport={{ once: true }}
                      transition={{ duration: 1.1, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-brand"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
