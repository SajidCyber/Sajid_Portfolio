import { motion } from "framer-motion";
import { Rocket } from "lucide-react";
import { learning } from "@/lib/portfolio-data";
import { Section } from "./primitives";

export function Learning() {
  return (
    <Section id="learning" eyebrow="What I'm Learning" title="Currently leveling up" subtitle="My active learning roadmap.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {learning.map((l, i) => (
          <motion.div
            key={l}
            initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            className="glass group flex items-center gap-3 rounded-2xl p-4 shadow-soft transition-transform hover:-translate-y-1"
          >
            <div className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl bg-gradient-brand text-brand-foreground shadow-glow">
              <Rocket className="h-4 w-4" />
            </div>
            <div className="font-medium">{l}</div>
            <div className="ml-auto text-xs text-muted-foreground">in progress</div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
