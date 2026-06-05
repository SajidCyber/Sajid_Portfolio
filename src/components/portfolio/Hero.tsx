import { motion } from "framer-motion";
import { Download, Mail, Github, Linkedin, Code2, FolderGit2, ArrowRight } from "lucide-react";
import { profile } from "@/lib/portfolio-data";
import { Typewriter } from "./primitives";

export function Hero() {
  return (
    <section className="relative mx-auto flex min-h-[100dvh] w-full max-w-6xl flex-col items-center justify-center px-5 pb-20 pt-32 text-center sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-muted-foreground"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
        Available for opportunities
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.05 }}
        className="text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl"
      >
        {profile.name}
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="mt-4 text-lg font-medium text-muted-foreground sm:text-2xl"
      >
        <Typewriter words={profile.roles} />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg"
      >
        {profile.intro}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.35 }}
        className="mt-9 flex flex-wrap items-center justify-center gap-3"
      >
        <a
          href="/resume.pdf"
          download
          className="group inline-flex items-center gap-2 rounded-full bg-gradient-brand px-5 py-3 text-sm font-medium text-brand-foreground shadow-glow transition-transform hover:-translate-y-0.5 animate-gradient-x"
        >
          <Download className="h-4 w-4" /> Download Resume
        </a>
        <a href="#projects" className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors hover:bg-accent">
          <FolderGit2 className="h-4 w-4" /> View Projects <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>
        <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium transition-colors hover:bg-accent">
          <Mail className="h-4 w-4" /> Contact Me
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="mt-8 flex items-center justify-center gap-3"
      >
        {[
          { href: profile.links.linkedin, icon: Linkedin, label: "LinkedIn" },
          { href: profile.links.github, icon: Github, label: "GitHub" },
          { href: profile.links.leetcode, icon: Code2, label: "LeetCode" },
          { href: `mailto:${profile.email}`, icon: Mail, label: "Email" },
        ].map(({ href, icon: Icon, label }) => (
          <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer"
             className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card/70 text-foreground transition-all hover:-translate-y-0.5 hover:border-brand hover:text-brand">
            <Icon className="h-4 w-4" />
          </a>
        ))}
      </motion.div>
    </section>
  );
}
