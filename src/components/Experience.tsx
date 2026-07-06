import { Briefcase } from "lucide-react";
import { experience } from "../data/resume";

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">
            Experience
          </p>
          <h2 className="font-display text-3xl font-bold text-heading sm:text-4xl">
            Professional journey
          </h2>
        </div>

        <div className="relative space-y-8 before:absolute before:left-[19px] before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-gradient-to-b before:from-accent before:to-transparent sm:before:left-[23px]">
          {experience.map((job) => (
            <div key={`${job.company}-${job.period}`} className="relative pl-12 sm:pl-14">
              <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-section-alt text-accent sm:h-12 sm:w-12">
                <Briefcase size={18} />
              </div>

              <div className="glass rounded-2xl p-6 sm:p-8">
                <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold text-heading">
                      {job.company}
                    </h3>
                    <p className="text-accent">{job.role}</p>
                    <p className="text-sm text-muted">{job.location}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-theme bg-slate-100/80 px-3 py-1 text-xs font-medium text-muted dark:bg-white/5">
                    {job.period}
                  </span>
                </div>

                <p className="mb-4 text-sm text-muted">{job.description}</p>

                <ul className="space-y-2">
                  {job.highlights.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-subtle">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
