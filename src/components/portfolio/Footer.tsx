import { Github, Linkedin, Mail, Code2 } from "lucide-react";
import { profile } from "@/lib/portfolio-data";

export function Footer() {
  return (
    <footer className="relative border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2 font-semibold">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-brand text-sm font-bold text-brand-foreground shadow-glow">SM</span>
            Sajid Mansuri
          </div>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Building intelligent solutions with code and creativity.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <a href="#about" className="hover:text-foreground">About</a>
          <a href="#skills" className="hover:text-foreground">Skills</a>
          <a href="#projects" className="hover:text-foreground">Projects</a>
          <a href="#achievements" className="hover:text-foreground">Achievements</a>
          <a href="#contact" className="hover:text-foreground">Contact</a>
        </nav>
        <div className="flex items-center gap-2">
          {[
            { href: profile.links.linkedin, icon: Linkedin, label: "LinkedIn" },
            { href: profile.links.github, icon: Github, label: "GitHub" },
            { href: profile.links.leetcode, icon: Code2, label: "LeetCode" },
            { href: `mailto:${profile.email}`, icon: Mail, label: "Email" },
          ].map(({ href, icon: Icon, label }) => (
            <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer"
               className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-accent">
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © 2026 Sajid Mansuri. All rights reserved.
      </div>
    </footer>
  );
}
