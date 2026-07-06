import { languages, skillGroups } from "../data/resume";

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-section-alt">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">
            Skills
          </p>
          <h2 className="font-display text-3xl font-bold text-heading sm:text-4xl">
            Technical expertise
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="glass rounded-2xl p-6 transition hover:border-accent/30"
            >
              <h3 className="mb-4 font-display text-lg font-semibold text-heading">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-theme bg-slate-100/80 px-3 py-1 text-xs font-medium text-subtle dark:bg-white/5 dark:text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <p className="mb-4 text-center text-sm font-medium text-muted">
            Spoken Languages
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {languages.map((lang) => (
              <div
                key={lang.name}
                className="glass flex items-center gap-3 rounded-full px-5 py-2.5"
              >
                <span className="text-sm font-medium text-heading">{lang.name}</span>
                <span className="text-xs text-accent">{lang.level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
