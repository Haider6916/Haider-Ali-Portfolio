import { ArrowDown, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import CallMeButton from "./CallMeButton";
import { profile } from "../data/resume";

export default function Hero() {
  return (
    <section className="section-padding relative flex min-h-screen items-center pt-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="animate-fade-up space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            Available for opportunities
          </div>

          <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-heading sm:text-5xl lg:text-6xl">
            Hi, I&apos;m <span className="text-gradient">{profile.name}</span>
          </h1>

          <p className="text-xl font-semibold text-subtle sm:text-2xl">{profile.title}</p>

          <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.tagline}. 5+ years crafting React Native apps, Next.js platforms, and
            scalable Node.js backends for global products.
          </p>

          <div className="flex flex-wrap gap-2">
            {profile.availability.map((item) => (
              <span
                key={item}
                className="rounded-full border border-theme bg-slate-100/80 px-3 py-1 text-xs font-medium text-subtle dark:bg-white/5 sm:text-sm"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={16} className="text-accent" />
              {profile.location}
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-slate-400 sm:block" />
            <span className="inline-flex items-center gap-1.5">
              <Mail size={16} className="text-accent" />
              {profile.email}
            </span>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <a href="#projects" className="btn-primary">
              View My Work
            </a>
            <CallMeButton />
            <a
              href={profile.cvUrl}
              download="Haider_Ali_Associate_Software_Engineer_Resume.pdf"
              className="btn-secondary inline-flex items-center gap-2"
            >
              <Download size={16} />
              Download CV
            </a>
          </div>

          <div className="flex gap-4 pt-2">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a href={`mailto:${profile.email}`} className="btn-ghost" aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="animate-float relative mx-auto aspect-square w-full max-w-sm">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent/20 to-teal-500/10 blur-2xl" />
            <div className="glass relative flex h-full flex-col justify-between rounded-3xl p-8">
              <div>
                <p className="text-sm font-medium uppercase tracking-widest text-accent">
                  At a Glance
                </p>
                <p className="mt-2 font-display text-5xl font-bold text-heading">5+</p>
                <p className="text-muted">Years in software engineering</p>
              </div>
              <div className="space-y-4 border-t border-theme pt-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Mobile Apps</span>
                  <span className="font-semibold text-heading">15+</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Tech Stack</span>
                  <span className="font-semibold text-heading">Full Stack</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Work Style</span>
                  <span className="font-semibold text-heading">Remote & Hybrid</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Role</span>
                  <span className="font-semibold text-heading">Senior Associate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-muted transition hover:text-accent lg:block"
        aria-label="Scroll to about"
      >
        <ArrowDown size={24} className="animate-bounce" />
      </a>
    </section>
  );
}
