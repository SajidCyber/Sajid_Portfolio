import { motion } from "framer-motion";
import { useState } from "react";
import { z } from "zod";
import { Mail, Linkedin, Github, Code2, Copy, Check, Send, AlertCircle } from "lucide-react";
import { profile } from "@/lib/portfolio-data";
import { Section } from "./primitives";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  subject: z.string().trim().min(1, "Subject is required").max(150),
  message: z.string().trim().min(5, "Message is too short").max(1500),
});

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      const fe: Record<string, string> = {};
      r.error.issues.forEach((i) => (fe[i.path[0] as string] = i.message));
      setErrors(fe);
      setStatus("err");
      return;
    }
    setErrors({});
    setStatus("ok");
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setStatus("idle"), 4000);
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const fieldCls = "w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/30";

  return (
    <Section id="contact" eyebrow="Contact" title="Let's build something great" subtitle="I'm open to collaborations, internships, and freelance work.">
      <div className="grid gap-6 lg:grid-cols-5">
        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="glass space-y-4 rounded-3xl p-6 shadow-soft lg:col-span-3"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="c-name" className="mb-1.5 block text-xs font-medium text-muted-foreground">Name</label>
              <input id="c-name" className={fieldCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
              {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="c-email" className="mb-1.5 block text-xs font-medium text-muted-foreground">Email</label>
              <input id="c-email" type="email" className={fieldCls} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
              {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
            </div>
          </div>
          <div>
            <label htmlFor="c-subject" className="mb-1.5 block text-xs font-medium text-muted-foreground">Subject</label>
            <input id="c-subject" className={fieldCls} value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="What's this about?" />
            {errors.subject && <p className="mt-1 text-xs text-destructive">{errors.subject}</p>}
          </div>
          <div>
            <label htmlFor="c-msg" className="mb-1.5 block text-xs font-medium text-muted-foreground">Message</label>
            <textarea id="c-msg" rows={5} className={fieldCls} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell me about your project or idea…" />
            {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
          </div>
          <div className="flex items-center justify-between gap-3">
            <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-5 py-3 text-sm font-medium text-brand-foreground shadow-glow transition-transform hover:-translate-y-0.5">
              <Send className="h-4 w-4" /> Send Message
            </button>
            {status === "ok" && (
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                <Check className="h-4 w-4" /> Message sent
              </span>
            )}
            {status === "err" && (
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-destructive">
                <AlertCircle className="h-4 w-4" /> Please fix the errors
              </span>
            )}
          </div>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="space-y-3 lg:col-span-2"
        >
          <button onClick={copyEmail} className="glass flex w-full items-center gap-4 rounded-2xl p-4 text-left shadow-soft transition-transform hover:-translate-y-0.5">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-brand text-brand-foreground shadow-glow"><Mail className="h-5 w-5" /></div>
            <div className="min-w-0 flex-1">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Email</div>
              <div className="truncate text-sm font-medium">{profile.email}</div>
            </div>
            {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4 text-muted-foreground" />}
          </button>
          {[
            { href: profile.links.linkedin, icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/sajid-mansuri" },
            { href: profile.links.github, icon: Github, label: "GitHub", value: "github.com/SajidCyber" },
            { href: profile.links.leetcode, icon: Code2, label: "LeetCode", value: "leetcode.com/u/Sajidd" },
            { href: `tel:${profile.phone.replace(/\s/g, "")}`, icon: Mail, label: "Phone", value: profile.phone },
          ].map(({ href, icon: Icon, label, value }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" className="glass flex w-full items-center gap-4 rounded-2xl p-4 shadow-soft transition-transform hover:-translate-y-0.5">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-brand text-brand-foreground shadow-glow"><Icon className="h-5 w-5" /></div>
              <div className="min-w-0 flex-1">
                <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
                <div className="truncate text-sm font-medium">{value}</div>
              </div>
            </a>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
