import { motion } from "framer-motion";
import { Brain, Cpu, Database, Layers, Sparkles, Code2 } from "lucide-react";
import { Section } from "./primitives";

const interests = [
  { icon: Brain, label: "Artificial Intelligence" },
  { icon: Cpu, label: "Machine Learning" },
  { icon: Sparkles, label: "Agentic AI" },
  { icon: Code2, label: "Full Stack Development" },
  { icon: Database, label: "Data Science" },
  { icon: Layers, label: "Software Engineering" },
];

export function About() {
  return (
    <Section id="about" eyebrow="About Me" title="Building intelligent systems with curiosity" subtitle="A look at who I am and what drives me.">
      <div className="grid items-start gap-8 md:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6 }} className="glass rounded-3xl p-7 md:col-span-3 shadow-soft"
        >
          <p className="text-base leading-relaxed text-foreground/90 sm:text-lg">
            Currently pursuing <span className="font-semibold">B.E. in Computer Science Engineering</span> at <span className="font-semibold">Sri Eshwar College of Engineering</span>.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            I'm a motivated developer fascinated by AI, scalable systems, and the craft of writing clean,
            production-grade code. I love turning curiosity into shipped products — from ML pipelines to full-stack platforms.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Passionate about learning emerging technologies and building impactful solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 md:col-span-2">
          {interests.map(({ icon: Icon, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="glass group flex flex-col gap-2 rounded-2xl p-4 transition-transform hover:-translate-y-1"
            >
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-brand text-brand-foreground shadow-glow">
                <Icon className="h-5 w-5" />
              </div>
              <div className="text-sm font-medium">{label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
