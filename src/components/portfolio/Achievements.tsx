import { motion } from "framer-motion";
import { Trophy, Award, GitPullRequest, BadgeCheck } from "lucide-react";
import { achievements, certifications } from "@/lib/portfolio-data";
import { Section } from "./primitives";

const icons = [Trophy, Award, GitPullRequest];

export function Achievements() {
  return (
    <>
      <Section id="achievements" eyebrow="Achievements" title="Wins & recognitions">
        <div className="grid gap-5 md:grid-cols-3">
          {achievements.map((a, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="glass group relative overflow-hidden rounded-3xl p-6 shadow-soft"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-brand opacity-20 blur-2xl transition-opacity group-hover:opacity-40" />
                <div className="relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-brand text-brand-foreground shadow-glow">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="relative mt-4 text-lg font-semibold">{a.title}</h3>
                <p className="relative mt-2 text-sm text-muted-foreground">{a.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </Section>

      <Section id="certifications" eyebrow="Certifications" title="Verified credentials">
        <div className="grid gap-4 sm:grid-cols-2">
          {certifications.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="glass flex items-start gap-4 rounded-2xl p-5 shadow-soft"
            >
              <div className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl bg-gradient-brand text-brand-foreground shadow-glow">
                <BadgeCheck className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold">{c.title}</div>
                <div className="mt-1 text-sm text-muted-foreground">{c.meta}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>
    </>
  );
}
