import { GraduationCap } from "lucide-react";
import { education, profile } from "../data/resume";

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">
            About Me
          </p>
          <h2 className="font-display text-3xl font-bold text-heading sm:text-4xl">
            Turning ideas into production-ready products
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div className="glass rounded-2xl p-8">
            <p className="text-base leading-relaxed text-subtle sm:text-lg">
              {profile.summary}
            </p>
          </div>

          <div className="glass rounded-2xl p-8">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-lg bg-accent/15 p-2.5 text-accent">
                <GraduationCap size={22} />
              </div>
              <h3 className="font-display text-lg font-semibold text-heading">Education</h3>
            </div>
            <p className="font-medium text-heading">{education.school}</p>
            <p className="mt-1 text-muted">{education.degree}</p>
            <p className="mt-2 text-sm text-accent">{education.period}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
